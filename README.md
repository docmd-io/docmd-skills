# docmd-skills

Standalone CLI for installing [docmd](https://github.com/docmd-io/docmd) AI agent skills.

Starting in `v2.0.0`, `docmd-skills` delegates directly to [`@docmd/skills`](https://www.npmjs.com/package/@docmd/skills) from the main `docmd` monorepo, so every install automatically pulls the latest skills without waiting on manual syncs.

If you already have `docmd` installed, you can also run `docmd skills install` directly.

## Included Skills

| Skill | Audience | Covers |
| ----- | -------- | ------ |
| `docmd-skills` | Site Operators & Users | CLI (`init`, `dev`, `build`, `serve`, `doctor`, `validate`, `migrate`, `deploy`, `live`, `mcp`, `skills`), `docmd.config.js`, Default UI v2 + Classic/Summer templates, palettes, layouts (`doc`, `reference`, `blog`, `raw`), containers (`code-group`, `diff`, `filetree`, `param`, `colors`, `tiles`, `blogs`, `playground`, `openapi`), plugins, workspaces, and MCP. |
| `docmd-writer` | Documentation Writers | Diataxis document types mapped to OKF metadata, clear technical prose, page structure, code-block conventions, and variable escaping. |
| `docmd-dev` | Framework Contributors | Monorepo layout (`@docmd/api`, `@docmd/runtime`, `@docmd/core`, `@docmd/ui`, `@docmd/skills`), plugin lifecycle hooks & phases, template slots, JS/Rust/Python engines, and `lite-audit` security checks. |

## Usage

```bash
# Auto-detect AI agent directories (.agents/skills, .claude/skills, .cursor/skills, .github/skills, .gemini/skills, .windsurf/skills)
npx docmd-skills install

# Install globally into user home agent directories (~/.agents/skills, ~/.claude/skills, etc.)
npx docmd-skills install --global

# Include the docmd-dev contributor skill (or install all 3)
npx docmd-skills install --dev
npx docmd-skills install --all

# Check detected agent directories and installed versions
npx docmd-skills status

# Install into a specific directory (or install a single skill)
npx docmd-skills ~/.claude/skills
npx docmd-skills user ~/.claude/skills
npx docmd-skills writer ~/.claude/skills
npx docmd-skills dev ~/.claude/skills

# Remove installed docmd skills
npx docmd-skills remove
npx docmd-skills remove ~/.claude/skills
```

## Links

- GitHub: <https://github.com/docmd-io/docmd-skills>
- Canonical source: <https://github.com/docmd-io/docmd/tree/main/packages/skills>
- npm: <https://www.npmjs.com/package/docmd-skills>
- Documentation: <https://docs.docmd.io>

## License

MIT. See [`LICENSE`](./LICENSE) for details.
