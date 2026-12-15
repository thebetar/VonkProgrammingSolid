// role="status" makes screen readers announce the new count while typing or filtering
export default function ResultCount({ count, total, noun }) {
	const label = () => (count() === total ? `${total} ${noun}` : `${count()} of ${total} ${noun}`);

	return (
		<p role="status" class="text-sm text-muted tabular-nums">
			{label()}
		</p>
	);
}
