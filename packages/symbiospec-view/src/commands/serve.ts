import Crypto from 'node:crypto';
import Events from 'node:events';
import Fs from 'node:fs';
import FsPromises from 'node:fs/promises';
import Http from 'node:http';
import { Documents } from '../site/documents.ts';
import { Pages } from '../site/pages.ts';
import { Assets, type Asset } from '../site/assets.ts';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Serve — previews the Symbiospec and signals changes to browsers
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const HOST = '127.0.0.1';
const CHANGE_ROUTE = '/__symbiospec_changes';

/** Runs the live preview on a local address. */
export class Serve {
	/** Stable local port so the browser can reconnect when the preview restarts. */
	static readonly DEFAULT_PORT = 4173;

	static async run(input: string, port = Serve.DEFAULT_PORT): Promise<string> {
		const root = await Documents.sourcePath(input);
		await Documents.read(root);
		const assets = await Assets.read();

		let revision = Crypto.randomUUID();
		const clients = new Set<Http.ServerResponse>();
		let change: NodeJS.Timeout | undefined;
		const watcher = Fs.watch(root, {
			recursive: true,
		}, () => {
			clearTimeout(change);
			change = setTimeout(() => {
				revision = Crypto.randomUUID();
				for (const client of clients) {
					client.write(`data: ${revision}\n\n`);
				}
			}, 120);
		});

		const server = Http.createServer((request, response) => {
			const address = server.address();
			if (address === null || typeof address === 'string'
				|| request.headers.host !== `${HOST}:${address.port}`) {
				Serve._send(response, 403, 'text/plain; charset=utf-8', 'Open the local address printed by Symbiospec View.');
				return;
			}
			const requestRevision = revision;
			void Serve._handle(root, request, response, requestRevision, clients, assets).catch((error: unknown) => {
				const message = error instanceof Error ? error.message : String(error);
				Serve._send(response, 503, 'text/html; charset=utf-8', Pages.renderError(message, requestRevision));
			});
		});
		server.on('close', () => {
			clearTimeout(change);
			watcher.close();
		});
		watcher.on('error', (error) => {
			console.error(`Symbiospec View: Could not watch "${root}": ${error.message}`);
			process.exitCode = 1;
			server.close();
			server.closeAllConnections();
		});

		try {
			server.listen(port, HOST);
			await Events.once(server, 'listening');
		} catch (error) {
			watcher.close();
			if (error instanceof Error && 'code' in error && error.code === 'EADDRINUSE') {
				throw new Error(`Port ${port} is already in use. Choose another port with --port.`);
			}
			throw error;
		}
		const address = server.address();
		if (address === null || typeof address === 'string') {
			server.close();
			throw new Error('Could not get the preview address.');
		}
		return `http://${HOST}:${address.port}/`;
	}

	private static async _handle(
		root: string,
		request: Http.IncomingMessage,
		response: Http.ServerResponse,
		revision: string,
		clients: Set<Http.ServerResponse>,
		assets: Map<string, Asset>,
	): Promise<void> {
		if (request.method !== 'GET') {
			Serve._send(response, 405, 'text/plain; charset=utf-8', 'Use GET to open the preview.');
			return;
		}
		const address = new URL(request.url ?? '/', `http://${HOST}`);
		if (address.pathname === CHANGE_ROUTE) {
			response.writeHead(200, {
				'Content-Type': 'text/event-stream',
				'Cache-Control': 'no-store',
			});
			clients.add(response);
			response.on('close', () => clients.delete(response));
			response.write(`retry: 500\ndata: ${revision}\n\n`);
			return;
		}

		const path = decodeURIComponent(address.pathname).slice(1);
		const asset = assets.get(path);
		if (asset !== undefined) {
			Serve._send(response, 200, asset.contentType, asset.content);
			return;
		}

		const site = await Documents.read(root);
		const document = site.documents.get(path === '' ? 'index.html' : path);
		if (document !== undefined) {
			Serve._send(response, 200, 'text/html; charset=utf-8', Pages.render(site, document, revision));
			return;
		}
		const image = site.images.get(path);
		if (image !== undefined) {
			Serve._send(response, 200, image.contentType, await FsPromises.readFile(image.path));
			return;
		}

		Serve._send(response, 404, 'text/html; charset=utf-8',
			Pages.renderError('This document has moved or been deleted.', revision));
	}

	private static _send(
		response: Http.ServerResponse,
		status: number,
		contentType: string,
		content: string | Buffer,
	): void {
		response.writeHead(status, {
			'Content-Type': contentType,
			'Cache-Control': 'no-store',
			'X-Content-Type-Options': 'nosniff',
		});
		response.end(content);
	}
}
