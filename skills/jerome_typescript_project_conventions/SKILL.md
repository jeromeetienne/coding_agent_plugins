---
name: jerome_typescript_project_conventions
description: Apply Jérôme Étienne’s Node.js and TypeScript Project Conventions when setting up a Node.js or TypeScript project or changing a convention covered here. Use whenever adding, renaming, editing, or removing a script in package.json, including changes limited to that file.
---

# Node.js and TypeScript Project Conventions

Use this skill for project conventions. Follow the receiving repository’s approved folder and technology rules. Use [jerome-typescript-javascript-style](https://github.com/jeromeetienne/coding_agent_plugins/blob/main/skills/jerome-typescript-javascript-style/SKILL.md) for source-code writing conventions in repositories that adopt that skill.

## Organize the repository

- Organize the project code in one monorepo using pnpm workspaces. Define the workspace packages in `pnpm-workspace.yaml` at the repository root.
- Put project documentation in `docs/` at the repository root.
- Every package must have a `README.md` at its root, alongside `package.json`. The `README.md` explains what the package does and how to use it.
- Put each package’s source files in `src/` and its tests in `tests/`, both relative to the package root.
- Use `.ts` for every TypeScript file, including tests, project scripts, and files that use ECMAScript modules.
- Use the Node.js built-in test runner (`node:test`) or Vitest, depending on the project. Follow the project’s existing choice when it has one.

### TypeScript entry points

- If the package exports a library, use `src/index.ts` for its public exports. Put only export statements in this file.
- If the package provides a command-line interface, use `src/cli.ts` as its entry point. Keep the command implementation in subfolders.
- `index.ts` and `cli.ts` are the only TypeScript files allowed directly in `src/`. Put every other TypeScript file under `src/` in a subfolder named for what the files in it do.

## Organize a website within a package

- Put all static website files in `web/`, relative to the package root.
- When choosing a test runner for a package with a website, ask the user whether to use the Node.js built-in test runner (`node:test`) or Vitest. If the user has already chosen a runner for the package, follow that choice.
- Use Bootstrap when the project needs a CSS framework.

## Document package scripts

Every executable script in an adopting `package.json` **must** have exactly one `?<script-name>` description. The description **must** appear immediately above its script in the `scripts` section, with no intervening entry. Give the description an `echo` command with a short, quoted description, following the [npm-scripts-info convention](https://github.com/srph/npm-scripts-info#usings-scripts-prefixed-with-). Quote the description for both JSON and the shell so the command prints literal text.

Every adopting manifest with scripts must provide `scripts-help` and its adjacent `?scripts-help` description. Add both when adopting the convention or adding the package’s first script. Keep an existing `scripts-help` command if it lists the package’s script descriptions. Otherwise, make `scripts-help` run `npx npm-scripts-info`.

```json
{
  "scripts": {
    "?build": "echo \"Compile TypeScript into dist/.\"",
    "build": "tsc -p tsconfig.build.json",
    "?scripts-help": "echo \"List this package’s scripts and their descriptions.\"",
    "scripts-help": "npx npm-scripts-info"
  }
}
```

Describe the result so someone can decide whether to run the command. Mention a prerequisite, side effect, or affected area when it changes that decision.

- Add the description when adding a script.
- Rename the description key when renaming the script.
- Update the description when an edit changes the command’s result, prerequisites, side effects, or affected area.
- Remove the description with the script.

Check that every executable entry is immediately preceded by its matching description, including `scripts-help`, and that every description is immediately followed by its matching executable entry.

During adoption, preserve existing executable commands. If the manifest has a top-level `scripts-info` field, migrate its descriptions into the corresponding companion entries and remove the field so `npm-scripts-info` reads the companion entries. Apply the practice to manifests owned by the adopting repository, including its workspace packages when applicable. Upstream submodules make their own adoption decisions.

## Read the descriptions

From the directory containing the package’s `package.json`, list descriptions with:

```bash
pnpm run scripts-help
```

To print only the description for `build`, quote the name so the shell treats the question mark literally:

```bash
pnpm run '?build'
```

To run the listing tool directly, use:

```bash
npx npm-scripts-info
```

## Adopt the skill in a repository

From the receiving repository, install the skill:

```bash
npx skills add jeromeetienne/coding_agent_plugins --skill jerome_typescript_project_conventions
```

Installing the skill copies its instructions. When adopting the package script convention, update each repository-owned `package.json` that has scripts. Add the companion descriptions and the required `scripts-help` pair, then run `pnpm run scripts-help` from each affected package to verify that the descriptions are listed.

If needed, set up [The Rules of the Repo](https://github.com/jeromeetienne/coding_agent_plugins/blob/main/skills/rules_of_the_repo/SKILL.md). Follow the rules list linked from the receiving repository’s `AGENTS.md`. Add the row below, adjusting the skill link relative to the rules list. The example uses `.agents/rules_of_the_repo/rules_list.md` and an installation in `.agents/skills/`. This skill needs no configuration file.

```markdown
| Skill | When it applies | Rule type | Configuration |
| --- | --- | --- | --- |
| [jerome_typescript_project_conventions](../skills/jerome_typescript_project_conventions/SKILL.md) | Set up a Node.js or TypeScript project, change a convention covered by the skill, or add, rename, edit, or remove a script in package.json, including manifest-only changes. | Static rule | none |
```

Exercise the rule with an ordinary script change. Ask a coding agent to make the change through the repository’s normal instructions and verify that the same change updates the description. Teamwright’s [package script documentation rollout](https://github.com/jeromeetienne/teamwright/issues/831) is an adoption example covering the root project, workspace packages, and team workflow projects.
