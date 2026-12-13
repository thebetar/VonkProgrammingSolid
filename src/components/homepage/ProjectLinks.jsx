import { GitHubSvg, LinkSvg } from '@/components/Icons';

const linkClass = 'inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors';

// Sits above the card's stretched title link, so both links stay clickable on their own
export default function ProjectLinks({ githubUrl, liveUrl }) {
	return (
		<div class="relative z-10 mt-3 flex gap-5 text-sm">
			{githubUrl && (
				<a href={githubUrl} target="_blank" rel="noopener noreferrer" class={linkClass} aria-label="Source code">
					<GitHubSvg width={15} height={15} />
					Source
				</a>
			)}
			{liveUrl && (
				<a href={liveUrl} target="_blank" rel="noopener noreferrer" class={linkClass} aria-label="Live version">
					<LinkSvg width={15} height={15} />
					Live
				</a>
			)}
		</div>
	);
}
