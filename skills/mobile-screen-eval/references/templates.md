# Output Templates

Two templates: per-screen markdown report and batch summary. Use these exactly — consistency across screens is what makes batch output analyzable.

---

# Template 1 — Per-Screen Markdown Report

Save as `{screen_id}.md`. One file per screen.

```markdown
# Screen Eval: {screen_name}

**Screen ID:** {screen_id}
**Flow:** {flow name or "unknown — see assumptions"}
**Screen type:** {entry | list | detail | form | confirmation | error | empty state | modal | bottom sheet | other}
**Platform:** {iOS | Android | Both}
**Evaluated:** {date}

---

## Assumptions made

{Include only when flow or user goal was inferred. State each inference explicitly.
State which findings would change if an assumption is wrong.
If nothing was inferred, write "None — flow context provided."}

---

## What's working

{2–6 observations of things the screen does well.
State the pattern, explain why it works in plain language, optionally name the principle.
Never lead with the principle name — lead with the observation.

Example format:
- The error message names the specific field that failed and tells the user exactly what to fix.
  This removes any guesswork and lets the user act immediately without rereading the form.

If nothing stands out, write "No standout positives noted on this screen."}

---

## Findings

### Layer 1: Nielsen's 10 Heuristics

#### [Sev X] H{n} — {heuristic name}: {short issue headline}
*{One-line plain-language definition of this heuristic and why it applies here.}*

**Element:** {exact UI element — name it specifically}
**Observation:** {plain-language description of what was observed — measurements, copy, colours, proportions}
**Why it's a problem:** {explicit reasoning — concrete consequence for the user, not abstract description}
**Recommendation:** {concrete, implementable fix — show what good looks like, not just what bad is}
**Effort hint:** {S = hours | M = days | L = weeks}
**Also touches (only when same element fails another layer):**
- {Layer name — criterion/heuristic}: {one sentence on how the breach occurs here}

{Repeat for each finding. If no findings in this layer, write "No findings in this layer."}

---

### Layer 2: WCAG 2.1 AA

#### [Sev X] {WCAG criterion number and name}: {short issue headline}
*{One-line plain-language definition of this criterion and why it applies here.}*

**Element:** {exact UI element}
**Observation:** {what was observed}
**Why it's a problem:** {consequence for users with disabilities specifically}
**Recommendation:** {concrete fix}
**Effort hint:** {S | M | L}
**Also touches (if applicable):**
- {Layer name}: {one sentence}

---

### Layer 3: Mobile Platform Accessibility

#### [Sev X] {Platform guideline}: {short issue headline}
*{One-line plain-language definition of this guideline and why it applies here.}*

**Element:** {exact UI element}
**Observation:** {what was observed}
**Why it's a problem:** {consequence}
**Recommendation:** {concrete fix}
**Effort hint:** {S | M | L}

---

## Recommendations, prioritised

Single-line format. Sorted by severity, then by impact × effort within each severity level.

1. [Sev 4] {issue headline} — {recommendation headline}
2. [Sev 4] {issue headline} — {recommendation headline}
3. [Sev 3] {issue headline} — {recommendation headline}
4. [Sev 3] {issue headline} — {recommendation headline}
5. [Sev 2] {issue headline} — {recommendation headline}
{...and so on}

---

## Open questions for the designer

{Things the eval couldn't answer without more context.
E.g. "Is the top-right placement of this button intentional for a specific interaction context?"
If nothing is unclear, omit this section.}
```

---

# Template 2 — Batch Summary

Save as `summary.md` after all screens in a batch are evaluated.

```markdown
# Batch Eval Summary: {batch name}

**Screens evaluated:** {N}
**Date range:** {start} – {end}
**Total findings:** {N}

---

## Findings by severity

| Severity | Count | % of total |
|---|---|---|
| 4 — Catastrophic | {n} | {%} |
| 3 — Major | {n} | {%} |
| 2 — Minor | {n} | {%} |
| 1 — Cosmetic | {n} | {%} |

---

## Findings by layer

| Layer | Count | % of total |
|---|---|---|
| Nielsen's 10 | {n} | {%} |
| WCAG 2.1 AA | {n} | {%} |
| Mobile Platform A11y | {n} | {%} |

---

## Most-violated heuristics (top 5)

| Rank | Heuristic | Screens affected | Findings |
|---|---|---|---|
| 1 | {e.g., H8 Aesthetic and minimalist} | {n} | {n} |
| 2 | ... | ... | ... |

---

## Recurring patterns

{3–6 patterns that appear across multiple screens. For each:}

### {Pattern name}
- **Appears on:** {N screens — list top 3 by ID}
- **What it is:** {description}
- **Why it matters:** {user impact}
- **Systemic fix:** {one design-system or guideline change that would address it everywhere}

---

## Fix-these-first list

Top issues ranked by (severity × frequency).

| Rank | Issue | Sev | Screens | Est. effort |
|---|---|---|---|---|
| 1 | {issue} | 4 | {n} | S |
| ... | ... | ... | ... | ... |

---

## What's working across the batch

{Positive patterns worth preserving in future redesigns.}
```

---

# Batch scale notes

- Write per-screen output immediately after each screen — do not batch at the end
- Zero-pad screen IDs for natural file sorting: `001-home.md`, `002-login.md`
- For screen variants (same screen, different state), evaluate the primary state fully and note only the deltas for variants
- If running in Claude Code, append to a master CSV alongside per-screen markdown — one row per finding, columns: screen_id, screen_name, layer, heuristic, element, issue, severity, recommendation, effort
