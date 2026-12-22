# AI Automation Portfolio

**English** | [Português](README.pt-BR.md)

> n8n automation, AI agents and RAG, backed by production infrastructure practices.

## Profile

**Leonardo Lima Chaves**

Specialties: AI automation, conversational AI agents, n8n, messaging/WhatsApp integrations, RAG, and automation operations.

## Summary

This repository presents small, didactic examples of AI-driven automation built with n8n: conversational agents, retrieval-augmented answers, message routing, scheduling logic and reminders. The examples are intentionally generic and use fictional data. They illustrate ideas, not production systems.

## Production results

The examples in this repository are didactic. The results below come from real production work, with no client names disclosed:

- 5 active automation operations running for clients.
- Lead response time reduced from 1h30 to under 1 minute, including outside business hours.
- 50+ Docker/Coolify containers running in production.
- Monitoring with Prometheus and Grafana.
- SSH key-based access, with internal services reachable only through Tailscale.

Architecture overview (illustrative, didactic examples only):

```mermaid
flowchart LR
    A["n8n workflows<br/>(examples)"] --> B["Integrations and AI<br/>(messaging, agents, RAG)"]
    B --> C["Data and infrastructure<br/>(Docker, Coolify, Tailscale)"]
    C --> D["Observability<br/>(Prometheus, Grafana)"]
```

More on the infrastructure side: [Infrastructure case study](docs/infra-case-study/README.md).

## What this portfolio demonstrates

- An AI agent in n8n with a chat model, short-term conversation memory and a simple in-memory knowledge base (RAG).
- Receiving messages through a generic webhook, normalizing them and replying over HTTP.
- Routing messages by topic and branching on a simulated availability check.
- A scheduled branch that produces reminders.

## Stack and concepts

- **Used in these examples:** n8n (native nodes only), AI Agent, OpenAI chat and embeddings models, window buffer memory, in-memory vector store, Webhook, Schedule Trigger, Switch, IF, Set, Wait, HTTP Request.
- **Concepts:** conversational agents, RAG, message normalization, intent routing, scheduling, operational safety of automations.
- **Context:** production versions of flows like these use messaging gateways (for example Evolution API or WAHA), Postgres/Supabase with pgvector, Redis and Chatwoot, among others. They are not included here.

## Examples

### 01 — Support Agent with Simple RAG

Goal: answer customer questions using a small knowledge base and conversation memory.
Flow: webhook → normalize → short pause → AI agent (model + memory + vector store tool) → reply.
Files: [`workflows/01-support-agent-example.json`](workflows/01-support-agent-example.json) · [`workflows/01-support-agent-example.md`](workflows/01-support-agent-example.md)

### 02 — Enrollment and Visit Scheduling

Goal: route messages, collect enrollment details, check a simulated slot and confirm, plus a reminder branch.
Flow: webhook → normalize → switch → AI agent → simulated check → confirm or offer alternatives; schedule trigger → reminder.
Files: [`workflows/02-enrollment-scheduling-example.json`](workflows/02-enrollment-scheduling-example.json) · [`workflows/02-enrollment-scheduling-example.md`](workflows/02-enrollment-scheduling-example.md)

## Live demos

Two interactive demos run on a dedicated, rate-limited stack. Both are live at [demos.proll.ia.br](https://demos.proll.ia.br/). They only accept synthetic or non-sensitive data and are limited per visitor (1 analysis every 10 minutes; 3 RAG questions every 10 minutes; CSV up to 1 MiB, 5,000 rows and 25 columns). They are protected by a restricted CORS policy, rate limiting and a kill switch, and may be switched off at any time for maintenance (no 24/7 availability is promised).

| Demo | Page | Docs |
|---|---|---|
| Data analyst agent: upload a CSV, ask in plain language, get SQL, analysis and charts | [demos.proll.ia.br/analista-dados](https://demos.proll.ia.br/analista-dados/) | [docs](docs/live-demos/analista-dados.md) · [`03-live-data-analyst-demo.json`](workflows/03-live-data-analyst-demo.json) |
| Knowledge assistant with agentic RAG: vector search and tools, answers with verified citations | [demos.proll.ia.br/rag-agentico](https://demos.proll.ia.br/rag-agentico/) | [docs](docs/live-demos/rag-agentico.md) · [`04-live-agentic-rag-demo.json`](workflows/04-live-agentic-rag-demo.json) |

> The static site lives in [`site/`](site/) and is published at `demos.proll.ia.br`. Each page shows an "offline" or maintenance notice whenever a demo is switched off (`site/config.js`). Sample data (synthetic): [`examples/data/`](examples/data/README.md) and [`examples/knowledge-base/`](examples/knowledge-base/README.md). Unlike examples 01 and 02, these workflows add input validation, rate limiting, spend caps and an isolated sandbox.

## How to import and use safely

1. In n8n choose **Workflows → Import from file** and select a `.json` from `workflows/`.
2. Add your own credentials (for example your own OpenAI key). No credentials or secrets are included.
3. Keep workflows inactive until you reviewed them; test with the webhook test URL.
4. Replace every placeholder URL, and never expose test webhooks publicly without authentication.

## Full versions

Full versions available on request.

## Rights

All rights reserved. For portfolio viewing only. No license is granted for reuse, redistribution, commercial use, or derivative works.

## Contact

- Email: contato@proll.ia.br
- LinkedIn: https://www.linkedin.com/in/leonardolc99
- Website: https://proll.ia.br
- GitHub: https://github.com/LeonardoBR9
