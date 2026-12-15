import { Dynamic } from 'solid-js/web';

import { languageKey, languageName } from '@/utils/project-languages';
import ProjectLinks from '@/components/homepage/ProjectLinks';

export default function ProjectCard({
	language,
	githubUrl,
	liveUrl,
	thumbnail,
	title,
	description,
	small = false,
	headingLevel = 'h3',
}) {
	const languageLabel = language && languageName(languageKey(language));

	return (
		<article class="group relative flex flex-col">
			<div class="aspect-square overflow-hidden rounded-xl border border-line bg-surface">
				{/* Decorative: the title right below names the project */}
				<img src={thumbnail} class="size-full object-cover" loading="lazy" width="800" height="800" alt="" />
			</div>

			<div class="mt-4 flex items-start justify-between gap-3">
				<Dynamic component={headingLevel} class="font-bold tracking-tight text-[1.375rem] leading-tight text-ink">
					<a
						href={githubUrl || liveUrl}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={title}
						class="group-hover:text-accent-text transition-colors after:absolute after:inset-0"
					>
						{title}
					</a>
				</Dynamic>
				{language && (
					<img
						src={`/assets/svg/skills/${languageKey(language)}.svg`}
						class="size-7 shrink-0 p-1 rounded-md bg-white border border-line"
						alt={languageLabel}
						title={`Created using ${languageLabel}`}
					/>
				)}
			</div>

			{description && (
				<p class={`mt-2 text-sm text-muted leading-relaxed ${small ? 'line-clamp-2' : 'line-clamp-4'}`}>
					{description}
				</p>
			)}

			<ProjectLinks githubUrl={githubUrl} liveUrl={liveUrl} />
		</article>
	);
}
