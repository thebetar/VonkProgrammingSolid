import { createSignal } from 'solid-js';

import { fieldClass, labelClass } from '@/components/general/fields';
import { primaryButton, secondaryButton } from '@/components/general/buttons';

export default function Comment({ blogId, handleClose }) {
	const [name, setName] = createSignal(localStorage.getItem('comment-name') || '');
	const [comment, setComment] = createSignal('');

	const [commentError, setCommentError] = createSignal('');

	async function sendComment() {
		if (!name() || !comment()) {
			setCommentError('Please fill in both name and comment fields.');

			setTimeout(() => {
				setCommentError('');
			}, 3000);
			return;
		}

		await fetch('/scripts/blog.php', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				blogId: blogId,
				name: name(),
				comment: comment(),
			}),
		});

		localStorage.setItem('comment-name', name());
		handleClose();
	}

	return (
		<div class="max-w-[44rem] mx-auto mt-14 pt-8 border-t border-line">
			<h2 class="font-bold tracking-tight text-heading text-2xl mb-6">Leave a Comment</h2>

			<div class="flex flex-col gap-4">
				<label class={labelClass}>
					Name
					<input
						type="text"
						name="name"
						aria-label="Name"
						placeholder="Your name"
						class={fieldClass}
						value={name()}
						onInput={e => setName(e.target.value)}
					/>
				</label>

				<label class={labelClass}>
					Comment
					<textarea
						name="comment"
						aria-label="Comment"
						placeholder="Share your thoughts..."
						class={`${fieldClass} resize-none`}
						rows="4"
						value={comment()}
						onInput={e => setComment(e.target.value)}
					/>
				</label>

				{commentError() && (
					<p role="alert" class="text-sm text-accent-text">
						{commentError()}
					</p>
				)}

				<div class="flex gap-3 pt-1">
					<button class={primaryButton} onClick={sendComment} aria-label="Submit comment">
						Submit Comment
					</button>
					<button class={secondaryButton} onClick={handleClose} aria-label="Cancel">
						Cancel
					</button>
				</div>
			</div>
		</div>
	);
}
