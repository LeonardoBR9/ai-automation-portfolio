# Demo ao vivo: Agente analista de dados

> **EN summary:** n8n workflow behind a public web page. A visitor uploads a CSV (or picks a synthetic sample), asks a question in plain language, and gets the validated SQL, a template-derived Python snippet, a summary table and a chart. The model never runs code: SQL is parsed and allow-listed, charts come from fixed templates, and execution happens in an isolated, network-less sandbox.

Workflow: [`workflows/03-live-data-analyst-demo.json`](../../workflows/03-live-data-analyst-demo.json) · Dados de exemplo: [`examples/data/`](../../examples/data/README.md)

> **Status:** a página [demos.proll.ia.br/analista-dados/](https://demos.proll.ia.br/analista-dados/) está publicada e a demo está **online**, com limites (1 análise por visitante a cada 10 minutos; CSV de até 1 MiB, 5.000 linhas e 25 colunas; apenas dados sintéticos ou não sensíveis), CORS restrito e kill switch. Ela pode ser desligada a qualquer momento (manutenção); nesse caso a página mostra "offline" ou "em manutenção" e não faz nenhuma chamada de rede. Não há promessa de disponibilidade 24/7. O workflow é exportado **inativo** e **sem credenciais** para quem importa. O código do site está em [`site/`](../../site/).

## Arquitetura

```mermaid
flowchart LR
    P["Página estática<br/>(upload CSV + pergunta)"] -->|"POST JSON · CORS aplicado pelo proxy reverso (só a origem do site)"| W["Webhook n8n"]
    W --> V["Validação de entrada<br/>1 MiB · 5.000 linhas · 25 colunas"]
    V --> R["Rate limit lógico<br/>1 análise / 10 min (hash)"]
    R --> S1["Sandbox: perfil do CSV<br/>(esquema + 5 linhas)"]
    S1 --> M1["Modelo: plano estruturado<br/>(SQL + gráfico, JSON schema)"]
    M1 --> S2["Sandbox: valida e executa<br/>SELECT em DuckDB + template de gráfico"]
    S2 --> M2["Modelo: explica o resultado<br/>(≤ 800 tokens)"]
    M2 --> O["Resposta: SQL, código derivado,<br/>tabela, gráfico, texto"]
```

Duas chamadas ao modelo no máximo (planejar e explicar), sem laços autônomos.

> **Concorrência:** o sandbox atende uma execução por vez. Se estiver ocupado, o workflow responde `429` com `Retry-After: 10` e uma mensagem amigável.

## Limites

| Item | Limite |
|---|---|
| CSV | 1 MiB, 5.000 linhas, 25 colunas, UTF-8, sem fórmulas, sem arquivos compactados |
| Pergunta | 1.000 caracteres |
| Saída do modelo | 800 tokens por chamada |
| Uso | 1 análise de CSV a cada 10 minutos por visitante |
| Sandbox | 30 s, 512 MiB, 0,75 CPU, 64 processos, 1 execução por vez |
| Workflow | Tempo máximo de execução de 90 s |

## Segurança

- **Código do modelo nunca é executado.** O SQL passa por *parser* (AST): uma única instrução `SELECT`, somente a tabela enviada, funções em lista de permissão, sem comentários, sem funções de tabela ou de arquivo. Gráficos usam *templates* fixos; as colunas citadas são validadas contra o resultado.
- **Defesa em profundidade:** o DuckDB roda com acesso externo desligado e configuração travada; o contêiner tem sistema de arquivos somente leitura, `tmpfs` limitado, todas as *capabilities* removidas e **rede interna sem saída para a internet**.
- **Conteúdo não confiável:** o CSV e a pergunta ficam em blocos delimitados e o prompt proíbe seguir instruções neles.
- **Privacidade:** nada é persistido; o CSV vive apenas na memória/`tmpfs` da requisição. O limite por visitante guarda só um *hash* com sal. As execuções do workflow não salvam dados (sucesso e erro).
- **CORS e IP no proxy:** o proxy reverso é a única autoridade de CORS: remove qualquer `Access-Control-*` vindo do n8n (o nó Webhook reflete a `Origin` quando `allowedOrigins` não está definido) e adiciona os seus só para a origem do site. Adicione `Vary: Origin` a toda resposta (preflight, sucesso, 413, 429) e responda 403, sem `Access-Control-*`, ao preflight de origem não permitida. O proxy também é a única fonte da identidade do visitante: o Traefik (sem `forwardedHeaders.trustedIPs`/`insecure`) descarta `X-Forwarded-For`/`X-Real-Ip` enviados pelo cliente e grava o IP remoto real; a chave do limite por visitante usa só o último elemento de `X-Forwarded-For` (não lê `CF-Connecting-IP`, `X-Real-Ip` nem o primeiro elemento do XFF). Se o host passar a ficar atrás de outro proxy/CDN, configure `trustedIPs` apenas com as faixas dele e bloqueie o acesso direto à origem.
- **Editor privado:** o editor do n8n não é exposto; a página só chama o webhook da demo.

## Como testar

1. Importe o JSON em um n8n seu e vincule uma credencial OpenAI própria aos dois nós `OpenAI:` e uma credencial Postgres ao nó de *rate limit* (tabela `demo_rate_limit`, ver o esquema abaixo).
2. Troque o valor de `salt` no nó `Config` e, se quiser, o `model`. Defina `sandbox_url` para o serviço do sandbox.
3. Use a URL de teste do webhook com um dos CSVs de `examples/data/`:

```bash
curl -s -X POST "$WEBHOOK_URL" -H 'Content-Type: application/json' \
  -d "$(python3 -c 'import json;print(json.dumps({"csv":open("examples/data/vendas-regionais.csv").read(),"question":"Qual região teve a maior receita?","session_id":"teste-0001"}))')"
```

Esquema mínimo do limite: `CREATE TABLE demo_rate_limit(key_hash text, scope text, ts timestamptz DEFAULT now());`

## Como desativar (kill switch)

1. Desative o workflow `Live Data Analyst Demo` no n8n (efeito imediato).
2. Opcional: negue a rota no proxy reverso e remova o contêiner do sandbox.
3. A página exibe "demo indisponível" quando o status da demo é `offline`.
