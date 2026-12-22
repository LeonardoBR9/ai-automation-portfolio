/* Configuração pública das demos. NÃO coloque segredos aqui.
 * status: "offline" (sem chamadas de rede) | "maintenance" | "online".
 * Para ativar, troque o status e publique este arquivo; para desligar, volte para "offline". */
window.DEMO_CONFIG = Object.freeze({
  analista: Object.freeze({
    status: "offline",
    endpoint: "https://hooks.n8n.icp6.proll.ia.br/webhook/demo/analista-dados"
  }),
  rag: Object.freeze({
    status: "offline",
    endpoint: "https://hooks.n8n.icp6.proll.ia.br/webhook/demo/rag-agentico"
  })
});
