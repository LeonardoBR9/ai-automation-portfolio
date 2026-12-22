# Dados de exemplo (sintéticos)

> **Aviso:** todos os dados deste diretório são **sintéticos**, gerados por [`tools/generate_synthetic_data.py`](../../tools/generate_synthetic_data.py) com semente fixa. Não representam pessoas, clientes ou empresas reais. Protocolos como `FICT-000001` são fictícios.

Finalidade: alimentar a demo pública **Agente analista de dados** e permitir que qualquer pessoa reproduza os exemplos localmente sem enviar dados próprios.

**Licença / uso:** uso livre para testar as demos e estudar a estrutura dos arquivos. Os demais direitos seguem o aviso do README principal do repositório (todos os direitos reservados, sem licença de reuso comercial ou redistribuição).

Regerar: `python3 tools/generate_synthetic_data.py` (resultado idêntico a cada execução).

## `vendas-regionais.csv` — 1.200 linhas

| Coluna | Tipo | Descrição |
|---|---|---|
| `data` | data (AAAA-MM-DD) | Dia da venda (2026-01-01 a 2026-11-30) |
| `regiao` | texto | Sul, Sudeste, Nordeste, Norte, Centro-Oeste |
| `canal` | texto | Loja online, Parceiros, Televendas, Loja fisica |
| `produto` | texto | Plano Basico, Plano Pro, Plano Equipe, Modulo Extra, Consultoria |
| `unidades` | inteiro | Unidades vendidas |
| `receita` | decimal (R$) | Receita já com desconto aplicado |
| `desconto` | decimal (0–1) | Fração de desconto concedida |
| `margem` | decimal (0–1) | Margem de contribuição estimada |

Padrões embutidos: sazonalidade em março e novembro; Sudeste e Sul vendem mais; canal Parceiros dá mais desconto.

## `atendimento-sla.csv` — 900 linhas

| Coluna | Tipo | Descrição |
|---|---|---|
| `protocolo` | texto | Identificador fictício (`FICT-nnnnnn`) |
| `canal` | texto | WhatsApp, E-mail, Telefone, Chat do site |
| `categoria` | texto | Cobranca, Acesso, Duvida de uso, Cancelamento, Falha tecnica |
| `prioridade` | texto | Baixa, Media, Alta, Critica |
| `abertura` | data e hora | Abertura do chamado |
| `primeira_resposta` | data e hora | Primeira resposta ao cliente |
| `resolucao` | data e hora | Resolução do chamado |
| `sla_horas` | inteiro | Prazo de resolução contratado, em horas |
| `satisfacao` | inteiro 1–5 (pode ser vazio) | Nota do cliente; ~18% sem resposta |

Padrões embutidos: chamados fora do SLA tendem a notas menores; cancelamento e falha técnica demoram mais.

## `campanhas-marketing.csv` — 600 linhas

| Coluna | Tipo | Descrição |
|---|---|---|
| `data` | data | Dia da veiculação |
| `canal` | texto | Google Ads, Meta Ads, E-mail, LinkedIn, Indicacao |
| `campanha` | texto | Nome da campanha |
| `investimento` | decimal (R$) | Valor investido |
| `impressoes`, `cliques`, `leads`, `conversoes` | inteiros | Funil de marketing |
| `receita_atribuida` | decimal (R$) | Receita atribuída às conversões |

Padrões embutidos: LinkedIn tem custo por clique maior e conversão melhor; Indicação tem o melhor retorno.

## Limites das demos

CSV de até 1 MiB, 5.000 linhas e 25 colunas, UTF-8, sem fórmulas. Estes três arquivos respeitam todos os limites.
