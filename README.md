# JT-60SA interactive anatomy

Build the page with Node 22 or later, then open `dist/JT-60SA.html` in a WebGL 2 browser. That one file includes the viewer, fonts, model and records. `dist/index.html` is the same page as separate files.

```powershell
npm ci
npm run build
```

External papers and optional camera or speech features may require network access or browser permissions.

**Reference only.** This is a study of the superconducting tokamak at Naka. The hardware reference is the [March 2026 upgrade](https://fusionforenergy.europa.eu/news/europe-and-japan-restart-jt-60sa). The plasma represents the full-current inductive design in [Research Plan Table 1-1, scenario 2](https://www.jt60sa.org/wp/wp-content/uploads/2021/02/JT-60SA_Res_Plan-5.pdf). The 5.5 MA figure is a target. Look under Plasma for the separate 2023 commissioning result.

## Try three views

- **From the outside in** — Click Cutaway to close the vessel, then press H to remove the lid and body. Compare the vertical D-shaped magnets with the horizontal equilibrium rings. Click a component to see its record, or double-click to isolate it.
- **The closing sector** — Search for Vacuum vessel, inspect it and browse to the 20° closure. It filled the opening left for coil insertion. Explode separates sections at construction boundaries for study. The seams are welded.
- **From plasma to wall** — In the cutaway press P to compare the exhaust branches with the two rows of targets. Use Take a divertor cassette apart, then the step arrows. Click a tile for its sheet. For a second example inspect Equatorial ports and press T. Adjust Spread to compare the holes in the two flanges.

## Controls

| Action | Input |
| --- | --- |
| Orbit, pan, zoom | Drag, right-drag, scroll or pinch |
| Search, inspect selection, go back | /, I, Esc |
| Cutaway, cryostat visibility, plasma | C, H, P |
| Explode, change spread | E, [ and ] |
| Take apart, ghost context, sheets | T, G, S |
| Previous or next piece, home | Comma or period, 0 |
| Orientation presets | 1–4 |

Copy link preserves the state in the address. To share an offline view, send the file and its hash fragment together. Use Documentation for the evidence ledger, and Install for illustrative kits, print and CSV. Empty values need owner confirmation. Optional voice and hand control require explicit activation.

## Scope of the drawing

The 14 component families contain 157 selectable pieces. Each has a named place in the model. The 13 references, their dates and the values they support are in [data.js](data.js). Geometry in [machine.js](machine.js) uses centimetres and a vertical z-axis. The scale bar is in metres.

- The 18 TF coils, four solenoid modules and six EF coils follow the magnet inventory. The 2018 shipping dimensions take precedence over the earlier rounded assembly account. The 2024 PF table supplies the winding sizes. Vertical positions, colours, mounts and fine structure are illustrative.
- The [QST assembly log](https://www.qst.go.jp/site/jt60-english/6599.html) supplies the vessel dimensions and ten installation sectors. The model uses seven 40° sectors, two 30° sectors and the 20° closure. Azimuths describe the drawing. Panel divisions, cryostat splits and access bores do not represent an as-built survey.
- The 36 lower cassettes follow the 10° pitch in Appendix B of the research plan. The bolted target is a design example. The port joint demonstrates how a drilled rim, seal, cover, bolts and nuts fit. Thread dimensions, torques, materials without evidence, handling and test procedures require owner data. Do not use the model for fabrication or maintenance.
- The glow uses an illustrative violet edge informed by QST's P15 camera image. The plotted shape and exhaust branches are schematic. The Lawson chart shows comparison shots only. It does not substitute a JT-60U result for JT-60SA.

## Reproduce the checks

The checks need Node 22 or later and Chromium, Chrome or Edge. On Windows, `$env:CHECK_FLAGS = '--use-angle=d3d11'` makes them use the graphics card.

| Command | Runs |
| --- | --- |
| `npm run check` | data, shared features, offline copy and smoke tests |
| `npm run release` | the same with no draft value allowed, plus the full layout gate |
| `npm run check -- parity` | one suite: `data`, `parity`, `offline`, `smoke` or `gate` |
| `npx fusion-frame pictures jt-60sa` | the hub pictures; needs Python with Pillow |

Results go to `out/`. The viewer comes from [Fusion Anatomy frame](https://github.com/HaoPhuc/fusion-anatomy-frame) 2.0.0, pinned with its hash in `package-lock.json`. This repository holds only the files listed in [AGENTS.md](AGENTS.md).
