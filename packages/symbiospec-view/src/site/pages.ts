import Path from 'node:path';
import * as GithubSlugger from 'github-slugger';
import MarkdownIt from 'markdown-it';
import MarkdownItAnchor from 'markdown-it-anchor';
import type { Document, Site } from './documents.ts';
import { BOOTSTRAP_SCRIPT, BOOTSTRAP_STYLESHEET, ICON_SPRITE, THEME_SCRIPT } from './assets.ts';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Pages — renders the shared site layout and document links
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** Renders Symbiospec pages for the static build and preview. */
export class Pages {
	static renderError(message: string, revision: string): string {
		const assetsHtmlContent = Pages._headAssets('index.html');
		const navbarHtmlContent = Pages._navbar('index.html');
		const safeMessage = new MarkdownIt().utils.escapeHtml(message);
		const previewHtmlContent = Pages._previewScript(revision);
		const pageHtmlContent = /* html */`<!doctype html>
<html lang="en" class="overflow-y-scroll">
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<title>Preview unavailable | Symbiospec View</title>
		${assetsHtmlContent}
	</head>
	<body>
		${navbarHtmlContent}
		<main class="container py-4 prose">
			<h1>Preview unavailable</h1>
			<p>${safeMessage}</p>
			<p><a href="/">Go to the Symbiospec index</a></p>
		</main>
		${previewHtmlContent}
	</body>
</html>`;
		return pageHtmlContent;
	}

	static render(site: Site, document: Document, revision?: string): string {
		const markdownIt = new MarkdownIt().use(MarkdownItAnchor, {
			slugify: GithubSlugger.slug,
		});
		markdownIt.renderer.rules.link_open = (tokens, index, options, _env, renderer) => {
			const href = tokens[index].attrGet('href');
			if (href !== null) {
				tokens[index].attrSet('href', Pages._documentHref(site, document, href));
			}

			return renderer.renderToken(tokens, index, options);
		};

		const title = markdownIt.utils.escapeHtml(document.title);
		const assetsHtmlContent = Pages._headAssets(document.page);
		const navbarHtmlContent = Pages._navbar(document.page);
		const navigationHtmlContent = Pages._navigation(site, document, markdownIt);
		const documentHtmlContent = markdownIt.render(document.markdown);
		const previewHtmlContent = revision === undefined ? '' : Pages._previewScript(revision);
		const pageHtmlContent = /* html */`<!doctype html>
<html lang="en" class="overflow-y-scroll">
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<title>${title} | Symbiospec View</title>
		${assetsHtmlContent}
	</head>
	<body>
		${navbarHtmlContent}
		<div class="container py-4">
			<div class="row flex-column-reverse md:flex-row gy-4">
				<aside class="md:col-4 xl:col-3">
					<nav class="border rounded-3 py-2 px-3 small" aria-label="Symbiospec documents">
						${navigationHtmlContent}
					</nav>
				</aside>
				<main class="prose md:col-8 xl:col-9 min-w-0">
					${documentHtmlContent}
				</main>
			</div>
		</div>
		${previewHtmlContent}
	</body>
</html>`;
		return pageHtmlContent;
	}

	private static _headAssets(page: string): string {
		const stylesheet = Pages._relativeHref(page, BOOTSTRAP_STYLESHEET);
		const bootstrapScript = Pages._relativeHref(page, BOOTSTRAP_SCRIPT);
		const themeScript = Pages._relativeHref(page, THEME_SCRIPT);
		const assetsHtmlContent = /* html */`
		<script src="${themeScript}"></script>
		<link rel="stylesheet" href="${stylesheet}">
		<script type="module" src="${bootstrapScript}"></script>`;
		return assetsHtmlContent;
	}

	private static _navbar(page: string): string {
		const home = Pages._relativeHref(page, 'index.html');
		const icons = Pages._relativeHref(page, ICON_SPRITE);
		const systemHtmlContent = Pages._themeChoice(icons, 'System', 'circle-half');
		const darkHtmlContent = Pages._themeChoice(icons, 'Dark', 'moon-stars');
		const lightHtmlContent = Pages._themeChoice(icons, 'Light', 'sun');
		const navbarHtmlContent = /* html */`
		<header class="navbar border-bottom">
			<div class="container">
				<a class="navbar-brand" href="${home}">Symbiospec View</a>
				<div id="theme-picker" class="position-relative ms-auto">
					<button class="btn-outline btn-icon theme-secondary" type="button" aria-label="Color theme"
						data-bs-toggle="menu" data-bs-placement="bottom-end" aria-expanded="false" aria-controls="theme-menu">
						<svg width="20" height="20" aria-hidden="true">
							<use data-theme-icon href="${icons}#circle-half"></use>
						</svg>
					</button>
					<div id="theme-menu" class="menu" role="group" aria-label="Color theme choices">
						${systemHtmlContent}
						${darkHtmlContent}
						${lightHtmlContent}
					</div>
				</div>
			</div>
		</header>`;
		return navbarHtmlContent;
	}

	private static _themeChoice(icons: string, label: string, icon: string): string {
		const mode = label.toLowerCase();
		const isDefault = mode === 'system';
		const visibility = isDefault ? '' : ' hidden';
		const themeChoiceHtmlContent = /* html */`
			<button class="menu-item" type="button" data-color-mode="${mode}" aria-pressed="${isDefault}">
				<svg width="18" height="18" aria-hidden="true">
					<use href="${icons}#${icon}"></use>
				</svg>
				<span>${label}</span>
				<svg class="ms-auto" width="18" height="18" aria-hidden="true" data-theme-check${visibility}>
					<use href="${icons}#check2"></use>
				</svg>
			</button>`;
		return themeChoiceHtmlContent;
	}

	private static _navigation(site: Site, document: Document, markdownIt: MarkdownIt): string {
		const groups = new Map<string, Document[]>();
		for (const entry of site.documents.values()) {
			const group = entry.page.includes('/') ? entry.page.split('/')[0] : '';
			const entries = groups.get(group) ?? [];
			entries.push(entry);
			groups.set(group, entries);
		}

		return [...groups].sort(([left], [right]) => left.localeCompare(right)).map(([group, entries]) => {
			const linksHtmlContent = entries.map((entry) => {
				const title = markdownIt.utils.escapeHtml(entry.title);
				const href = Pages._relativeHref(document.page, entry.page);
				const isCurrent = entry.page === document.page;
				const current = isCurrent ? ' aria-current="page"' : '';
				const linkClass = isCurrent ? 'nav-link text-wrap px-2 py-1 bg-2 rounded-2 fw-semibold' : 'nav-link text-wrap px-2 py-1';
				const linkHtmlContent = /* html */`
					<li>
						<a class="${linkClass}" href="${href}"${current}>${title}</a>
					</li>`;
				return linkHtmlContent;
			}).join('\n');

			if (group === '') {
				const linksSectionHtmlContent = /* html */`
					<ul class="list-unstyled mb-2">
						${linksHtmlContent}
					</ul>`;
				return linksSectionHtmlContent;
			}

			const open = document.page.startsWith(`${group}/`) ? ' open' : '';
			const index = site.documents.get(`${group}/index.html`);
			const name = markdownIt.utils.escapeHtml(index?.title ?? group.replace(/_/g, ' '));
			const groupHtmlContent = /* html */`
				<details class="py-1"${open}>
					<summary class="fw-semibold">${name}</summary>
					<ul class="list-unstyled ps-2 mb-0">
						${linksHtmlContent}
					</ul>
				</details>`;
			return groupHtmlContent;
		}).join('\n');
	}

	private static _documentHref(site: Site, document: Document, href: string): string {
		if (href === '' || /^[/?#]|^[a-z][a-z0-9+.-]*:/i.test(href)) {
			return href;
		}

		const [path] = href.split(/[?#]/, 1);
		const suffix = href.slice(path.length);
		try {
			const source = Path.posix.join(Path.posix.dirname(document.source), decodeURIComponent(path));
			const page = source.endsWith('.md') ? `${source.slice(0, -3)}.html` : Path.posix.join(source, 'index.html');
			if (site.documents.has(page)) {
				return `${Pages._relativeHref(document.page, page)}${suffix}`;
			}
		} catch (error) {
			if ((error instanceof URIError) === false) {
				throw error;
			}
		}
		return href;
	}

	private static _relativeHref(from: string, to: string): string {
		return Path.posix.relative(Path.posix.dirname(from), to).split('/').map(encodeURIComponent).join('/');
	}

	private static _previewScript(revision: string): string {
		const escapedRevision = new MarkdownIt().utils.escapeHtml(revision);
		const scriptHtmlContent = /* html */`
			<script data-revision="${escapedRevision}">
				const revision = document.currentScript.dataset.revision;
				const events = new EventSource('/__symbiospec_changes');
				events.onmessage = (event) => {
					if (event.data !== revision) {
						events.close();
						location.reload();
					}
				};
			</script>`;
		return scriptHtmlContent;
	}
}
