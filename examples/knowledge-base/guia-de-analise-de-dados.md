---
id: guia-de-analise-de-dados
title: Guia de análise de dados com SQL e gráficos
source: Texto autoral (ai-automation-portfolio)
---

# Guia de análise de dados com SQL e gráficos

Uma boa análise começa com uma pergunta clara e termina com uma conclusão que alguém consegue conferir. Ferramentas com IA aceleram o caminho, mas não substituem a checagem.

## Passo a passo

1. **Entenda os dados.** Veja nomes de colunas, tipos (número, texto, data) e valores vazios. Conferir 5 linhas de amostra evita muitos erros.
2. **Formule a pergunta.** "Qual região vende mais?" é respondível. "Como está o negócio?" não é. Quanto mais específica a pergunta, mais confiável a resposta.
3. **Escolha a agregação.** Perguntas de ranking usam soma ou contagem por grupo; perguntas de tendência usam agrupamento por mês ou semana; perguntas de relação comparam duas colunas numéricas.
4. **Escreva a consulta.** Em SQL, `GROUP BY` agrupa linhas, `SUM`, `AVG` e `COUNT` resumem cada grupo, `ORDER BY` ordena e `LIMIT` restringe o resultado. Consultas de leitura (`SELECT`) não alteram os dados.
5. **Escolha o gráfico.** Barras comparam categorias; linhas mostram evolução no tempo; histogramas mostram a distribuição de uma coluna; dispersão mostra a relação entre duas colunas numéricas.
6. **Confira o resultado.** Compare o total do resumo com o total da tabela, procure valores absurdos e lembre que correlação não prova causa.

## Armadilhas comuns

- **Médias escondem extremos.** Compare média e mediana; se divergem muito, há valores atípicos.
- **Comparar grupos de tamanhos diferentes.** Prefira taxas (por exemplo, conversões por lead) a totais brutos.
- **Datas em texto.** Converta para data antes de agrupar por mês.
- **Valores vazios.** Decida se ignora ou preenche; `AVG` ignora vazios, `COUNT(*)` não.

## Transparência ajuda

Mostrar a consulta SQL e o código do gráfico permite que outra pessoa reproduza o resultado. Em demonstrações com IA, a consulta é validada antes de rodar: apenas leitura, apenas a tabela enviada, apenas funções conhecidas.
