# Base de conhecimento de exemplo (RAG)

Quatro textos **autorais e curtos**, escritos para este portfólio. Formam o corpus da demo *Assistente de conhecimento com RAG agêntico*. Não há conteúdo de terceiros.

| Arquivo | Assunto |
|---|---|
| `guia-de-automacao-responsavel.md` | Riscos, limites, kill switch e conteúdo não confiável |
| `guia-de-analise-de-dados.md` | Da pergunta ao gráfico, com SQL |
| `glossario-rag-e-agentes.md` | Termos de RAG e agentes (também alimenta a ferramenta de glossário) |
| `politica-de-fontes-e-citacoes.md` | Como a demo cita e quando recusa |

Cada arquivo começa com um bloco de metadados (`id`, `title`, `source`). Fontes externas, quando existirem no futuro, entram como URL, título, data de acesso e licença; o conteúdo protegido não é copiado.

**Carga no pgvector:** feita pelo ramo "Ingestão" do workflow `04-live-agentic-rag-demo.json`, executado manualmente no n8n com a credencial de embeddings do próprio operador. Veja [`docs/live-demos/rag-agentico.md`](../../docs/live-demos/rag-agentico.md).
