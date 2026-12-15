// The app's routes, .htaccess and the sitemap have to agree: agents.md requires every
// route in the SPA fallback list of public/.htaccess, otherwise it returns a 404 status.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import { PUBLIC, SRC } from '../scripts/lib/load-src.mjs';
import { STATIC_ROUTES } from '../scripts/lib/sitemap.mjs';

const htaccess = fs.readFileSync(path.join(PUBLIC, '.htaccess'), 'utf8');
const appRoutes = [...fs.readFileSync(path.join(SRC, 'index.jsx'), 'utf8').matchAll(/path:\s*'([^']+)'/g)]
	.map(match => match[1])
	.filter(route => /^\/[a-z-]+$/.test(route));

function rewriteList(target) {
	const rule = htaccess.match(new RegExp(`RewriteRule \\^\\(([a-z|-]+)\\)/\\?\\$ ${target.replace(/[$/.]/g, '\\$&')}`));
	assert.ok(rule, `no RewriteRule to ${target} in .htaccess`);
	return rule[1].split('|');
}

test('the app has the expected fixed routes', () => {
	assert.ok(appRoutes.length >= 8, `found only ${appRoutes.join(', ')}`);
});

test('every fixed app route is in the SPA fallback list of .htaccess', () => {
	const fallback = rewriteList('/index.html');
	appRoutes.forEach(route => assert.ok(fallback.includes(route.slice(1)), `${route} is missing from the SPA fallback`));
});

test('every pre-rendered page has a rewrite in .htaccess', () => {
	const prerendered = rewriteList('/route-pages/$1.html');
	const indexable = STATIC_ROUTES.map(route => route.loc).filter(loc => loc !== '/');
	indexable.forEach(loc => assert.ok(prerendered.includes(loc.slice(1)), `${loc} has no pre-rendered page rewrite`));
});

test('every page in the sitemap is an app route', () => {
	STATIC_ROUTES.filter(route => route.loc !== '/').forEach(route => assert.ok(appRoutes.includes(route.loc), route.loc));
});
