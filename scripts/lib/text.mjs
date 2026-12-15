export const BASE_URL = 'https://vonkprogramming.nl';
export const SITE_NAME = 'VonkProgramming';

// Data descriptions are indented template literals: collapse the whitespace and drop any tags
export function cleanText(text) {
	return String(text || '')
		.replace(/<[^>]*>?/gm, '')
		.replace(/\s+/g, ' ')
		.trim();
}

// Mirrors truncate() in src/components/general/SEO.jsx so crawlers and the app agree.
export function truncate(text, max = 158) {
	const clean = cleanText(text);
	if (clean.length <= max) return clean;
	return clean.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

// Safe for both HTML text/attributes and XML
export function escapeHtml(text) {
	return String(text)
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export const escapeXml = escapeHtml;

export function newestFirst(a, b) {
	return b.date.localeCompare(a.date) || (b.id ?? 0) - (a.id ?? 0);
}
