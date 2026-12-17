import { info } from '@/data/info';
import { primaryButton, secondaryButton } from '@/components/general/buttons';
import { DocumentSvg, LinkedInSvg, MailSvg, ShareSvg, TerminalSvg } from '@/components/Icons';

const textLink = 'inline-flex items-center gap-2 px-1.5 py-2 text-sm text-muted hover:text-ink transition-colors';

export default function HeroActions() {
	return (
		<div class="mt-10 flex flex-wrap items-center gap-3">
			<a href="/contact" class={primaryButton} aria-label="Get in touch">
				<MailSvg width={16} height={16} />
				Get in touch
			</a>
			<a href="/resume" class={secondaryButton} aria-label="View resume">
				<DocumentSvg width={16} height={16} />
				View Resume
			</a>
			<a
				href={info.socialMedia.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				class={textLink}
				aria-label="Connect on LinkedIn"
			>
				<LinkedInSvg width={16} height={16} />
				Connect on LinkedIn
			</a>
			<a
				href={`https://www.linkedin.com/sharing/share-offsite/?url=${info.baseUrl}`}
				target="_blank"
				rel="noopener noreferrer"
				class={textLink}
				aria-label="Share on LinkedIn"
			>
				<ShareSvg width={16} height={16} />
				Share on LinkedIn
			</a>
			<a
				href={info.vonkOsUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="group inline-flex items-center gap-2 px-3 py-2 rounded-md border border-dashed border-line font-mono text-sm text-muted hover:text-accent-text hover:border-accent transition-colors"
				aria-label="Open Vonk OS, this portfolio as a terminal"
			>
				<TerminalSvg width={16} height={16} />
				<span>
					<span class="text-accent-text">$</span> vonk-os
					<span class="ml-0.5 inline-block w-1.5 h-3.5 align-middle bg-current motion-safe:animate-pulse" aria-hidden="true" />
				</span>
			</a>
		</div>
	);
}
