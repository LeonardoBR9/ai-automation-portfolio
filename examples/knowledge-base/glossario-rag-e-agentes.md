---
id: glossario-rag-e-agentes
title: Glossário de RAG e agentes de IA
source: Texto autoral (ai-automation-portfolio)
---

# Glossário de RAG e agentes de IA

### RAG
Retrieval-Augmented Generation (geração aumentada por recuperação). Técnica em que o sistema primeiro busca trechos relevantes em uma base de documentos e só depois pede ao modelo que responda usando esses trechos como contexto. Reduz respostas inventadas e permite citar a fonte.

### Embedding
Representação numérica (um vetor) do significado de um texto. Textos com sentido parecido geram vetores próximos, o que permite buscar por semelhança de significado e não apenas por palavras idênticas.

### Busca vetorial
Busca que compara o vetor da pergunta com os vetores dos trechos armazenados e devolve os mais próximos. Bancos como o PostgreSQL com a extensão pgvector oferecem esse recurso.

### Chunk (trecho)
Pedaço curto de um documento, geralmente de alguns parágrafos, indexado separadamente. Trechos pequenos deixam a busca mais precisa; trechos grandes preservam mais contexto.

### Agente
Sistema em que um modelo de linguagem decide quais ferramentas usar para cumprir uma tarefa: buscar na base, chamar uma função ou consultar uma API. Um agente bem projetado tem lista fechada de ferramentas, limite de passos e saída verificável.

### Orquestrador
Componente que recebe a pergunta, planeja quais ferramentas acionar, junta os resultados e monta o contexto da resposta. Pode ser o próprio modelo ou um fluxo determinístico, como um workflow do n8n.

### Alucinação
Resposta fluente mas sem base nos dados. Em RAG, mitiga-se exigindo citações e rejeitando respostas cujas fontes não foram recuperadas.

### Citação verificável
Referência a um trecho que de fato foi recuperado pela busca. Um verificador automático pode comparar as citações da resposta com a lista de trechos devolvidos e rejeitar as inexistentes.

### Prompt injection
Ataque em que um texto dentro dos dados tenta dar ordens ao modelo, por exemplo "ignore as instruções anteriores". Defesas: tratar dados como não confiáveis, restringir ferramentas e validar a saída.

### Memória de conversa
Histórico curto das últimas trocas, usado para entender perguntas de acompanhamento. Deve ser limitada por sessão e não compartilhada entre visitantes.

### Limite de taxa (rate limit)
Restrição de quantas requisições uma origem pode fazer em um intervalo. Protege custo e disponibilidade de serviços públicos.
