# Node.js and TypeScript Project Conventions

Use `jerome_typescript_project_conventions` when setting up a Node.js or TypeScript project or changing a convention the skill covers. The skill covers pnpm workspace layout, repository documentation, package source and test folders, TypeScript entry points, package websites and test runner selection, when to use Bootstrap, and descriptions beside commands in `package.json`.

[Install and adopt the skill](SKILL.md#adopt-the-skill-in-a-repository) through The Rules of the Repo so the skill applies even to changes limited to package scripts. Use [jerome-typescript-javascript-style](../jerome-typescript-javascript-style/README.md) for source-code writing conventions.

## Pilot in Monsieur Passe-Droit

The pilot used the existing `video-generation` package in an isolated checkout of Monsieur Passe-Droit. The repository’s `AGENTS.md` already pointed to The Rules of the Repo. The pilot installed the skill locally, added the example rule to the rules list, and added descriptions to the two existing scripts while preserving their commands. [Pilot checkout’s original package manifest](https://github.com/jeromeetienne/cartoon-passe-droit/blob/88a8318c924d4ce07e2d95c0034c56ecb3b4e7ef/packages/video_renderer/package.json)

A fresh Codex session was asked to add `--pretty false` to `typecheck` so errors would be plain text in automated logs. The request mentioned only the command change. Codex found the rule through `AGENTS.md` and updated `?typecheck` in the same manifest change.

`pnpm dlx npm-scripts-info` printed both descriptions:

```text
test:
  Run the video renderer tests.
typecheck:
  Check the video renderer TypeScript types and report errors as plain text without writing output files.
```

`pnpm run '?typecheck'` ran the description’s `echo` command and printed the updated line. Separately, `pnpm run typecheck` ran `tsc --noEmit --pretty false` and exited successfully after the locked dependencies were installed.
