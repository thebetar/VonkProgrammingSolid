import { Show } from 'solid-js';

export default function ResumeProject({ project, isExtended }) {
	return (
		<li class="resume-keep text-[11px] leading-snug text-muted">
			<div class="flex justify-between items-baseline gap-3">
				<a
					href={project.link}
					target="_blank"
					rel="noopener noreferrer"
					class="text-[12px] font-semibold text-accent-text"
					aria-label={`${project.name}, ${project.linkLabel}`}
				>
					{project.name}
				</a>
				<span class="shrink-0 text-right">{project.kind}</span>
			</div>
			<Show when={isExtended()}>
				<p class="mt-0.5">{project.description}</p>
				<p class="mt-0.5 text-[10.5px] text-accent-text">{project.linkLabel}</p>
			</Show>
		</li>
	);
}
