# Demo ao vivo: Assistente de conhecimento com RAG agêntico

> **EN summary:** n8n workflow behind a public web page. An orchestrator plans the retrieval, queries a pgvector corpus and a glossary function, builds the context and answers with citations. A verifier rejects any citation that was not actually retrieved and falls back to "não encontrei fonte suficiente". Web search is designed but intentionally disabled.

Workflow: [`workflows/04-live-agentic-rag-demo.json`](../../workflows/04-live-agentic-rag-demo.json) · Corpus: [`examples/knowledge-base/`](../../examples/knowledge-base/README.md)

> **Status:** a página [demos.proll.ia.br/rag-agentico/](https://demos.proll.ia.br/rag-agentico/) está publicada e a demo está **online**, com limites (3 perguntas por visitante a cada 10 minutos; apenas dados sintéticos ou não sensíveis), CORS restrito e kill switch. Ela pode ser desligada a qualquer momento (manutenção); nesse caso a página mostra "offline" ou "em manutenção" e não faz nenhuma chamada de rede. Não há promessa de disponibilidade 24/7. O workflow é exportado **inativo** e **sem credenciais** para quem importa. O código do site está em [`site/`](../../site/).

## Arquitetura

```mermaid
flowchart LR
    P["Página estática<br/>(pergunta)"] -->|"POST JSON · CORS aplicado pelo proxy reverso (só a origem do site)"| W["Webhook n8n"]
    W --> V["Validação + rate limit<br/>3 perguntas / 10 min"]
    V --> MEM["Memória curta da sessão<br/>(últimas 3 trocas, TTL 30 min)"]
    MEM --> PL["Orquestrador (modelo)<br/>plano estruturado: kb · glossário · fora do escopo"]
    PL -->|kb| EMB["Embedding da consulta"] --> VS["Busca vetorial<br/>pgvector · 4 trechos"]
    VS --> GL["Função: glossário<br/>(termo exato)"]
    GL --> CTX["Contexto numerado<br/>[S1] [S2] …"]
    CTX --> AN["Resposta com citações<br/>(≤ 800 tokens)"]
    AN --> VF{"Verificador:<br/>citações ⊆ trechos recuperados?"}
    VF -->|sim| OUT["Resposta + fontes"]
    VF -->|não| NF["não encontrei fonte suficiente"]
    PL -->|fora do escopo| NF
    WEB["Busca na web<br/>(desenhada, DESLIGADA)"] -.-> CTX
```

Chamadas por pergunta: 1 de planejamento, 1 *embedding* e 1 de resposta. Não há laço autônomo.

## Limites

| Item | Limite |
|---|---|
| Pergunta | 1.000 caracteres |
| Uso | 3 perguntas a cada 10 minutos por visitante |
| Contexto | até 4 trechos curtos (+ 1 definição de glossário) |
| Saída do modelo | 800 tokens por chamada |
| Memória | por sessão, 3 trocas, expira em 30 minutos, nunca compartilhada |
| Workflow | Tempo máximo de execução de 90 s |

## Segurança

- **Fontes verificáveis:** cada trecho recebe um identificador (`[S1]`…). O verificador rejeita citações inexistentes e respostas sem citação; nesses casos devolve "não encontrei fonte suficiente".
- **Conteúdo não confiável:** pergunta, histórico e trechos ficam em blocos delimitados; o prompt proíbe seguir instruções dentro deles ou revelar regras internas.
- **Ferramentas em lista fechada:** só busca vetorial no corpus público e função de glossário. A busca na web **não existe** nesta versão (sem provedor nem chave). Se vier a existir, será com domínios permitidos e no máximo 3 resultados.
- **Banco dedicado:** pgvector separado do banco do n8n; a demo usa um papel somente leitura no corpus, com `statement_timeout` curto.
- **Privacidade:** o *rate limit* e a memória guardam apenas *hashes* com sal; execuções do workflow não salvam dados.
- **CORS e IP no proxy:** o proxy reverso é a única autoridade de CORS: remove qualquer `Access-Control-*` vindo do n8n (o nó Webhook reflete a `Origin` quando `allowedOrigins` não está definido) e adiciona os seus só para a origem do site. Adicione `Vary: Origin` a toda resposta (preflight, sucesso, 413, 429) e responda 403, sem `Access-Control-*`, ao preflight de origem não permitida. O proxy também é a única fonte da identidade do visitante: o Traefik (sem `forwardedHeaders.trustedIPs`/`insecure`) descarta `X-Forwarded-For`/`X-Real-Ip` enviados pelo cliente e grava o IP remoto real; a chave do limite por visitante usa só o último elemento de `X-Forwarded-For` (não lê `CF-Connecting-IP`, `X-Real-Ip` nem o primeiro elemento do XFF). Se o host passar a ficar atrás de outro proxy/CDN, configure `trustedIPs` apenas com as faixas dele e bloqueie o acesso direto à origem.

## Como testar

1. Suba um Postgres com pgvector e crie as tabelas `kb_chunks(doc_id, title, source, chunk_index, content, embedding vector(1536))`, `kb_glossary(term, definition, source)`, `demo_rate_limit` e `demo_session_memory`.
2. Importe o JSON no n8n, vincule uma credencial OpenAI própria e credenciais Postgres (leitura para a demo; escrita só para o ramo de ingestão).
3. Execute **uma vez** o ramo "Ingestão" (gatilho manual) para dividir os 4 textos em trechos, gerar os *embeddings* e gravar no banco.
4. Troque o `salt` do nó `Config` e chame o webhook:

```bash
curl -s -X POST "$WEBHOOK_URL" -H 'Content-Type: application/json' \
  -d '{"question":"O que é RAG e por que ele reduz alucinações?","session_id":"teste-0001"}'
```

Teste também uma pergunta fora do assunto (ex.: "qual a cotação do dólar?"): a resposta esperada é "não encontrei fonte suficiente".

## Como desativar (kill switch)

1. Desative o workflow `Live Agentic RAG Demo` no n8n.
2. Opcional: negue a rota no proxy reverso e remova o contêiner do pgvector.
3. A página exibe "demo indisponível" quando o status da demo é `offline`.
