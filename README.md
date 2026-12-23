# Stylarium

**Create a complete design system from one brief.**

Stylarium is a skill for AI coding agents such as Claude Code and Codex.
It gives your agent an extensive brief that says what a design system must cover, and a way to work through it step by step.
It does not hand you a ready-made look: colors, type and sizes are chosen for your product, with a reason for each.

## Install

With the [skills CLI](https://www.npmjs.com/package/skills), for most coding agents:

```sh
npx skills add abhi-sama/stylarium
```

Or for Claude Code, with no other tool:

```sh
npx stylarium
```

Run `npx stylarium --help` for project installs and other folders.

## Use

Ask your agent in plain words:

- "Create a design system for my recipe app."
- "Use stylarium to audit our design system and list what is missing."
- "Continue our design system from COVERAGE.md."

It asks about your product, users, platforms and brand, proposes a direction, then builds in small steps.

## What you get

- A style guide page you can open in any browser
- Design tokens in one master file, with other formats generated from it
- Components with their variants, states, keyboard support and usage rules
- Light and dark themes, status colors and chart colors
- A short DESIGN.md so AI tools keep following the system
- A coverage file that shows what is done and what is still missing

## What the brief covers

Foundations, color, status, data and charts, tokens, components, AI and agent interfaces, patterns and content, platforms, screen sizes, accessibility, edge cases, code quality, and upkeep.
[Read the full brief](skills/stylarium/references/brief.md).

## Good to know

- A full system is a lot of work, so expect several sessions. `COVERAGE.md` keeps your place.
- The brief links to third-party component libraries, some of them paid. They are suggestions with no affiliation, and their licenses can change, so the skill checks each one before using it.
- AI output needs review. Test accessibility with real people and assistive technology before relying on it.

## License

[MIT + NO CLAUDE License (MITNC-1.0)](LICENSE), from version 0.2.0.

It gives MIT-style permissions to everyone except Anthropic, PBC and its affiliates, who receive no rights to use this work, including for AI training.
Independent users may use Stylarium with any tool they choose, including Claude Code.
This is a source-available license, not an OSI-approved open source license.
The [LICENSE](LICENSE) file is what applies; this is only a summary.

Version 0.1.0 was released under the MIT license and stays under it.
