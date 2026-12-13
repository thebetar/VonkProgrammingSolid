import Rating from '@/components/styling/Rating';

export default function SkillCard({ skill }) {
	return (
		<a
			href={skill.link}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${skill.title}, level ${skill.level} of 5`}
			class="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 hover:border-muted transition-colors"
		>
			<span class="size-9 shrink-0 grid place-items-center rounded-md bg-white border border-line">
				<img src={skill.logo} alt="" loading="lazy" class="size-5" />
			</span>
			<span class="min-w-0 flex-1 flex flex-col gap-1.5">
				<span class="text-[0.9375rem] font-medium text-ink truncate">{skill.title}</span>
				<Rating rating={skill.level} />
			</span>
		</a>
	);
}
