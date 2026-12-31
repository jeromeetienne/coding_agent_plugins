import Fs from 'node:fs/promises';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Assets — loads Bootstrap and theme controls for both commands
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** Public filenames shared by the generated pages and both commands. */
export const BOOTSTRAP_STYLESHEET = 'bootstrap.min.css';
export const BOOTSTRAP_SCRIPT = 'bootstrap.bundle.min.js';
export const THEME_SCRIPT = 'symbiospec-view-theme.js';
export const ICON_SPRITE = 'theme-icons.svg';

const ICON_NAMES = ['circle-half', 'moon-stars', 'sun', 'check2'];

/** A generated site asset and its Internet media type. */
export type Asset = {
	/** Text written to disk or sent to the browser. */
	content: string;
	/** Internet media type used by the preview server. */
	contentType: string;
};

/** Loads a consistent set of assets for static and live pages. */
export class Assets {
	static async read(): Promise<Map<string, Asset>> {
		const stylesheet = new URL(import.meta.resolve(`bootstrap/dist/css/${BOOTSTRAP_STYLESHEET}`));
		const script = new URL(import.meta.resolve(`bootstrap/dist/js/${BOOTSTRAP_SCRIPT}`));
		const [bootstrapCss, bootstrapJs, license, themeJs, icons] = await Promise.all([
			Fs.readFile(stylesheet, 'utf8'),
			Fs.readFile(script, 'utf8'),
			Fs.readFile(new URL('../../LICENSE', stylesheet), 'utf8'),
			Fs.readFile(new URL('./theme.js', import.meta.url), 'utf8'),
			Assets._readIcons(),
		]);
		const licenseHeader = `/*!\n${license.trimEnd()}\n*/\n`;

		return new Map([
			[BOOTSTRAP_STYLESHEET, {
				content: licenseHeader + bootstrapCss.replace(/\s*\/\*# sourceMappingURL=[^*]+\*\/\s*$/, ''),
				contentType: 'text/css; charset=utf-8',
			}],
			[BOOTSTRAP_SCRIPT, {
				content: licenseHeader + bootstrapJs.replace(/\s*\/\/# sourceMappingURL=[^\n]+\s*$/, ''),
				contentType: 'text/javascript; charset=utf-8',
			}],
			[THEME_SCRIPT, {
				content: themeJs,
				contentType: 'text/javascript; charset=utf-8',
			}],
			[ICON_SPRITE, {
				content: icons,
				contentType: 'image/svg+xml',
			}],
		]);
	}

	private static async _readIcons(): Promise<string> {
		const packageFile = new URL(import.meta.resolve('bootstrap-icons/package.json'));
		const license = await Fs.readFile(new URL('./LICENSE', packageFile), 'utf8');
		const symbols = await Promise.all(ICON_NAMES.map(async (name) => {
			const icon = await Fs.readFile(new URL(`./icons/${name}.svg`, packageFile), 'utf8');
			return icon.replace(/^<svg[^>]*>/, `<symbol id="${name}" viewBox="0 0 16 16" fill="currentColor">`)
				.replace(/<\/svg>\s*$/, '</symbol>');
		}));
		return `<svg xmlns="http://www.w3.org/2000/svg">\n<!--\n${license.trimEnd()}\n-->\n${symbols.join('\n')}\n</svg>`;
	}
}
