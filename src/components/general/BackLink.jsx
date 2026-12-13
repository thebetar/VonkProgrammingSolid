export default function BackLink({ href = '/', label = 'Go to homepage', emoji = '🏚️' }) {
	return (
		<p class="text-sm text-muted">
			<a href={href} aria-label={label} class="underline underline-offset-4 hover:text-ink transition-colors">
				{label}
			</a>{' '}
			<span aria-hidden="true">{emoji}</span>
		</p>
	);
}
