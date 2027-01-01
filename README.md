# Coding agent skills

**Build software through human–AI symbiosis.**

Humans bring purpose, judgment, and the decisions that make a product worth building. AI brings the ability to explore ideas, write code, and check the results. Building together needs a shared understanding of what the software should do—and why.

[Symbiospec](docs/about_symbio_spec/what_is_symbio_spec.md) gives humans and AI that shared understanding: a living product specification that humans can read, discuss, and approve, and coding agents can use to guide implementation and verification. As the software evolves, Symbiospec preserves the decisions behind the product and helps reveal differences between approved intent and working software.

The skills in this collection turn that collaboration into everyday practice: agree on the product, make repository rules explicit, build changes, review the results, and keep documentation aligned. Humans guide the direction; coding agents carry the work forward with a common reference.

Start with [About Symbiospec](docs/about_symbio_spec/README.md), or explore the reusable skills below. A skill is a folder containing a SKILL.md instruction file and a README explaining adoption and use.

Read the **[documentation website](https://jeromeetienne.github.io/coding_agent_plugin/)** or the [documentation overview](docs/README.md). The collection contains 17 skills: fifteen current skills, one draft skill, and one obsolete skill retained for existing projects. Installation currently selects individual skills; there is no plugin manifest.

## Run Symbiospec View

Symbiospec View opens a live browser preview or builds a static HTML site. You can run both commands from any directory with Node.js 22 or later and `npx`. The command fetches Symbiospec View directly from GitHub.

**Start a live preview**

```sh
npx --yes --allow-git=all --package=github:jeromeetienne/coding_agent_plugins#main -- \
  symbiospec-view serve "/path/to/symbiospec"
```

From a project checkout with the standard Symbiospec folder:

```sh
npx --yes --allow-git=all --package=github:jeromeetienne/coding_agent_plugins#main -- \
  symbiospec-view serve ./docs/symbio_spec
```

Symbiospec View picks a free local port. Open the address printed in the terminal. The preview refreshes as you save changes. Press Ctrl+C to stop the preview.

**Build a static site**

```sh
npx --yes --allow-git=all --package=github:jeromeetienne/coding_agent_plugins#main -- \
  symbiospec-view build "/path/to/symbiospec" --output "/path/to/site"
```

Use the absolute path to your Symbiospec folder. For a build, choose a new or empty output folder. See the [Symbiospec View README](packages/symbiospec-view/README.md) for supported formats and development commands.

## Choose skills

Start with [How the skills work together](docs/using_skills/skills_together.md) for required dependencies, optional combinations, and complete examples. Each link below opens the skill’s introduction for people; exact coding-agent instructions are linked from that introduction.

| Skill | Purpose |
| --- | --- |
| [issue_creation](skills/issue_creation/README.md) | Record a request or problem on GitHub or GitLab. |
| [pull_request_creation](skills/pull_request_creation/README.md) | Explain the complete change and actual validation in a useful pull request, following the receiving repository's review and publication workflow. |
| [Pull Request Visual Diff](skills/pull_request_visual_diff/README.md) | Compare a pull request with before-and-after screenshots and publish the reviewed comparison with approval. |
| [issue_fix_workflow](skills/issue_fix_workflow/README.md) | Fix one issue in a temporary worktree with human review before completion. |
| [issue_batch_workflow](skills/issue_batch_workflow/README.md) | Implement related issues in dependency order with helper agents after the initial decisions. |
| [git_cleanup_review](skills/git_cleanup_review/README.md) | Review redundant branches and worktrees and recommend a removal order; advice only. |
| [rules_of_the_repo](skills/rules_of_the_repo/README.md) | Select the repository rule skills that apply to a change and supply their configuration. |
| [repo_folders_constraints](skills/repo_folders_constraints/README.md) | Apply human-owned folder and package responsibilities, boundaries, and change rules. |
| [context_md_system](skills/context_md_system/README.md) | Maintain short folder notes describing purpose, exports, and rules. |
| [docs_folder_system](skills/docs_folder_system/README.md) | Keep documentation metadata and folder navigation consistent. |
| [symbio_spec](skills/symbio_spec/README.md) | Maintain a shared product specification with approved human intent. |
| [symbio_spec_to_ux](skills/symbio_spec_to_ux/README.md) | **Draft, untested:** propose screens and navigation from approved Symbiospec. |
| [symbio_spec_to_docs](skills/symbio_spec_to_docs/README.md) | Generate audience-specific documentation from approved Symbiospec and implementation evidence. |
| [keep-a-changelog-workflow](skills/keep-a-changelog-workflow/README.md) | Write and maintain release notes from pull request evidence and version tags. |
| [jerome-typescript-javascript-style](skills/jerome-typescript-javascript-style/README.md) | Apply Jérôme Étienne’s personal TypeScript and JavaScript preferences. |
| [Node.js and TypeScript Project Conventions](skills/jerome_typescript_project_conventions/README.md) | Organize Node.js and TypeScript projects with pnpm workspaces and keep package script descriptions beside their commands. |
| [jerome-rust-style](skills/jerome-rust-style/README.md) | Apply the approved rules of Jérôme Étienne’s Rust coding style; undecided adaptations remain open. |
| [docs_folder_agents_rules_system](skills/docs_folder_agents_rules_system/README.md) | **Obsolete:** retained for existing projects; Symbiospec supersedes this skill. |

The coding styles are personal preferences, not general language standards. The Rust coding style includes only clearly transferable rules and explicitly approved adaptations. The obsolete Docs folder agents rules system is not recommended for new adoption.

## Install the skills

From the project that should receive the skills, choose the skills and coding agents to install for:

```bash
npx skills add jeromeetienne/coding_agent_plugin
```

Or install one skill:

```bash
npx skills add jeromeetienne/coding_agent_plugin --skill issue_fix_workflow
```

Faster Rust Work Trees, including the `faster_rust_worktrees` skill and its shared tool, is maintained in the [dedicated repository](https://github.com/jeromeetienne/faster-rust-worktrees). Follow that repository for installation and configuration.

## Configure the installed skills

Installing skills adds their instructions. Before using the skills, copy this prompt into your coding agent in the receiving repository:

```text
Configure all skills newly installed in this repository.

Read each installed skill’s SKILL.md and the repository’s existing instructions.
Identify required companion skills, configuration files, and repository-specific
values.

Inspect the repository and propose suitable configuration values. Reuse existing
conventions. Ask me together about any missing choices and any values that
require my approval.

After the required approvals, create the configuration files and update
AGENTS.md so future coding agents know when and how to use each skill. Keep
repository-specific configuration outside the installed skill folders.

Verify that required companion skills are available, configuration is complete,
and file links resolve. Report which skills are ready to use and anything that
remains unfinished.
```

Read [Install and configure the skills](docs/using_skills/installing_skills.md) for prerequisites, companion skills, local copies, and installation options.

## Maintain the skills

This repository is the authoritative source. Shared skill changes belong here; installed copies in other projects are updated separately. Read [Maintain the shared skills](docs/contributing/maintaining_skills.md) for ownership, history, and documentation updates.

The [shared workflow guide](docs/using_skills/skills_together.md) explains dependencies and examples. Contributor [documentation conventions](docs/contributing/maintaining_skills.md#documentation-conventions) explain where content belongs. The [publication guide](docs/contributing/publishing.md) explains website updates and checks.

## License

[MIT](LICENSE) © 2026 Jérôme Étienne.

## Project folder rename tool

The standalone [coding_agent_project_rename](https://github.com/jeromeetienne/coding_agent_project_rename) repository owns the project folder rename tool, its installation instructions, and its recovery documentation.
