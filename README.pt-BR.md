# Portfólio de Automação com IA

[English](README.md) | **Português**

> Automação com n8n, agentes de IA e RAG, sustentados por práticas de infraestrutura em produção.

## Perfil

**Leonardo Lima Chaves**

Especialidades: automação com IA, agentes de IA conversacionais, n8n, integrações de mensageria/WhatsApp, RAG e operação de automações.

## Resumo

Este repositório reúne exemplos pequenos e didáticos de automação com IA construídos em n8n: agentes conversacionais, respostas com recuperação de contexto (RAG), roteamento de mensagens, lógica de agendamento e lembretes. Os exemplos são genéricos de propósito e usam dados fictícios. Eles ilustram ideias, não sistemas de produção.

## Resultados em produção

Os exemplos deste repositório são didáticos. Os resultados abaixo vêm de trabalho real em produção, sem divulgar nomes de clientes:

- 5 operações ativas de automação rodando para clientes.
- Tempo de resposta a leads reduzido de 1h30 para menos de 1 minuto, inclusive fora do horário comercial.
- Mais de 50 containers Docker/Coolify em produção.
- Monitoramento com Prometheus e Grafana.
- Acesso por chave SSH, com serviços internos acessíveis apenas via Tailscale.

Visão geral da arquitetura (ilustrativa, apenas exemplos didáticos):

```mermaid
flowchart LR
    A["Workflows n8n<br/>(exemplos)"] --> B["Integrações e IA<br/>(mensageria, agentes, RAG)"]
    B --> C["Dados e infraestrutura<br/>(Docker, Coolify, Tailscale)"]
    C --> D["Observabilidade<br/>(Prometheus, Grafana)"]
```

Mais sobre a parte de infraestrutura: [Estudo de caso de infraestrutura](docs/infra-case-study/README.pt-BR.md).

## O que este portfólio demonstra

- Um agente de IA no n8n com modelo de chat, memória curta de conversa e uma base de conhecimento simples em memória (RAG).
- Recebimento de mensagens por um webhook genérico, normalização e resposta via HTTP.
- Roteamento de mensagens por assunto e ramificação a partir de uma verificação de disponibilidade simulada.
- Um ramo agendado que gera lembretes.

## Stack e conceitos

- **Usados nestes exemplos:** n8n (apenas nós nativos), AI Agent, modelos de chat e embeddings da OpenAI, memória de janela, vector store em memória, Webhook, Schedule Trigger, Switch, IF, Set, Wait, HTTP Request.
- **Conceitos:** agentes conversacionais, RAG, normalização de mensagens, roteamento de intenção, agendamento, segurança operacional de automações.
- **Contexto:** versões de produção de fluxos como estes usam gateways de mensageria (por exemplo Evolution API ou WAHA), Postgres/Supabase com pgvector, Redis e Chatwoot, entre outros. Nada disso está incluído aqui.

## Exemplos

### 01 — Agente de suporte com RAG simples

Objetivo: responder perguntas de clientes com uma base de conhecimento pequena e memória de conversa.
Fluxo: webhook → normalização → pausa curta → agente de IA (modelo + memória + ferramenta de vector store) → resposta.
Veja: [`workflows/01-support-agent-example.json`](workflows/01-support-agent-example.json) · [`workflows/01-support-agent-example.md`](workflows/01-support-agent-example.md)

### 02 — Matrícula e agendamento de visita

Objetivo: rotear mensagens, coletar dados de matrícula, checar um horário simulado e confirmar, mais um ramo de lembretes.
Fluxo: webhook → normalização → switch → agente de IA → verificação simulada → confirmação ou alternativas; schedule trigger → lembrete.
Veja: [`workflows/02-enrollment-scheduling-example.json`](workflows/02-enrollment-scheduling-example.json) · [`workflows/02-enrollment-scheduling-example.md`](workflows/02-enrollment-scheduling-example.md)

> Os arquivos `.md` dos exemplos estão em inglês.

## Demos ao vivo

Duas demos interativas rodam em uma pilha dedicada e com limite de uso. Ambas estão no ar em [demos.proll.ia.br](https://demos.proll.ia.br/). Aceitam apenas dados sintéticos ou não sensíveis e têm limite por visitante (1 análise a cada 10 minutos; 3 perguntas RAG a cada 10 minutos; CSV de até 1 MiB, 5.000 linhas e 25 colunas). São protegidas por CORS restrito, limite de uso e kill switch, e podem ser desligadas a qualquer momento para manutenção (não há promessa de disponibilidade 24/7).

| Demo | Página | Documentação |
|---|---|---|
| Agente analista de dados: envie um CSV, pergunte em linguagem simples e receba SQL, análise e gráficos | [demos.proll.ia.br/analista-dados](https://demos.proll.ia.br/analista-dados/) | [docs](docs/live-demos/analista-dados.md) · [`03-live-data-analyst-demo.json`](workflows/03-live-data-analyst-demo.json) |
| Assistente de conhecimento com RAG agêntico: busca vetorial e ferramentas, respostas com fontes verificadas | [demos.proll.ia.br/rag-agentico](https://demos.proll.ia.br/rag-agentico/) | [docs](docs/live-demos/rag-agentico.md) · [`04-live-agentic-rag-demo.json`](workflows/04-live-agentic-rag-demo.json) |

> O site estático fica em [`site/`](site/) e é publicado em `demos.proll.ia.br`. Cada página mostra um aviso "offline" ou de manutenção sempre que a demo estiver desligada (`site/config.js`). Dados de exemplo (sintéticos): [`examples/data/`](examples/data/README.md) e [`examples/knowledge-base/`](examples/knowledge-base/README.md). Diferente dos exemplos 01 e 02, estes workflows têm validação de entrada, limite de uso, teto de gasto e sandbox isolado.

## Como importar e usar com segurança

1. No n8n, escolha **Workflows → Import from file** e selecione um `.json` de `workflows/`.
2. Adicione suas próprias credenciais (por exemplo, sua chave da OpenAI). Nenhuma credencial ou segredo está incluído.
3. Mantenha os workflows inativos até revisá-los; teste com a URL de teste do webhook.
4. Troque todas as URLs de exemplo e nunca exponha webhooks de teste publicamente sem autenticação.

## Versões completas

Versões completas disponíveis sob solicitação.

## Direitos

Todos os direitos reservados. Apenas para visualização de portfólio. Nenhuma licença é concedida para reutilização, redistribuição, uso comercial ou obras derivadas.

## Contato

- E-mail: contato@proll.ia.br
- LinkedIn: https://www.linkedin.com/in/leonardolc99
- Site: https://proll.ia.br
- GitHub: https://github.com/LeonardoBR9
