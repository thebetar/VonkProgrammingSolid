import { onMount } from 'solid-js';
import { Title, Meta, Link } from '@solidjs/meta';

import { info } from '@/data/info';
import { DEFAULT_SHARE_IMAGE, DEFAULT_SHARE_IMAGE_ALT } from '@/utils/share-image';
const SITE_NAME = 'VonkProgramming';

let defaultsStripped = false;

function stripDefaultTags() {
	if (defaultsStripped || typeof document === 'undefined') return;
	defaultsStripped = true;
	document.head.querySelectorAll('[data-default]').forEach(node => node.remove());
}

function truncate(text, max = 158) {
	if (!text) return '';
	const clean = String(text)
		.replace(/<[^>]*>?/gm, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (clean.length <= max) return clean;
	return clean.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

function absoluteUrl(pathOrUrl, fallbackPath = '/') {
	const target = pathOrUrl || fallbackPath;
	if (/^https?:\/\//i.test(target)) return target;
	return info.baseUrl + (target.startsWith('/') ? target : '/' + target);
}

export default function SEO({
	title,
	description,
	path = '/',
	image = DEFAULT_SHARE_IMAGE,
	imageAlt = DEFAULT_SHARE_IMAGE_ALT,
	type = 'website',
	keywords,
	noindex = false,
	jsonLd,
	titleOverride = false,
}) {
	const fullTitle = titleOverride ? title : `${SITE_NAME} - ${title}`;
	const desc = truncate(description);
	const canonical = absoluteUrl(path);
	const imageUrl = absoluteUrl(image);
	const keywordsString = Array.isArray(keywords) ? keywords.join(', ') : keywords;

	onMount(stripDefaultTags);

	return (
		<>
			<Title>{fullTitle}</Title>
			<Meta name="description" content={desc} />
			{keywordsString && <Meta name="keywords" content={keywordsString} />}
			{noindex && <Meta name="robots" content="noindex,nofollow" />}
			<Link rel="canonical" href={canonical} />

			<Meta property="og:site_name" content={SITE_NAME} />
			<Meta property="og:type" content={type} />
			<Meta property="og:url" content={canonical} />
			<Meta property="og:title" content={fullTitle} />
			<Meta property="og:description" content={desc} />
			<Meta property="og:image" content={imageUrl} />
			<Meta property="og:image:alt" content={imageAlt} />

			<Meta name="twitter:card" content="summary_large_image" />
			<Meta name="twitter:url" content={canonical} />
			<Meta name="twitter:title" content={fullTitle} />
			<Meta name="twitter:description" content={desc} />
			<Meta name="twitter:image" content={imageUrl} />
			<Meta name="twitter:image:alt" content={imageAlt} />

			{jsonLd && (
				// eslint-disable-next-line solid/no-innerhtml -- JSON-LD is built from our own data and `<` is escaped
				<script type="application/ld+json" innerHTML={JSON.stringify(jsonLd).replace(/</g, '\\u003c')} />
			)}
		</>
	);
}
