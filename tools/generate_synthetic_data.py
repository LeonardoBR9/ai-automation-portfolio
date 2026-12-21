#!/usr/bin/env python3
"""Gera os CSVs sintéticos de examples/data (determinístico, seed fixa). Nenhum dado real."""
import csv
import random
from datetime import date, datetime, timedelta
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "examples" / "data"
rng = random.Random(20261221)


def vendas(n=1200):
    regioes = {"Sul": 1.10, "Sudeste": 1.35, "Nordeste": 0.90, "Norte": 0.70, "Centro-Oeste": 0.85}
    canais = {"Loja online": 1.0, "Parceiros": 0.8, "Televendas": 0.55, "Loja fisica": 1.2}
    produtos = {"Plano Basico": (49.9, 0.62), "Plano Pro": (129.9, 0.55), "Plano Equipe": (349.0, 0.48),
                "Modulo Extra": (29.9, 0.70), "Consultoria": (890.0, 0.38)}
    start = date(2026, 1, 1)
    rows = []
    for _ in range(n):
        d = start + timedelta(days=rng.randint(0, 333))
        reg, canal, prod = rng.choice(list(regioes)), rng.choice(list(canais)), rng.choice(list(produtos))
        preco, margem_base = produtos[prod]
        sazonal = 1.25 if d.month in (3, 11) else 1.0
        unidades = max(1, int(rng.gauss(6, 3) * regioes[reg] * canais[canal] * sazonal))
        desconto = round(rng.choice([0, 0, 0.05, 0.1, 0.15, 0.2]) + (0.05 if canal == "Parceiros" else 0), 2)
        receita = round(unidades * preco * (1 - desconto), 2)
        margem = round(max(0.05, margem_base - desconto * 0.8 + rng.gauss(0, 0.03)), 3)
        rows.append([d.isoformat(), reg, canal, prod, unidades, receita, desconto, margem])
    rows.sort(key=lambda r: r[0])
    return ["data", "regiao", "canal", "produto", "unidades", "receita", "desconto", "margem"], rows


def atendimento(n=900):
    canais = ["WhatsApp", "E-mail", "Telefone", "Chat do site"]
    cats = {"Cobranca": 8, "Acesso": 4, "Duvida de uso": 6, "Cancelamento": 12, "Falha tecnica": 10}
    prio = {"Baixa": 48, "Media": 24, "Alta": 8, "Critica": 2}
    start = datetime(2026, 1, 5, 8, 0)
    rows = []
    for i in range(1, n + 1):
        ab = start + timedelta(minutes=rng.randint(0, 60 * 24 * 320))
        canal, cat, pr = rng.choice(canais), rng.choice(list(cats)), rng.choices(list(prio), [40, 35, 18, 7])[0]
        sla = prio[pr]
        fr = max(2, int(rng.expovariate(1 / (sla * 12 if canal in ("E-mail", "Telefone") else sla * 6))))
        resolucao_h = max(0.3, rng.gauss(cats[cat], cats[cat] * 0.6))
        primeira = ab + timedelta(minutes=fr)
        resolvido = ab + timedelta(hours=resolucao_h + fr / 60)
        sat = "" if rng.random() < 0.18 else min(5, max(1, round(rng.gauss(4.1 - (resolucao_h > sla) * 1.2, 0.9))))
        rows.append([f"FICT-{i:06d}", canal, cat, pr, ab.strftime("%Y-%m-%d %H:%M:%S"),
                     primeira.strftime("%Y-%m-%d %H:%M:%S"), resolvido.strftime("%Y-%m-%d %H:%M:%S"), sla, sat])
    rows.sort(key=lambda r: r[4])
    return ["protocolo", "canal", "categoria", "prioridade", "abertura", "primeira_resposta", "resolucao",
            "sla_horas", "satisfacao"], rows


def campanhas(n=600):
    canais = {"Google Ads": (2.1, 0.035, 0.07), "Meta Ads": (1.4, 0.022, 0.05), "E-mail": (0.25, 0.04, 0.09),
              "LinkedIn": (4.5, 0.012, 0.11), "Indicacao": (0.6, 0.06, 0.18)}
    nomes = ["Black Friday", "Lancamento Pro", "Reativacao", "Webinar IA", "Guia gratuito", "Oferta de verao"]
    start = date(2026, 1, 1)
    rows = []
    for _ in range(n):
        d = start + timedelta(days=rng.randint(0, 333))
        canal, camp = rng.choice(list(canais)), rng.choice(nomes)
        cpc, ctr, conv = canais[canal]
        invest = round(rng.uniform(150, 4200) * (1.4 if camp == "Black Friday" else 1.0), 2)
        cliques = max(1, int(invest / cpc * rng.uniform(0.8, 1.2)))
        impr = max(cliques, int(cliques / ctr * rng.uniform(0.85, 1.15)))
        leads = int(cliques * rng.uniform(0.04, 0.12))
        conversoes = int(leads * conv * rng.uniform(0.6, 1.4) * 4)
        receita = round(conversoes * rng.uniform(180, 520), 2)
        rows.append([d.isoformat(), canal, camp, invest, impr, cliques, leads, conversoes, receita])
    rows.sort(key=lambda r: r[0])
    return ["data", "canal", "campanha", "investimento", "impressoes", "cliques", "leads", "conversoes",
            "receita_atribuida"], rows


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in (("vendas-regionais.csv", vendas), ("atendimento-sla.csv", atendimento),
                     ("campanhas-marketing.csv", campanhas)):
        header, rows = fn()
        with open(OUT / name, "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh, lineterminator="\n")
            w.writerow(header)
            w.writerows(rows)
        print(name, len(rows), "linhas")


if __name__ == "__main__":
    main()
