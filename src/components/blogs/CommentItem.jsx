import { formatDate } from '@/utils/format-date';

// blog.php returns created_at as "2026-12-01 09:03:44"
const day = createdAt => String(createdAt || '').slice(0, 10);

export default function CommentItem({ comment }) {
	const initial = String(comment.name || '?')
		.trim()
		.charAt(0)
		.toUpperCase();

	return (
		<li class="group flex gap-4">
			<span
				aria-hidden="true"
				class="size-10 shrink-0 grid place-items-center rounded-full bg-accent/15 font-bold text-accent-text"
			>
				{initial}
			</span>
			<div class="min-w-0 flex-1 pb-6 border-b border-line group-last:border-b-0 group-last:pb-0">
				<p class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
					<span class="font-semibold text-ink">{comment.name}</span>
					<time datetime={day(comment.created_at)} class="text-sm text-muted tabular-nums">
						{formatDate(day(comment.created_at))}
					</time>
				</p>
				<p class="mt-1.5 text-ink leading-relaxed whitespace-pre-line break-words">{comment.comment}</p>
			</div>
		</li>
	);
}
