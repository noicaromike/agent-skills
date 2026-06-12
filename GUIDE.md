# Agent Skills — Usage Guide

A practical guide to using all five skills in your day-to-day AI development workflow.

---

## Installation

### Option 1 — npx from npm (recommended)

```bash
npx @noicaromike/agent-skills@latest
```

Install into a custom directory:

```bash
npx @noicaromike/agent-skills@latest -- --output ./my-agent-skills
```

### Option 2 — npx from GitHub (no npm account needed)

```bash
npx github:noicaromike/agent-skills
```

### Option 3 — Manual

Copy the skill folders directly into your agent's instruction directory:

```bash
# Claude Code
cp -r architect imprint recover remember review .agent/

# Cursor
cp -r architect imprint recover remember review .cursor/rules/
```

---

## The Five Skills

---

### /architect — Plan before you build

**When to run:** Before writing any code for a new feature.

**What it does:**
Walks you through a structured planning session with your AI before a single line of code is written. It aligns on terminology, surfaces the decisions that actually matter, and produces a written implementation plan you confirm before anything starts.

**How to invoke:**

```
/architect
```

Then describe the feature you want to build. The AI will:

1. Read any existing code or context
2. Align on shared language — confirm you mean the same things by the same words
3. Ask only the decisions that change what gets built
4. Say "Blueprint ready" when planning is complete
5. Write an implementation plan for you to confirm

**When the plan is confirmed, building begins. Not before.**

---

### /review — Verify before you move on

**When to run:** After completing any feature, before starting the next one.

**What it does:**
Reviews what was built across three layers: does it match the plan, does it respect the system architecture and design standards, and is it production ready. Reports issues clearly so you decide what to fix.

**How to invoke:**

```
/review
```

Each issue is labelled with a severity:

| Severity | Meaning |
|---|---|
| **Critical** | Fix before moving on |
| **Important** | Fix soon |
| **Minor** | Fix when convenient |

**The AI will not fix anything. It reports. You decide.**

---

### /imprint — Lock in UI consistency

**When to run:** After building any UI component.

**What it does:**
Reads the component that was just built, extracts the visual patterns that matter for consistency, and saves them to `ui-registry.md`. Every future component built after this one will reference that registry to match what already exists.

**How to invoke:**

```
/imprint
```

Target a specific file:

```
/imprint src/components/Card.tsx
```

Audit an existing codebase for inconsistencies before starting fresh:

```
/imprint audit
```

---

### /remember — Never lose context between sessions

**When to run:**
- At the **end** of every session: `/remember save`
- At the **start** of every session: `/remember restore`

**How to invoke:**

```
/remember save
/remember restore
```

**What gets saved:** specific files built, architectural decisions, problems solved, current state, what comes next, open questions.

**What never gets saved:** API keys, tokens, passwords, credentials — ever.

**The rule:** Every session ends with `/remember save`. Every session starts with `/remember restore`.

---

### /recover — Diagnose before you fix

**When to run:** When something goes wrong and you are not sure how to respond.

**How to invoke:**

```
/recover
```

The AI identifies which of three failure modes you are in:

| Failure Mode | Signs | Response |
|---|---|---|
| **1 — Specific thing broken** | Isolated bug, first or second fix attempt | Targeted fix |
| **2 — Session gone wrong** | Multiple fixes made it worse, context polluted | Hard reset — end session, start fresh |
| **3 — Foundation wrong** | Code runs but behaviour is fundamentally wrong | Rethink — name the wrong assumption, confirm new approach |

---

## Recommended Workflow

```
Start of session
└── /remember restore

Planning a new feature
└── /architect

After building
└── /review
└── /imprint  (if UI was built)

End of session
└── /remember save

When something breaks
└── /recover
```

---

## Files Created by These Skills

| File | Created by | Purpose |
|---|---|---|
| `memory.md` | `/remember save` | Session context for next session |
| `ui-registry.md` | `/imprint` | Visual pattern registry for UI consistency |

Commit both files to your repository so they persist across machines and collaborators.

---

## Tips

**Run `/architect` even for small features.** The planning session takes five minutes. Discovering a wrong assumption after an hour of building takes much longer.

**Run `/review` before moving on, not after.** Problems compound. A design system violation in one component becomes a pattern across ten.

**Run `/imprint` every time you build a UI component.** A registry with one entry is almost useless. A registry with thirty entries means every new component is built with full awareness of what already exists.

**Run `/remember save` at the end of every session without exception.** A skill used sometimes is a skill that cannot be relied on.

**Run `/recover` before making more changes.** If something is broken and you have already tried to fix it twice, stop. More prompting in a polluted context makes things worse, not better.
