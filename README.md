# Reg-Intel Inject

A simulation of the US laws and proposed rules that AI datacenter builders need to watch: FCC equipment rules, defense purchasing bans and export controls. It is tested on two Microsoft builds.

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 4173
```

Then visit `http://127.0.0.1:4173/index.html`.

## Included views

A toggle in the header switches every view between the two Microsoft case studies: **Fairwater** (AI training superfactory) and **Azure Maia 200** (first-party inference racks).

- **Overview**: why this matters (the problem, what is at stake, what each regulation is for), the selected case study, spend at risk, scenario presets, the first decision and the rule that hits the build hardest, rules in force vs. signaled, ranked decisions, no-regret moves, and a glossary
- **Simulation**: rule engine over the case's parts list, with a timeline, an exposure heatmap, per-part traces, mitigation levers, and a scenario export (JSON)
- **Inject library**: every regulation with purpose, scope, sources and an on/off switch
- **Parts list import**: CSV template download, CSV/JSON upload with row-level validation, and a field guide
- **Decision memo**: generated from the current settings; printable
- **Methodology and limitations**: how every number is produced (evidence caps, the parts engine, spend at risk, decision weights, the first decision), the assumptions, and what the simulation cannot tell you
- **Tutorial: add injects and case studies**: which information each needs, field tables, downloadable examples, and file loaders with validation. Loaded items are saved in the browser. To make one permanent, paste its JSON into `BUILT_IN_EXTRAS` in `index.html`
- **Detailed counsel briefing**: `overview-tab.html`, the full decision-weight board. Abbreviations are spelled out where they first appear

## Scope

This is a planning simulation, not legal advice. Regulatory status is as of the date below. Microsoft has not disclosed its suppliers, so the parts lists (makers, quantities, costs, US-content shares) are illustrative modeling assumptions. Re-check live FCC, DoD, Congress, and federal-register sources before relying on a result.

## What's new (Nov 29, 2026)

- Ready-inject switches on the weight board
- No-regret moves
- Candidate injects
- Main page rebuilt around the two Microsoft case studies, with no placeholder controls

Regulatory status last verified: Nov 29, 2026.

