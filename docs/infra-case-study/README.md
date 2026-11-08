# Infrastructure Case Study

[Back to portfolio](../../README.md) | [Voltar ao portfólio](../../README.pt-BR.md)

> **Resumo (PT):** visão abstrata da infraestrutura que sustenta automações em produção: um plano de controle e nós de execução com Coolify, Traefik e Tailscale; checklist de hardening; rotina de atualização com versões fixadas por digest, backup verificado por SHA-256 e rollback; e observabilidade com Prometheus e Grafana. O texto é deliberadamente genérico: não há fornecedores, endereços, domínios, hostnames nem quantidades por servidor, e não há captura de tela nem gráfico de métricas reais.

This document describes, at an abstract level, the infrastructure practices behind the automations shown in this portfolio. It is intentionally generic: no providers, addresses, domains, hostnames, per-server container counts or real metrics are disclosed.

## Architecture

The platform is split into a **control plane** and one or more **execution nodes**.

- **Control plane:** Coolify manages deployments, environment configuration and the lifecycle of containerized services.
- **Execution nodes:** Docker hosts that run the workloads (automation engines, supporting databases and caches, and the monitoring stack).
- **Ingress:** Traefik terminates TLS and routes only the services that are meant to be public.
- **Private network:** Tailscale connects the nodes and operators. Internal services are reachable only through it.

```mermaid
flowchart TB
    OP["Operator"] -->|"SSH key + private network"| TS["Tailscale private network"]
    TS --> CP["Control plane<br/>(Coolify)"]
    CP -->|"deploys"| N1["Execution node A<br/>(Docker)"]
    CP -->|"deploys"| N2["Execution node B<br/>(Docker)"]
    INET["Public traffic"] --> TR["Traefik ingress<br/>(TLS)"]
    TR --> N1
    TR --> N2
    N1 --> MON["Prometheus + Grafana"]
    N2 --> MON
    TS -.->|"internal services only"| MON
```

## Hardening checklist

- [x] SSH accepts keys only; password authentication is disabled.
- [x] X11 forwarding is disabled.
- [x] `MaxAuthTries 3`.
- [x] Fail2ban protects the SSH service.
- [x] Internal services (dashboards, admin panels, databases) are exposed only on the private network.
- [x] Access rules (ACL) are restricted to what each role needs.
- [x] Secrets live in `.env` files kept out of version control, never in repositories or images.

## Update routine

1. **Pin versions:** container images are pinned by digest, so a deployment is reproducible.
2. **Back up first:** take a backup before the change and verify it with a SHA-256 checksum.
3. **Apply the change** on one component at a time.
4. **Validate independently:** a check that does not rely on the deploy tool's own success message (for example, a health check from outside the update flow).
5. **Roll back** to the previous digest and the verified backup if validation fails. The rollback steps are documented before the change starts.

## Observability

- **Prometheus** collects metrics from hosts and containers.
- **Grafana** provides dashboards for capacity, availability and service health.
- Dashboards are used to spot regressions after updates and to review capacity trends.
- This document does not include real endpoints, labels, job or container names, or screenshots, to avoid exposing topology. Any chart shown in the future would be aggregated, reviewed and labeled as illustrative.

## Scope and disclaimers

- This is an architectural summary, not an operations manual or a configuration export.
- Statements here describe practices, not guarantees of availability or security for any third party.
- All rights reserved. See the [portfolio README](../../README.md#rights) for terms.
