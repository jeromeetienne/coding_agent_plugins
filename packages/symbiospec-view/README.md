# Symbiospec View

Build a browsable HTML site from a Symbiospec, or preview a Symbiospec in your browser while editing the source documents.

## Run from GitHub

Use Node.js 22 or later. These examples use npm 11.21.3, which can run an executable from a package in a GitHub repository subfolder. The commands get Symbiospec View from GitHub without requiring an npm registry release.

From the project containing the Symbiospec, run the following to select the current public revision of Symbiospec View. You can also set `revision` to a specific full Git commit identifier for repeatable builds.

```sh
repository='https://github.com/jeromeetienne/coding_agent_plugins.git'
revision=$(git ls-remote "$repository" refs/heads/main | cut -f1)
package="git+${repository}#${revision}::path:packages/symbiospec-view"
```

Generate a static site in a new or empty output folder.

```sh
npx --package=npm@11.21.3 -- npx --allow-git=all --package="$package" -- \
  symbiospec-view build ./docs/symbio_spec --output ./site
```

Serve the output folder with any static file host and open `index.html`. The output can be hosted at the root of a site or in a subfolder.

Start the live preview.

```sh
npx --package=npm@11.21.3 -- npx --allow-git=all --package="$package" -- \
  symbiospec-view serve ./docs/symbio_spec
```

Open the local address printed by Symbiospec View. Saving edits, creating documents, moving documents, and deleting documents update the page and navigation in the browser. The default address is `http://127.0.0.1:4173/`. Use `--port 4174` if you need another address. Press Ctrl+C in the terminal running Symbiospec View to stop the preview.

Both commands expect the folder containing `format-version.md` and `index.md`. Symbiospec View supports [format 3.2.0](../../skills/symbio_spec/references/format-v3.2.0.md) and [format 4.0.0](../../skills/symbio_spec/references/format-v4.0.0.md) and reads source files without editing them. In-folder Markdown links open the corresponding HTML pages, and local AVIF, GIF, JPEG, PNG, and WebP images are included in the site.

## Develop locally

From the Symbiospec View package folder, install dependencies and start the development preview.

```sh
npm ci
npm run typecheck
npm run dev -- serve /path/to/symbio_spec
```

Editing a Symbiospec document refreshes the browser. Editing Symbiospec View code or browser assets under `src/` restarts the server. Keep the same browser tab open while the server restarts.

Use the color theme button on the right of the navigation bar to choose System, Dark, or Light. The browser remembers your choice between page visits. The static site and local preview serve Bootstrap 6 and Bootstrap Icons locally.
