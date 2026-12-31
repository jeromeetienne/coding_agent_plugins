# Directory Context: `/packages/symbiospec-view/src/site`

## Purpose

Reads a supported Symbiospec folder and renders its Markdown documents as HTML pages.

## Key Exports & Entry Points

- `Documents.read` returns the documents and their corresponding page paths.
- `Pages.render` renders a document, including navigation and links to other documents.
- `Assets.read` provides the local Bootstrap 6 assets and color theme control for both commands.

## Rules

- Page links and styles use relative addresses so builds can be hosted under a subfolder.
- Source Markdown is rendered with embedded HTML disabled.

## Background

- [Symbiospec format registry](../../../../skills/symbio_spec/references/format.md)
