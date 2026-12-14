import { For } from 'solid-js';
import { Dynamic } from 'solid-js/web';

import { info } from '@/data/info';
import { GitHubSvg, LinkedInSvg, LinkSvg, MailSvg } from '@/components/Icons';

const stripUrl = url => url.replace(/^(mailto:|https?:\/\/)(www\.)?/, '').replace(/\/$/, '');

const contacts = [
	{ icon: MailSvg, href: info.socialMedia.email, label: 'Email' },
	{ icon: LinkSvg, href: info.baseUrl, label: 'Website' },
	{ icon: GitHubSvg, href: info.socialMedia.github, label: 'GitHub' },
	{ icon: LinkedInSvg, href: info.socialMedia.linkedin, label: 'LinkedIn' },
];

export default function ResumeContacts() {
	return (
		<ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-muted">
			<For each={contacts}>
				{contact => (
					<li>
						<a
							href={contact.href}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 hover:text-ink"
							aria-label={`${contact.label}: ${stripUrl(contact.href)}`}
						>
							<Dynamic component={contact.icon} width={12} height={12} />
							{stripUrl(contact.href)}
						</a>
					</li>
				)}
			</For>
		</ul>
	);
}
