import BackLink from '@/components/general/BackLink';

export default function PageHeader({ title, intro, backHref, backLabel, backEmoji }) {
	return (
		<header class="pt-6 md:pt-12 pb-10 md:pb-14">
			<BackLink href={backHref} label={backLabel} emoji={backEmoji} />
			<h1 class="mt-4 font-bold tracking-tight text-heading text-5xl md:text-6xl leading-none">{title}</h1>
			{intro && <p class="mt-5 max-w-[60ch] text-lg text-muted">{intro}</p>}
		</header>
	);
}
