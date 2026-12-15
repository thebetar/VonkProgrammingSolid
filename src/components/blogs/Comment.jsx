import { createSignal, Show } from 'solid-js';

import { fieldClass, labelClass } from '@/components/general/fields';
import { primaryButton } from '@/components/general/buttons';
import { SendSvg } from '@/components/Icons';

// The comment form; blog.php stores { blogId, name, comment } and the list is fetched again after
export default function Comment({ blogId, handleSubmitted }) {
	const [name, setName] = createSignal(localStorage.getItem('comment-name') || '');
	const [comment, setComment] = createSignal('');
	const [error, setError] = createSignal('');
	const [status, setStatus] = createSignal('');

	async function sendComment(event) {
		event.preventDefault();
		setStatus('');

		if (!name().trim() || !comment().trim()) {
			setError('Please fill in both your name and a comment.');
			return;
		}

		try {
			await fetch('/scripts/blog.php', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ blogId, name: name(), comment: comment() }),
			});
		} catch {
			setError('Your comment could not be sent. Please try again later.');
			return;
		}

		localStorage.setItem('comment-name', name());
		setError('');
		setComment('');
		await handleSubmitted();
		setStatus('Thanks! Your comment has been posted.');
	}

	return (
		<form class="mt-6 p-5 md:p-6 rounded-2xl border border-line bg-surface flex flex-col gap-4" onSubmit={sendComment}>
			<label class={labelClass}>
				Name
				<input
					id="comment-name"
					type="text"
					name="name"
					aria-label="Name"
					autocomplete="name"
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
					class={`${fieldClass} resize-y min-h-28`}
					rows="4"
					value={comment()}
					onInput={e => setComment(e.target.value)}
				/>
			</label>

			<Show when={error()}>
				<p role="alert" class="text-sm font-medium text-accent-text">
					{error()}
				</p>
			</Show>
			<p role="status" class="text-sm font-medium text-accent-text empty:hidden">
				{status()}
			</p>

			<button type="submit" class={`${primaryButton} min-h-11 self-start`} aria-label="Post comment">
				<SendSvg width={16} height={16} />
				Post comment
			</button>
		</form>
	);
}
