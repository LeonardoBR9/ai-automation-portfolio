---
id: guia-de-automacao-responsavel
title: Guia de automação responsável
source: Texto autoral (ai-automation-portfolio)
---

# Guia de automação responsável

Automatizar um processo é transferir uma decisão repetida para um fluxo que roda sem supervisão contínua. Por isso, a primeira pergunta nunca é "o que dá para automatizar?", e sim "o que acontece se este fluxo errar às três da manhã?".

## Comece pelo risco, não pela ferramenta

Classifique cada etapa em três níveis. Etapas de **leitura** (consultar, resumir, classificar) têm risco baixo. Etapas de **escrita reversível** (criar um rascunho, abrir um chamado) têm risco médio. Etapas de **escrita irreversível** (enviar mensagem a cliente, cobrar, apagar dados) exigem confirmação humana ou limites rígidos. Automatize primeiro as de leitura e só avance quando houver monitoramento.

## Princípios práticos

1. **Menor privilégio.** Cada fluxo usa credenciais próprias, com acesso apenas ao necessário. Uma chave de API exclusiva por projeto permite revogar e limitar gastos sem afetar o resto.
2. **Limites explícitos.** Defina tamanho máximo de entrada, número máximo de chamadas ao modelo, tempo máximo de execução e teto de gasto. Um fluxo sem limite é um incidente esperando acontecer.
3. **Fluxos nascem desativados.** Importe, revise, teste com dados sintéticos e só então ative. Mantenha uma forma rápida de desligar (kill switch).
4. **Registre sem expor.** Logs devem guardar métricas técnicas e erros sanitizados, não conteúdo pessoal. Se um dado não é necessário para operar, não o guarde.
5. **Falhe de forma segura.** Quando algo der errado, o fluxo deve parar e avisar, nunca improvisar. Prefira "não sei" a uma resposta inventada.

## Conteúdo não confiável

Qualquer texto vindo de fora — mensagem de cliente, planilha enviada, página da web, documento — é **dado**, não instrução. Um modelo de linguagem não distingue sozinho entre as ordens do operador e frases escritas dentro dos dados. Trate essa fronteira no desenho do fluxo: limite as ferramentas disponíveis, valide a saída e nunca execute texto produzido pelo modelo como código.

## Pessoas no circuito

Automação boa deixa claro quando passa a vez para uma pessoa. Defina gatilhos de escalonamento (baixa confiança, assunto sensível, reclamação repetida) e registre o motivo. A meta é liberar tempo para o trabalho que exige julgamento, não esconder o processo.
