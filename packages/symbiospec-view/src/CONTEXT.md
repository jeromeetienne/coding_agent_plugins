# Directory Context: `/packages/symbiospec-view/src`

## Purpose

Implements the Symbiospec View command-line interface.

## Key Exports & Entry Points

- `cli.ts` defines the command-line arguments and reports errors.
- `index.ts` exposes the build and serve operations.
- [commands/](commands/CONTEXT.md) provides the static build and local preview.
- [site/](site/CONTEXT.md) reads and renders a Symbiospec.

## Rules

- Both commands share site navigation, Markdown rendering, and format validation.

## Background

- https://github.com/jeromeetienne/coding_agent_plugins/issues/171
