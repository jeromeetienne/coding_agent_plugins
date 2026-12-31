import Fs from 'node:fs/promises';
import Path from 'node:path';
import { Documents } from '../site/documents.ts';
import { Pages } from '../site/pages.ts';
import { Assets } from '../site/assets.ts';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Build — writes a self-contained static site
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** Builds the Symbiospec into a separate directory for static hosting. */
export class Build {
	static async run(input: string, destination: string): Promise<string> {
		const source = await Documents.sourcePath(input);
		const site = await Documents.read(source);
		const assets = await Assets.read();
		const output = await Build._resolveOutput(Path.resolve(destination));

		if (Build._contains(source, output) || Build._contains(output, source)) {
			throw new Error('Choose an output folder separate from the Symbiospec folder.');
		}
		if ((await Fs.readdir(output).catch((error: unknown) => {
			if (Build._isMissing(error)) {
				return [];
			}
			throw error;
		})).length > 0) {
			throw new Error(`The output folder "${output}" contains files. Choose a new or empty output folder.`);
		}

		const parent = Path.dirname(output);
		await Fs.mkdir(parent, {
			recursive: true,
		});
		const staging = await Fs.mkdtemp(Path.join(parent, '.symbiospec-view-'));

		try {
			for (const [filename, asset] of assets) {
				await Fs.writeFile(Path.join(staging, filename), asset.content);
			}

			for (const document of site.documents.values()) {
				const path = Path.join(staging, document.page);
				await Fs.mkdir(Path.dirname(path), {
					recursive: true,
				});
				await Fs.writeFile(path, Pages.render(site, document));
			}

			for (const [imagePath, image] of site.images) {
				const path = Path.join(staging, imagePath);
				await Fs.mkdir(Path.dirname(path), {
					recursive: true,
				});
				await Fs.copyFile(image.path, path);
			}

			// Remove only an empty destination. An existing site or unrelated files stay intact.
			await Fs.rmdir(output).catch((error: unknown) => {
				if (Build._isMissing(error) === false) {
					throw error;
				}
			});
			await Fs.rename(staging, output);
			return output;
		} finally {
			await Fs.rm(staging, {
				recursive: true,
				force: true,
			});
		}
	}

	private static async _resolveOutput(path: string): Promise<string> {
		try {
			return await Fs.realpath(path);
		} catch (error) {
			if (Build._isMissing(error) === false) {
				throw error;
			}
			const parent = await Build._resolveOutput(Path.dirname(path));
			return Path.join(parent, Path.basename(path));
		}
	}

	private static _contains(folder: string, path: string): boolean {
		const relative = Path.relative(folder, path);
		return relative === '' || (relative !== '..' && relative.startsWith(`..${Path.sep}`) === false
			&& Path.isAbsolute(relative) === false);
	}

	private static _isMissing(error: unknown): boolean {
		return error instanceof Error && 'code' in error && error.code === 'ENOENT';
	}
}
