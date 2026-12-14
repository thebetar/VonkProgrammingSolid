// Company and role on one line, with the dates on the right
export default function ResumeEntryHeading({ item, small = false }) {
	return (
		<div class="flex items-baseline justify-between gap-3">
			<h3 class={`font-bold tracking-tight text-ink ${small ? 'text-[12.5px]' : 'text-[13.5px]'}`}>
				{item.name}
				<span class="ml-2 text-[12px] font-medium tracking-normal text-accent-text">{item.title}</span>
			</h3>
			<p class="shrink-0 text-[11px] text-muted tabular-nums">
				{item.startDate} – {item.endDate}
			</p>
		</div>
	);
}
