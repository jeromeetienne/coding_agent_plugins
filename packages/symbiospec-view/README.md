# Symbiospec View

Build a browsable HTML site from a Symbiospec, or preview a Symbiospec in your browser while editing the source documents.

## Run from anywhere

Use the [public GitHub launch commands](../../README.md#run-symbiospec-view) to start the live preview or build a static site.

Both commands expect the folder containing `format-version.md` and `index.md`. Symbiospec View supports [format 3.2.0](../../skills/symbio_spec/references/format-v3.2.0.md) and [format 4.0.0](../../skills/symbio_spec/references/format-v4.0.0.md) and reads source files without editing them. In-folder Markdown links open the corresponding HTML pages, and local AVIF, GIF, JPEG, PNG, and WebP images are included in the site.

## Develop locally

To edit Symbiospec View itself, use pnpm in a checkout of this repository. Set the checkout and Symbiospec paths explicitly so the commands work from any directory.

```sh
checkout="$HOME/coding_agent_plugins"
source='/absolute/path/to/your/docs/symbio_spec'

git clone https://github.com/jeromeetienne/coding_agent_plugins.git "$checkout"
pnpm --dir "$checkout" install --frozen-lockfile
pnpm --dir "$checkout" --filter symbiospec-view run typecheck
pnpm --dir "$checkout" --filter symbiospec-view run dev serve "$source" --port 49152
```

If you already have a checkout, use its absolute path for `checkout` and skip the clone command.

Editing a Symbiospec document refreshes the browser. Editing Symbiospec View code or browser assets under `src/` restarts the server. Choose a free port with `--port` so the same browser tab reconnects when the server restarts.

Use the color theme button on the right of the navigation bar to choose System, Dark, or Light. The browser remembers your choice between page visits. The static site and local preview serve Bootstrap 6 and Bootstrap Icons locally.
