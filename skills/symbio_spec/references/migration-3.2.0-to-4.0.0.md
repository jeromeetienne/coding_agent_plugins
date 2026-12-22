# Symbiospec format conversion from 3.2.0 to 4.0.0

## 1. Forward conversion

Read the complete [3.2.0 definition](format-v3.2.0.md) and [4.0.0 definition](format-v4.0.0.md). Follow the [shared migration procedure](versioning.md#4-prepare-and-apply-migration), including proposal inspection, the verified snapshot, the interruption marker and atomic version replacement. Format 3.2.0 allowed projects to omit Project Intent. Format 4.0.0 requires its overview, index and links. Installation copies the skill files. The conversion runs when an installed Symbiospec skill first uses an older project.

Under `docs/symbio_spec/`, inspect `project_intent/`, the root overview (`README.md`) and the root index (`index.md`) before writing. Record each existing or missing file and each missing link in the migration plan. Identify links by their resolved destinations so different labels or equivalent relative paths do not cause duplicate entries. A conflicting path or a missing required root document in the source prevents conversion. Report the conflict and resolve it separately before applying this step.

1. Create `project_intent/README.md` and `project_intent/index.md` where either is missing. In a new overview, explain what belongs in Project Intent. In a new index, link to previously confirmed Project Intent if available. Otherwise, state “No Project Intent has been recorded yet.” Follow the project's document header conventions. Preserve existing Project Intent and custom material without adopting unconfirmed wording.
2. Add a relative link from the root overview to `project_intent/README.md` and from the root index to `project_intent/index.md` when each link is missing. Insert the links into the existing navigation and retain existing entries. If both Project Intent files and links are present, this step needs only the version record change.
3. Verify that both files exist and both root links resolve without new duplicates. Compare pre-existing files with the snapshot. Apart from the version record, changes to existing files are limited to the required link insertions and any required update date in the affected headers. Verify that no definitions, approvals, or records were created or changed. There are no obsolete paths. After verification, change the version field to `4.0.0`, verify the saved version and final folder again, and remove the interruption marker under the shared procedure.

## 2. Reverse conversion and recovery

Format 3.2.0 can represent Project Intent and its links. On a separate verification copy or for an explicitly requested reversal, change only the version field to `3.2.0` and retain the Project Intent files, content and navigation. Verify that every original file is still present, any migration additions are accounted for, and all bytes except the version field match the state immediately before reversal.

To reproduce the exact pre-migration inventory and bytes, verify and restore the original snapshot on a separate copy. For recovery in the original project, follow the [shared recovery procedure](versioning.md#5-interrupted-migration-and-recovery) to preserve later work.

## 3. Verification cases

- Migrate a 3.2.0 folder with no Project Intent. Check the empty index, both links, saved version and preservation of decisions, approvals, coverage and unresolved proposals.
- Migrate a partially populated folder with an existing overview, confirmed material and a root link under a different label. Check that the missing index lists the confirmed material, only the missing link is added, and the original files remain intact.
- Migrate a fully populated folder. Check that only the version field changes. Invoke the version check again and verify that the migration does not run twice.
- On a separate copy, reverse the migrated version and verify that the Project Intent files and links survive. Verify separately that the snapshot still matches the source.
- Check that an interruption marker blocks normal work even after the target version has been saved.
