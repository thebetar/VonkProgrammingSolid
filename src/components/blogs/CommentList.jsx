import { For, Show } from 'solid-js';

import CommentItem from '@/components/blogs/CommentItem';

export default function CommentList({ comments }) {
	return (
		<Show
			when={comments().length > 0}
			fallback={
				<p class="mt-6 px-5 py-6 rounded-2xl border border-dashed border-line text-center text-muted">
					No comments yet. Be the first to share your thoughts!
				</p>
			}
		>
			<ol class="mt-8 flex flex-col gap-6" aria-label="Comments">
				<For each={comments()}>{comment => <CommentItem comment={comment} />}</For>
			</ol>
		</Show>
	);
}
