import { info } from '@/data/info';

// Extra links for the header's More menu (md and up) and the mobile menu.
// rel="external" stops the router from handling the feed as an app route.
// `compactOnly` links are only needed between md and lg, where they drop out of the page links;
// the mobile menu skips them because it lists every page already.
export const moreLinkGroups = [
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
			{ href: '/resume', label: 'Resume', ariaLabel: 'Resume', compactOnly: true },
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

export const linkTarget = link => link.target || (link.external ? '_blank' : undefined);
export const linkRel = link => link.rel || (link.external ? 'noopener noreferrer' : undefined);
