import { info } from '@/data/info';

// Links in the header's "More" menu. rel="external" stops the router from handling the feed as an app route.
// `hideFrom` items repeat header items that are hidden on smaller screens. `onlyFrom: 'md'` shows Resume only
// between md and lg, where it is dropped from the page links (on phones it is already under Pages).
export const moreLinkGroups = [
	// Phones have no room for the page links in the header, so the menu carries them there
	{
		title: 'Pages',
		hideFrom: 'md',
		links: info.routes.map(route => ({ href: route.url, label: route.title, ariaLabel: route.title, page: true })),
	},
	{
		title: 'On this site',
		links: [
			{ href: '/now', label: 'Now', ariaLabel: 'Now: what I am working on' },
			{ href: '/feed.xml', label: 'RSS feed', ariaLabel: 'RSS feed of the blog', rel: 'external' },
			{
				href: info.vonkOsUrl,
				label: 'Vonk OS',
				ariaLabel: 'Vonk OS: this site as a terminal',
				rel: 'external noopener',
				target: '_blank',
			},
			{ href: '/resume', label: 'Resume', ariaLabel: 'Resume', onlyFrom: 'md' },
			{ href: '/contact', label: 'Contact', ariaLabel: 'Contact form', hideFrom: 'md' },
		],
	},
	{
		title: 'Elsewhere',
		links: [
			{ href: info.socialMedia.github, label: 'GitHub', ariaLabel: 'GitHub profile', external: true },
			{ href: info.socialMedia.linkedin, label: 'LinkedIn', ariaLabel: 'LinkedIn profile', external: true },
			{
				href: info.socialMedia.stackoverflow,
				label: 'Stack Overflow',
				ariaLabel: 'Stack Overflow profile',
				external: true,
			},
			{ href: info.socialMedia.email, label: 'Email', ariaLabel: 'Send me an email' },
		],
	},
];
