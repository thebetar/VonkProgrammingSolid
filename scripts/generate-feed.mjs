// Writes the blog's RSS feed to dist/feed.xml (served as https://vonkprogramming.nl/feed.xml).
// Part of `npm run build`, after `vite build`, so it is not available in `npm run dev`.
//
// Usage: node scripts/generate-feed.mjs [distDir]
import fs from 'node:fs';
import path from 'node:path';

import { ROOT, PUBLIC, importSrc } from './lib/load-src.mjs';
import { buildFeed } from './lib/feed.mjs';

const DIST_PATH = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));

const { blogs } = await importSrc('data/blogs.jsx');
const { shareImage } = await importSrc('utils/share-image.js');

fs.mkdirSync(DIST_PATH, { recursive: true });
fs.writeFileSync(path.join(DIST_PATH, 'feed.xml'), buildFeed(blogs, { publicDir: PUBLIC, shareImage }));

console.log(`Generated feed.xml with ${blogs.length} posts in ${path.relative(process.cwd(), DIST_PATH) || DIST_PATH}`);
