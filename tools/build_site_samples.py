#!/usr/bin/env python3
"""Gera site/assets/samples.js a partir dos CSVs sintéticos de examples/data.
Determinístico: primeiras MAX_ROWS linhas de dados de cada arquivo, sem rede e sem segredos.
Uso: python3 tools/build_site_samples.py examples/data site/assets/samples.js"""
import json
import sys
from pathlib import Path

MAX_ROWS = 300
NAMES = ("vendas-regionais", "atendimento-sla", "campanhas-marketing")


def main(data_dir: str, out_file: str) -> None:
    samples = {}
    for name in NAMES:
        lines = Path(data_dir, f"{name}.csv").read_text(encoding="utf-8").splitlines()
        samples[name] = "\n".join(lines[: MAX_ROWS + 1]) + "\n"
    body = json.dumps(samples, ensure_ascii=False, indent=1, sort_keys=True)
    Path(out_file).write_text(
        "/* Gerado por tools/build_site_samples.py. Dados 100% sintéticos (examples/data). */\n"
        "window.DEMO_SAMPLES = Object.freeze(" + body + ");\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
