---
id: politica-de-fontes-e-citacoes
title: Política de fontes e citações
source: Texto autoral (ai-automation-portfolio)
---

# Política de fontes e citações

Esta política descreve como a demo de RAG agêntico decide o que responder e como cita as fontes.

## Origem do conhecimento

A demo responde **somente** com base no corpus de exemplo: os quatro documentos autorais publicados neste repositório (automação responsável, análise de dados, glossário de RAG e agentes, e esta política). Nada é copiado de terceiros. A busca na web está **desativada** nesta versão; se for ativada no futuro, entrará com lista de domínios permitidos, no máximo três resultados e registro de URL, título e data de acesso.

## Como a citação funciona

1. Cada trecho recuperado recebe um identificador curto, como `[S1]`, `[S2]`.
2. O modelo só pode citar identificadores presentes na lista de trechos recuperados.
3. Um verificador automático confere a resposta: se houver citação inexistente, ou se a resposta não citar nenhum trecho, a demo responde "não encontrei fonte suficiente".
4. A resposta exibida mostra, ao lado do texto, o título do documento e o trecho citado.

## Quando a demo diz "não encontrei fonte suficiente"

- A pergunta está fora do assunto do corpus (por exemplo, notícias, cotações ou opiniões).
- Os trechos recuperados têm baixa semelhança com a pergunta.
- O modelo produziu uma citação que não corresponde a nenhum trecho recuperado.

Essa recusa é um comportamento desejado: preferir não responder a responder sem base.

## Limites de uso

Cada visitante pode fazer até três perguntas a cada dez minutos. Perguntas têm no máximo mil caracteres. Não envie dados pessoais ou confidenciais; as conversas não são guardadas além de uma memória curta da sessão, que expira em poucos minutos.

## Boas práticas ao citar

Cite o documento e o trecho, não apenas o nome do sistema. Informe a data de acesso quando a fonte for externa. Respeite a licença de cada fonte e nunca republique conteúdo protegido.
