<div align="center">

  <h1>docmd-skills</h1>

  <p>
    <b>Standalone CLI for installing and launching official docmd AI agent skills.</b><br/>
    Keeps Claude Code, Codex, Gemini CLI, OpenCode, Cursor, Antigravity, Copilot, and Windsurf synced with the latest <code>@docmd/skills</code> package.
  </p>

  <p>
    <a href="https://www.npmjs.com/package/docmd-skills"><img src="https://img.shields.io/npm/v/docmd-skills.svg?style=flat-square&color=CB3837" alt="npm version"></a>
    <a href="https://www.npmjs.com/package/docmd-skills?activeTab=versions"><img src="https://img.shields.io/npm/dm/docmd-skills.svg?style=flat-square&color=38bd24" alt="monthly downloads"></a>
    <a href="https://github.com/docmd-io/docmd-skills"><img src="https://img.shields.io/github/stars/docmd-io/docmd-skills?style=flat-square&logo=github" alt="GitHub stars"></a>
    <a href="https://github.com/docmd-io/docmd-skills/blob/main/LICENSE"><img src="https://img.shields.io/github/license/docmd-io/docmd-skills.svg?style=flat-square&color=A31F34" alt="MIT licence"></a>
  </p>

  <p><b>
    <a href="https://docs.docmd.io">Documentation</a> &nbsp;•&nbsp;
    <a href="https://www.npmjs.com/package/docmd-skills">npm</a> &nbsp;•&nbsp;
    <a href="https://github.com/docmd-io/docmd/tree/main/packages/skills">Canonical Source</a>
  </b></p>

</div>

## Quick Start

Install `docmd` skills into your agent and launch it in one command (works even before installing `@docmd/core`):

```bash
# Install skills for your agent and launch the CLI immediately
npx docmd-skills --claude
npx docmd-skills --codex
npx docmd-skills --gemini
npx docmd-skills --opencode

# Or install directly into IDE agent skill folders
npx docmd-skills --cursor
npx docmd-skills --copilot
npx docmd-skills --windsurf
npx docmd-skills --antigravity

# Auto-detect all local agent directories (no launch)
npx docmd-skills install

# Install globally or inspect status
npx docmd-skills install --global
npx docmd-skills status
```

Pass `--no-launch` (or `--install-only`) alongside any CLI agent flag to install without opening the REPL. If `@docmd/core` is already installed, the exact same flags also work via `npx @docmd/core --claude`, `npx @docmd/core --codex`, or `docmd skills --claude`.

## Capabilities

* **Always up to date:** Thin CLI wrapper that delegates directly to the latest `@docmd/skills` package from the `docmd` monorepo with zero dependency on the full monorepo.
* **One-command agent launch:** Supports `--claude`, `--codex`, `--gemini`, `--opencode`, `--copilot`, `--cursor`, `--windsurf`, and `--antigravity` with optional initial prompts (`npx docmd-skills --codex "Set up docs"`).
* **Seamless `@docmd/core` bootstrap:** Automatically detects whether `@docmd/core` is installed and guides humans (interactive prompt) or AI agents (non-interactive command output) cleanly.
* **Three focused skill packs:** Includes `docmd-skills` (site building and configuration), `docmd-writer` (documentation writing), and `docmd-dev` (monorepo and plugin development via `--dev`).

**[Read the docmd documentation →](https://docs.docmd.io)**

## Ecosystem

`docmd-skills` is the standalone CLI wrapper for `@docmd/skills`, maintained as part of the [docmd](https://github.com/docmd-io/docmd) ecosystem.

## Licence

MIT Licence. See [LICENSE](https://github.com/docmd-io/docmd-skills/blob/main/LICENSE) for details.
