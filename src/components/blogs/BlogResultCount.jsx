import FeedLink from '@/components/blogs/FeedLink';

// role="status" makes screen readers announce the new count while typing or filtering
export default function BlogResultCount({ count, total }) {
	const label = () => (count() === total ? `${total} posts` : `${count()} of ${total} posts`);

	return (
		<div class="flex items-center justify-between gap-4 pb-6 mb-2 border-b border-line">
			<p role="status" class="text-sm text-muted tabular-nums">
				{label()}
			</p>
			<FeedLink />
		</div>
	);
}
