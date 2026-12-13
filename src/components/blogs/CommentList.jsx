import { For, Show } from 'solid-js';

export default function CommentList({ comments }) {
	return (
		<div id="comments" class="max-w-[44rem] mx-auto mt-12 scroll-mt-8">
			<h2 class="font-slab font-semibold text-heading text-2xl">Comments</h2>
			<Show
				when={comments().length > 0}
				fallback={<p class="mt-3 text-muted">No comments yet. Leave the first one.</p>}
			>
				<ul class="mt-4">
					<For each={comments()}>
						{comment => (
							<li class="py-4 border-b border-line last:border-b-0">
								<div class="flex justify-between items-baseline gap-4">
									<span class="font-semibold text-ink">{comment.name}</span>
									<span class="text-xs text-muted tabular-nums">{comment.created_at}</span>
								</div>
								<p class="mt-1 text-muted">{comment.comment}</p>
							</li>
						)}
					</For>
				</ul>
			</Show>
		</div>
	);
}
