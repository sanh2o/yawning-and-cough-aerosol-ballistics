# Wells Droplet Fall-vs-Evap Physics

> **How long does a 5 µm sneeze aerosol float in a quiet room — vs. a heavy 100 µm spit droplet?**

Stokes settling falls as d²: a heavy 100 µm droplet hits the floor in just 5.5 seconds — while a tiny 5 µm aerosol lingers suspended for 36 MINUTES waiting to be inhaled!

- **Live interactive site:** [https://sanh2o.github.io/yawning-and-cough-aerosol-ballistics/](https://sanh2o.github.io/yawning-and-cough-aerosol-ballistics/)
- **Study ID:** Tier 3 `#442` · Strange medicine, senses, sleep & human oddities · Parent: `HospitalSim`
- **Coverage:** GLOBAL, US, IN, JP

## Practical takeaway

- Outdoor breezes and open cross-windows dilute floating 5 µm fog infinitely better than Plexiglas dividers alone.
- HEPA filters and MERV-13 HVAC target the exact 1–10 µm floaters that gravity refuses to clear.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Assumes still air; thermal body plumes, HVAC drafts, and humid cough jets keep aerosols aloft or carry them much farther.

## License

MIT License — see [`LICENSE`](LICENSE).
