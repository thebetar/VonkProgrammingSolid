import { Dynamic } from 'solid-js/web';

import Rating from '@/components/styling/Rating';

// A skill without a link renders as a plain card instead of an <a> without href
export default function SkillCard({ skill }) {
	const linkProps = skill.link ? { href: skill.link, target: '_blank', rel: 'noopener noreferrer' } : {};

	return (
		<Dynamic
			component={skill.link ? 'a' : 'div'}
			{...linkProps}
			aria-label={skill.link ? `${skill.title}, level ${skill.level} of 5` : undefined}
			class="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 hover:border-muted transition-colors"
		>
			<span class="size-9 shrink-0 grid place-items-center rounded-md bg-white border border-line">
				<img src={skill.logo} alt="" loading="lazy" class="size-5" />
			</span>
			<span class="min-w-0 flex-1 flex flex-col gap-1.5">
				<span class="text-[0.9375rem] font-medium text-ink truncate">
					{skill.title}
					<span class="sr-only">, level {skill.level} of 5</span>
				</span>
				<Rating rating={skill.level} />
			</span>
		</Dynamic>
	);
}
