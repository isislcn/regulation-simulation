# Changelog: Proposed Regulation Simulation

## 2026-11-29 (layout): Case Study tab, full source list

### Main page (`index.html`)
- New **Case Study** tab, right after Overview. It holds the case card (facts, why it matters to Microsoft, exposure, parts list) and the no-regret moves. The Overview links to it.
- **Methodology and limitations** gains section 9, **Sources**: all 42 sources in five groups (primary legal texts, reporting on the curb, legal analysis, export controls and trade, Microsoft case studies).
- Circuit-board redesign on both pages. No-regret moves are grouped by owner and sorted by value, then cost. Two explanatory sentences removed.

## 2026-11-29 (revision): Key questions, Microsoft exposure, inline sources, case toggle on the briefing

### Both pages
- The disclaimer now describes the tool as a simulation of the US laws and proposed rules AI datacenter builders need to watch. "Educational" is removed; "not legal advice" stays.
- New **Key questions answered** explainers:
  - why Microsoft is the test case;
  - what 3.2T means, and why the reported curb is not a ban on the whole US market;
  - what the 1260H list, Section 805 and Section 5949 are, and why they bind only federal buying;
  - what linear-drive pluggable optics (LPO) and co-packaged optics (CPO) are, and why they matter to the curb.
- Each case study has a **Why this case matters to Microsoft** note, source links on its public facts, and a **Microsoft's exposure** box.
  - On the main page, the box is calculated: spend at risk, exposed lines, the top three exposures and the rules rated High or Medium.
  - On the briefing, it lists every inject rated High or Medium for the case, with reasons.
- Source links sit with each regulation:
  - main page: purpose table and rule rows;
  - briefing: instruments, injects and candidate injects tables.

  The full source register stays at the end of the briefing.

### Detailed briefing (`overview-tab.html`)
- A **case-study toggle** (Fairwater / Maia 200) shows one case at a time. It stays in step with the board's case-study lens.

## 2026-11-29 (final): Methodology tab, tutorial, abbreviations on the detailed briefing

### Main page (`index.html`)
- **Methodology and limitations** tab, in eight sections:
  - data and evidence levels;
  - the parts-engine steps;
  - the spend-at-risk formula;
  - the decision-weight formula;
  - how the first decision and the rule that hits hardest are chosen;
  - scenario presets and levers;
  - named assumptions;
  - limitations.
- **Tutorial: add injects and case studies** tab:
  - required-field tables;
  - the rule format for scope and exemptions (all / any / not; in, ==, >=, intersects…);
  - downloadable examples: BIS Affiliates Rule inject, fictional enterprise hall;
  - JSON loaders with errors listed per field;
  - a list of loaded items with Remove buttons;
  - a quality checklist.
- Loaded injects run through the same engine and traces as the built-in ones. Loaded case studies join the header toggle. Both are saved in the browser. `BUILT_IN_EXTRAS` holds permanent additions.
- Impact ratings and sources now work for any case study, not only the two built-in ones.

### Detailed briefing (`overview-tab.html`)
- Abbreviations are spelled out where they first appear: about 60 terms, from FCC, NSS, FNPRM and HBOM/SBOM to CFR, DFARS, TCB and SDoC. Decision rows spell out their own terms because the board re-sorts. Jargon in the parts lines (OSFP DR8, CN/TH, ODM TW) is now plain words. Weight regression values are unchanged.

## 2026-11-29 (latest): Main page rebuilt around the Microsoft case studies

### Main page (`index.html`)
- **Case-study toggle** (Fairwater / Maia 200) in the header and on the case card. It drives every tab.
- **Why this matters** section: what the issue is, what is at stake, what each regulation is for (a table of issuer, purpose and mechanism).
- **No-regret moves** section (10 moves, ticks shared with the detailed briefing), with the moves most relevant to the selected case marked.
- **Removed placeholders.** The generic "20 MW AI Hall" data and the buttons that did nothing are gone. The page now has:
  - a rule engine over the case's parts list (12 illustrative lines, 6 per case);
  - working inject switches and mitigation levers;
  - a JSON scenario export;
  - a CSV template download;
  - a CSV/JSON import with row-level validation;
  - a generated decision memo.
- Spend-at-risk cards are calculated, not hard-coded. The Maia 200 rack count can be edited.
- Abbreviations are spelled out where they first appear, and a glossary is added.


### Overview tab (`overview-tab.html`)
- **Case-study lens** above the weight board (All decisions · Fairwater · Maia 200), plus an "Apply lens" button on each case-study card.
- The lens marks each case's **first decision**: the highest weight × case relevance, recalculated whenever the evidence changes. It opens that decision in the detail panel and fades decisions that matter little to the case.
- It also shows the **most relevant impact**: the inject or candidate inject with the highest rating that moves the first decision. The row is tagged and highlighted in its table, and the case's impact column is emphasized.
- Board weights are unchanged, and `scripts/check-overview.mjs` still passes.

### Main page (`index.html`)
- The "Compare a case study" buttons now highlight the most relevant rule in the Overview status lists, with a rating chip per rule for that build. Low-rated rules are faded.
- They also highlight the first decision in "Hard decisions to test". The lens cards ("Most relevant impact", "First decision", "Next in line") scroll to and flash the highlighted item.
- The lens follows the scenario presets. Its weights and rankings are precomputed from the Overview tab engine.

### Docs
- `SPECIFICATIONS.md` §14.4 describes the relevance table, the selection rules and the expected results.

## 2026-11-29: No-regret moves, candidate injects, Ready-inject switches

### Overview tab (`overview-tab.html`)
- **Ready injects on the weight board.** Three switches replace the "How a curb would be written" selector:
  - FCC test-lab rule (Dec 1, 2028): on by default (adopted)
  - BIS Data Center Rule (D:5 remote access): on by default (in force)
  - InnoLight / Eoptolink named on the Covered List: off by default (analyst scenario)
- **New decision:** Tenant screening for D:5 remote access. The board now ranks 12 decisions, and a line above it shows which Ready injects are on.
- **Default weights changed** (because two laws now count): optics generation 58 → 73, supplier mix 56 → 66, tenant screening 64 (new), last-time buy 37 → 50. Federal segregation stays at 82.
- **New section, Candidate injects:** eight more injects with status, Fairwater / Maia 200 impact and readiness:
  - test-lab rule
  - BIS Affiliates Rule
  - China optics-materials controls
  - BIS Data Center Rule
  - ICTS datacenter networking rule
  - FY2027 NDAA
  - named-producer listing
  - Section 232 Phase 2
- **New section, No-regret moves:** ten moves with owner, cost, first step, "done when", and value in five scenarios. Ticks are stored per browser.
- The lede, the case-study key decisions and the as-of date (Nov 29, 2026) have been updated. Sources now cover the candidate injects.

### Docs
- `SPECIFICATIONS.md` has new sections: §14.1 no-regret moves, §14.2 candidate injects, §14.3 Ready-inject switches and regression weights.

### Tooling
- New `scripts/check-overview.mjs` checks required sections, script syntax and decision-weight regression values. Run `node scripts/check-overview.mjs overview-tab.html`.

## 2026-11-28: Demo BOM version (already on GitHub)
- Two Microsoft case studies (Fairwater, Azure Maia 200) replaced the generic demo parts list.
- New sections in the Overview tab: Background, and Injects and impact.
- Added `demo_bom.json` (12 illustrative lines) and `bom_template.csv`.
