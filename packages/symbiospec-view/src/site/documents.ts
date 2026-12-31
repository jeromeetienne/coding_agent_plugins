import Fs from 'node:fs/promises';
import Path from 'node:path';
import MarkdownIt from 'markdown-it';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Documents — reads a versioned Symbiospec and identifies its pages
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const SUPPORTED_FORMATS = new Set(['3.2.0', '4.0.0']);
const IMAGE_TYPES = new Map([
	['.avif', 'image/avif'],
	['.gif', 'image/gif'],
	['.jpeg', 'image/jpeg'],
	['.jpg', 'image/jpeg'],
	['.png', 'image/png'],
	['.webp', 'image/webp'],
]);

/** One document and its route in the generated site. */
export type Document = {
	/** File path relative to the source root, using forward slashes. */
	source: string;
	/** HTML path relative to the site root, using forward slashes. */
	page: string;
	/** First level-one heading, or the document's filename. */
	title: string;
	/** Original Markdown. */
	markdown: string;
};

/** A local image that can be copied or served alongside the pages. */
type Image = {
	/** Absolute path to the source image. */
	path: string;
	/** Internet media type used by the preview server. */
	contentType: string;
};

/** Documents and supporting images keyed by their site-relative paths. */
export type Site = {
	/** Pages keyed by their generated HTML path. */
	documents: Map<string, Document>;
	/** Images keyed by their source-relative path. */
	images: Map<string, Image>;
};

/** Reads files within the supplied Symbiospec folder. */
export class Documents {
	static async sourcePath(input: string): Promise<string> {
		const source = Path.resolve(input);
		try {
			const root = await Fs.realpath(source);
			if ((await Fs.stat(root)).isDirectory()) {
				return root;
			}
		} catch (error) {
			if (Documents._isMissing(error) === false) {
				throw error;
			}
		}
		throw new Error(`No Symbiospec folder at "${source}". Pass the path to your docs/symbio_spec folder.`);
	}

	static async read(root: string): Promise<Site> {
		const migration = await Fs.lstat(Path.join(root, '.format-migration.md')).catch((error: unknown) => {
			if (Documents._isMissing(error)) {
				return undefined;
			}
			throw error;
		});
		if (migration !== undefined) {
			throw new Error('A Symbiospec migration is in progress. Complete the migration before opening the folder.');
		}

		const site: Site = {
			documents: new Map(),
			images: new Map(),
		};

		await Documents._readDirectory(root, '', site);
		const version = site.documents.get('format-version.html');
		if (version === undefined) {
			throw new Error(`Missing format-version.md in "${root}". Pass a Symbiospec folder in format 3.2.0 or 4.0.0.`);
		}
		Documents._checkVersion(version.markdown);
		if (site.documents.has('index.html') === false) {
			throw new Error(`Missing index.md in "${root}". Restore the Symbiospec index and try again.`);
		}
		return site;
	}

	///////////////////////////////////////////////////////////////////////////////
	///////////////////////////////////////////////////////////////////////////////
	//	Reading Source Files
	///////////////////////////////////////////////////////////////////////////////
	///////////////////////////////////////////////////////////////////////////////

	private static async _readDirectory(root: string, folder: string, site: Site): Promise<void> {
		const entries = await Fs.readdir(Path.join(root, folder), {
			withFileTypes: true,
		});
		entries.sort((left, right) => left.name.localeCompare(right.name));

		for (const entry of entries) {
			if (entry.name.startsWith('.')) {
				continue;
			}
			const source = Path.posix.join(folder, entry.name);
			const path = Path.join(root, source);
			if (entry.isDirectory()) {
				await Documents._readDirectory(root, source, site);
			} else if (entry.isFile()) {
				await Documents._readFile(path, source, site);
			}
		}
	}

	private static async _readFile(path: string, source: string, site: Site): Promise<void> {
		const extension = Path.extname(source);
		if (extension === '.md') {
			const markdown = await Fs.readFile(path, 'utf8');
			const page = `${source.slice(0, -extension.length)}.html`;
			const title = markdown.match(/^#[ \t]+([^\n\r]+)\s*$/m)?.[1]?.trim() ?? Path.basename(source, extension);
			site.documents.set(page, {
				source,
				page,
				title,
				markdown,
			});
			return;
		}

		const contentType = IMAGE_TYPES.get(extension.toLowerCase());
		if (contentType !== undefined) {
			site.images.set(source, {
				path,
				contentType,
			});
		}
	}

	private static _checkVersion(markdown: string): void {
		const lines = markdown.split(/\r?\n/);
		const markdownIt = new MarkdownIt();
		const records = markdownIt.parse(markdown, {})
			.filter((token) => token.type === 'list_item_open' && token.level === 1 && token.map !== null)
			.map((token) => lines[token.map?.[0] ?? -1] ?? '')
			.filter((line) => line.startsWith('- Format version:'));

		const version = records[0]?.match(/^- Format version: (\S+)[ \t]*$/)?.[1];
		if (records.length !== 1 || version === undefined || SUPPORTED_FORMATS.has(version) === false) {
			throw new Error(
				'Unsupported or malformed format-version.md. Open a Symbiospec in format 3.2.0 or 4.0.0 '
				+ 'or migrate the source using the Symbiospec versioning instructions.',
			);
		}
	}

	private static _isMissing(error: unknown): boolean {
		return error instanceof Error && 'code' in error && error.code === 'ENOENT';
	}
}
