// Link previews (LinkedIn, Slack, WhatsApp, X) handle JPG more reliably than WebP or
// PNG, so every blog image has a .jpg copy next to it that is used for og:image.
// scripts/prerender-pages.mjs fails the build when that copy is missing.
export const DEFAULT_SHARE_IMAGE = '/assets/images/social-card.jpg';
// og:image:alt / twitter:image:alt of the default card; a post's own image uses the post title
export const DEFAULT_SHARE_IMAGE_ALT = 'VonkProgramming, Full-Stack Engineer at Lab Digital';

export function shareImage(image) {
	return image ? image.replace(/\.(webp|png)$/i, '.jpg') : DEFAULT_SHARE_IMAGE;
}
