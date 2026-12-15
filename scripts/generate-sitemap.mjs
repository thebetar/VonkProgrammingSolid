// Writes public/sitemap.xml from the routes in scripts/lib/sitemap.mjs and the posts in
// src/data/blogs.jsx. CI runs it before the build; commit the result when you add a post.
//
// Usage: node scripts/generate-sitemap.mjs
import fs from 'node:fs';
import path from 'node:path';

import { PUBLIC, importSrc } from './lib/load-src.mjs';
import { buildSitemap } from './lib/sitemap.mjs';

const { blogs } = await importSrc('data/blogs.jsx');
const { now } = await importSrc('data/now.jsx');

fs.writeFileSync(path.join(PUBLIC, 'sitemap.xml'), buildSitemap(blogs, { nowUpdated: now.updated }));
