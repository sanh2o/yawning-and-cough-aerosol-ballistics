#!/usr/bin/env python3
"""Generate web/data/study.json for yawning-and-cough-aerosol-ballistics."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 442,
    "slug": "yawning-and-cough-aerosol-ballistics",
    "title": "Wells Droplet Fall-vs-Evap Physics",
    "question": "How long does a 5 µm sneeze aerosol float in a quiet room — vs. a heavy 100 µm spit droplet?",
    "parent": "HospitalSim",
    "section": "Y",
    "section_name": "Strange medicine, senses, sleep & human oddities",
    "places": [
      "GLOBAL",
      "US",
      "IN",
      "JP"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "height_m": 1.7,
  "diameters": [
    {
      "name": "Fine aerosol (2 µm)",
      "d_um": 2
    },
    {
      "name": "Small aerosol (5 µm)",
      "d_um": 5
    },
    {
      "name": "Medium mist (10 µm)",
      "d_um": 10
    },
    {
      "name": "Large mist (30 µm)",
      "d_um": 30
    },
    {
      "name": "Spray drop (100 µm)",
      "d_um": 100
    },
    {
      "name": "Heavy drop (200 µm)",
      "d_um": 200
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
