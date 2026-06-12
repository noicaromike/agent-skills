# agent-skills

A collection of five drop-in skills for AI-assisted development. Each skill is a markdown file that gives your AI agent a clear, opinionated process for a specific phase of the development workflow.

---

## Quick Install

```bash
npx @noicaromike/agent-skills@latest
```

Or install into a custom directory:

```bash
npx @noicaromike/agent-skills@latest -- --output ./my-agent-skills
```

---

## Skills

| Skill | What it does |
|---|---|
| [`/architect`](./architect/SKILLS.md) | Think through what you are about to build like a senior engineer before writing any code |
| [`/imprint`](./imprint/SKILLS.md) | Extract UI patterns after building a component and save them so every future component stays consistent |
| [`/recover`](./recover/SKILLS.md) | Diagnose what type of failure you are dealing with before deciding how to respond |
| [`/remember`](./remember/SKILLS.md) | Save session context at the end so the next session picks up exactly where you left off |
| [`/review`](./review/SKILLS.md) | Verify a completed feature matches the plan, respects the architecture, and is ready for production |

---

## How It Works

The installer copies all five skills into your `.agent` folder (or whichever directory you specify). Each skill is a `SKILLS.md` file inside its own named folder.

```
.agent/
├── architect/
│   └── SKILLS.md
├── imprint/
│   └── SKILLS.md
├── recover/
│   └── SKILLS.md
├── remember/
│   └── SKILLS.md
└── review/
    └── SKILLS.md
```

Once installed, invoke any skill with its slash command inside your AI agent session.

---

## The Workflow

```
/architect  →  plan before building
/review     →  verify after building
/imprint    →  lock in UI patterns
/remember   →  save session context
/recover    →  diagnose when things go wrong
```

Used consistently, they give every AI session a structure that produces better output and catches problems early.

---

## Compatibility

Skills are plain markdown. They work with any AI agent that reads instruction files, including:

- Claude Code (`.agent/` or `.claude/`)
- Cursor (`.cursor/rules/`)
- Windsurf (`.windsurfrules`)
- Cline (`.clinerules`)
- GitHub Copilot (`.github/copilot-instructions.md`)

---

## Install from GitHub (no npm required)

```bash
npx github:noicaromike/agent-skills
```

---

## License

MIT
