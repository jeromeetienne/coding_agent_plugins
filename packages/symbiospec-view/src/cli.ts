import { Command } from 'commander';
import { Build, Serve } from './index.ts';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Cli — defines arguments for building and previewing a Symbiospec
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const command = new Command()
	.name('symbiospec-view')
	.description('Build and preview a Symbiospec as HTML pages')
	.showHelpAfterError();

command.command('build')
	.description('Write a static HTML site')
	.argument('<source>', 'path to a Symbiospec folder')
	.requiredOption('-o, --output <folder>', 'path to a new or empty output folder')
	.action(async (source: string, options: { output: string }) => {
		const output = await Build.run(source, options.output);
		console.log(`Built Symbiospec to ${output}`);
	});

command.command('serve')
	.description('Preview a Symbiospec in your browser and refresh on edits')
	.argument('<source>', 'path to a Symbiospec folder')
	.option('-p, --port <number>', 'local preview port (0 selects an available port)', String(Serve.DEFAULT_PORT))
	.action(async (source: string, options: { port: string }) => {
		const port = Number(options.port);
		if (/^\d+$/.test(options.port) === false || port > 65535) {
			throw new Error('Choose a port number from 0 to 65535.');
		}
		const address = await Serve.run(source, port);
		console.log(`Symbiospec View running at ${address}`);
	});

try {
	await command.parseAsync();
} catch (error) {
	const message = error instanceof Error ? error.message : String(error);
	console.error(`Symbiospec View: ${message}`);
	process.exitCode = 1;
}
