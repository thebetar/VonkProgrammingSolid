// A homepage section: the heading and its "see all" link stay in view beside the list on wide screens
export default function HomeSection({ id, title, link, linkLabel, children }) {
	return (
		<section
			id={id}
			class="mt-24 md:mt-32 grid md:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)] gap-x-12 gap-y-8"
		>
			<div class="flex md:flex-col items-baseline justify-between gap-3 md:sticky md:top-10 self-start">
				<h2 class="font-bold tracking-tight text-heading text-3xl md:text-4xl">{title}</h2>
				<a
					href={link}
					aria-label={linkLabel}
					class="text-sm text-accent-text underline underline-offset-4 decoration-1 hover:decoration-2"
				>
					{linkLabel}
				</a>
			</div>
			<div class="min-w-0">{children}</div>
		</section>
	);
}
