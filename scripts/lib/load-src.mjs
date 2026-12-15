// Lets Node scripts and tests import the site's own data modules (src/data/*.jsx and
// src/utils/*.js) instead of parsing them with regular expressions.
//
// The data files are plain JavaScript with a .jsx extension and `@/` imports, which
// Node does not understand on its own. These hooks map `@/` to src/ (adding the
// extension Vite would find) and load every file under src/ as an ES module. A file
// that contains real JSX (like src/data/info.jsx) still fails to load, so keep data
// that scripts need free of JSX.
import fs from 'node:fs';
import path from 'node:path';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const SRC = path.join(ROOT, 'src');
export const PUBLIC = path.join(ROOT, 'public');

const EXTENSIONS = ['', '.jsx', '.js'];

function resolveAlias(specifier) {
	const base = path.join(SRC, specifier.slice(2));
	const file = EXTENSIONS.map(ext => base + ext).find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());

	if (!file) {
		throw new Error(`Cannot resolve ${specifier} (looked for ${base}{${EXTENSIONS.join(',')}})`);
	}
	return pathToFileURL(file).href;
}

let registered = false;

function register() {
	if (registered) return;
	registered = true;

	registerHooks({
		resolve(specifier, context, nextResolve) {
			if (specifier.startsWith('@/')) {
				return { url: resolveAlias(specifier), shortCircuit: true };
			}
			return nextResolve(specifier, context);
		},
		load(url, context, nextLoad) {
			if (url.startsWith('file:') && fileURLToPath(url).startsWith(SRC + path.sep)) {
				return { format: 'module', source: fs.readFileSync(fileURLToPath(url), 'utf8'), shortCircuit: true };
			}
			return nextLoad(url, context);
		},
	});
}

// importSrc('data/blogs.jsx') -> the module's named exports
export async function importSrc(relativePath) {
	register();
	return import(pathToFileURL(path.join(SRC, relativePath)).href);
}
