# Estudo de caso de infraestrutura

**Português** | [English](README.md)

[Voltar ao portfólio](../../README.pt-BR.md)

Este documento descreve, em nível abstrato, as práticas de infraestrutura por trás das automações apresentadas neste portfólio. Ele é genérico de propósito: não divulga fornecedores, endereços, domínios, hostnames, quantidades de containers por servidor nem métricas reais.

## Arquitetura

A plataforma é dividida em um **plano de controle** e um ou mais **nós de execução**.

- **Plano de controle:** o Coolify gerencia deploys, a configuração de ambiente e o ciclo de vida dos serviços em containers.
- **Nós de execução:** hosts Docker que rodam as cargas de trabalho (motores de automação, bancos de dados e caches de apoio e a stack de monitoramento).
- **Entrada (ingress):** o Traefik termina o TLS e roteia apenas os serviços que devem ser públicos.
- **Rede privada:** o Tailscale conecta os nós e os operadores. Os serviços internos só são acessíveis por ela.

```mermaid
flowchart TB
    OP["Operador"] -->|"Chave SSH + rede privada"| TS["Rede privada Tailscale"]
    TS --> CP["Plano de controle<br/>(Coolify)"]
    CP -->|"faz deploy"| N1["Nó de execução A<br/>(Docker)"]
    CP -->|"faz deploy"| N2["Nó de execução B<br/>(Docker)"]
    INET["Tráfego público"] --> TR["Ingress Traefik<br/>(TLS)"]
    TR --> N1
    TR --> N2
    N1 --> MON["Prometheus + Grafana"]
    N2 --> MON
    TS -.->|"somente serviços internos"| MON
```

## Checklist de hardening

- [x] O SSH aceita apenas chaves; a autenticação por senha está desativada.
- [x] O encaminhamento X11 está desativado.
- [x] `MaxAuthTries 3`.
- [x] O Fail2ban protege o serviço SSH.
- [x] Serviços internos (dashboards, painéis administrativos, bancos de dados) são expostos apenas na rede privada.
- [x] As regras de acesso (ACL) são restritas ao que cada papel precisa.
- [x] Os segredos ficam em arquivos `.env` mantidos fora do controle de versão, nunca em repositórios ou imagens.

## Rotina de atualização

1. **Fixar versões:** as imagens de container são fixadas por digest, de modo que um deploy seja reproduzível.
2. **Backup primeiro:** faça um backup antes da mudança e verifique-o com um checksum SHA-256.
3. **Aplicar a mudança** em um componente por vez.
4. **Validar de forma independente:** uma verificação que não dependa da mensagem de sucesso da própria ferramenta de deploy (por exemplo, um health check feito de fora do fluxo de atualização).
5. **Reverter (rollback)** para o digest anterior e o backup verificado se a validação falhar. Os passos de rollback são documentados antes de a mudança começar.

## Observabilidade

- O **Prometheus** coleta métricas de hosts e containers.
- O **Grafana** fornece dashboards de capacidade, disponibilidade e saúde dos serviços.
- Os dashboards são usados para identificar regressões após atualizações e para acompanhar tendências de capacidade.
- Este documento não inclui endpoints, labels, nomes de jobs ou de containers reais, nem capturas de tela, para evitar a exposição da topologia. Qualquer gráfico exibido no futuro seria agregado, revisado e identificado como ilustrativo.

## Escopo e avisos

- Este é um resumo arquitetural, não um manual de operações nem uma exportação de configuração.
- As afirmações aqui descrevem práticas, não garantias de disponibilidade ou de segurança para terceiros.
- Todos os direitos reservados. Consulte o [README do portfólio](../../README.pt-BR.md#direitos) para os termos.
