import ResultCount from '@/components/general/ResultCount';
import FeedLink from '@/components/blogs/FeedLink';

export default function BlogResultCount({ count, total }) {
	return (
		<div class="flex items-center justify-between gap-4 mb-5">
			<ResultCount count={count} total={total} noun="posts" />
			<FeedLink />
		</div>
	);
}
