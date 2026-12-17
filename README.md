<div align="center">

  <h1>docmd-skills</h1>

  <p>
    <b>Standalone CLI for installing official docmd AI agent skills.</b><br/>
    Keeps Claude Code, Codex, Cursor, Copilot, Gemini CLI, and Windsurf synced with the latest <code>@docmd/skills</code> package.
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

```bash
# Auto-detect local AI agent directories and install docmd skills
npx docmd-skills install

# Install globally into your home agent directories
npx docmd-skills install --global

# Check detected directories and installed versions
npx docmd-skills status
```

If `@docmd/core` is already installed, you can run `docmd skills install` directly.

## Capabilities

* **Always up to date:** Delegates directly to `@docmd/skills` from the main `docmd` monorepo so installs always pull current instructions.
* **Three focused skill packs:** Includes `docmd-skills` (site building and configuration), `docmd-writer` (documentation writing), and `docmd-dev` (monorepo development).
* **Multi-agent auto-detection:** Discovers `.agents/skills`, `.claude/skills`, `.cursor/skills`, `.github/skills`, `.gemini/skills`, and `.windsurf/skills` automatically.

**[Read the docmd documentation →](https://docs.docmd.io)**

## Ecosystem

`docmd-skills` is the standalone CLI wrapper for `@docmd/skills`, maintained as part of the [docmd](https://github.com/docmd-io/docmd) ecosystem.

## Licence

MIT Licence. See [LICENSE](https://github.com/docmd-io/docmd-skills/blob/main/LICENSE) for details.