# Repo Folders Constraints

These rules record the approved responsibilities of the folders below. Changes to these rules require human approval. Folders without a rule, and values marked "not decided yet", need a decision before a change that depends on them.

## Packages

| Folder | Does | Never does | May import | Language and technologies | Workflow |
| --- | --- | --- | --- | --- | --- |
| `packages/symbiospec-view/` | Builds and previews Symbiospec pages. | Writes changes to the input Symbiospec. | No other package in this repository. | TypeScript, Node.js, Commander.js, and Bootstrap 6. | Follow the Issue Fix Workflow. |

## Other folders

| Folder | Does | Never does | Language and technologies | Workflow |
| --- | --- | --- | --- | --- |
| `/` | Holds repository guidance, licensing, the changelog, and pnpm workspace configuration. | Holds reusable skills outside `skills/`. | Root documents use Markdown. Executable packages use pnpm workspaces. | Follow the repository rules. |
| `packages/` | Holds executable packages. | Holds reusable skill instructions. | Use the technology rules for each package. | Follow the Issue Fix Workflow. |
| `skills/` | Holds reusable skill instructions, templates, and references as Markdown files only. | Contains scripts, executable programs, or other non-Markdown files, including Python, TypeScript, JavaScript, and shell scripts; holds repository-specific configuration. | Markdown (`.md`) files only, including all subfolders. | Make reusable skill changes here; link to executable tools from the Markdown instructions. |
| `docs/` | Holds documentation for people and links to skill instructions. | Copies skill instructions. | Markdown. | Follow `docs_folder_system`. |
| `docs/using_skills/` | Explains skill installation, configuration, and combinations. | Copies authoritative skill instructions. | Markdown. | Follow `docs_folder_system`; keep navigation short. |
| `docs/contributing/` | Explains collection maintenance and publication. | Copies authoritative skill instructions. | Markdown. | Follow `docs_folder_system`; keep navigation short. |
| `docs/tools/` | Links to independently maintained executable tools. | Copies authoritative skill instructions. | Markdown. | Follow `docs_folder_system`; keep navigation short. |
| `.agents/skills/` | Holds installed copies of skills. | Serves as the authoritative source for reusable skill changes. | Installed skill files. | Install copies here; make reusable skill changes in `skills/`. |
| `.claude/skills/` | Links to installed skills in `.agents/skills/`. | Holds independent authoritative copies of reusable skills. | Symbolic links. | Keep links pointing to the installed skills. |
| `.agents/rules_of_the_repo/` | Holds the rules list and repository-specific configuration. | Holds reusable skill instructions. | Markdown. | Follow `rules_of_the_repo`; changes to folder constraints require human approval. |
| `.agents/worktrees/` | Holds temporary worktrees for issue fixes. | Serves as permanent storage for completed issue worktrees. | Git worktrees. | Follow `issue_fix_workflow` or `issue_batch_workflow`; remove temporary worktrees when the workflow finishes. |
