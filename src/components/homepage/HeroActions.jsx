import { info } from '@/data/info';
import { primaryButton, secondaryButton } from '@/components/general/buttons';
import { DocumentSvg, LinkedInSvg, MailSvg, ShareSvg } from '@/components/Icons';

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
		</div>
	);
}
