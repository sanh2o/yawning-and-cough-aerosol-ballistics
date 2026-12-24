import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fallMinutes, fallSeconds } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.diameters.map(x => ({ ...x, sec: fallSeconds(x.d_um, data.height_m), min: fallMinutes(x.d_um, data.height_m) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['label,d_um,fall_sec,fall_min', ...rows.map(r => `"${r.name}",${r.d_um},${r.sec.toFixed(2)},${r.min.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Wells Droplet Fall-vs-Evap Physics', '',
  `From 1.7 m still air, a **100 µm** droplet hits the floor in **${rows[4].sec.toFixed(1)} s**, whereas a **5 µm** aerosol floats for **${rows[1].min.toFixed(1)} minutes**.`, '',
  '## What This Calculation Cannot Say',
  '- Still-air Stokes ignores HVAC airflow, coughing jets, and mid-flight evaporation.', ''
].join('\n'));
console.log('Wrote droplet ballistics results');
