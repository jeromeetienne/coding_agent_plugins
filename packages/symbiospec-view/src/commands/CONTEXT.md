# Directory Context: `/packages/symbiospec-view/src/commands`

## Purpose

Writes a static site or serves a live preview from the same Symbiospec document collection.

## Key Exports & Entry Points

- `Build.run` writes the generated site.
- `Serve.run` starts the local preview.

## Rules

- Commands read the source folder and write generated files only to the destination selected for the build.
- Live preview uses a stable local port so the browser can reconnect after a development restart.

## Background

- https://github.com/jeromeetienne/coding_agent_plugins/issues/171
