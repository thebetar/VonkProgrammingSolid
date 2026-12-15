import { createSignal } from 'solid-js';

import Modal from '@/components/general/Modal';
import { fieldClass } from '@/components/general/fields';
import { primaryButton } from '@/components/general/buttons';

const emailRegex = /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/;

export default function Subscribe({ handleClose }) {
	const [email, setEmail] = createSignal('');
	const [error, setError] = createSignal('');

	const subscribe = async () => {
		if (!emailRegex.test(email())) {
			setError('Please enter a valid email address');
			return;
		}

		const response = await fetch('/scripts/subscribe.php', {
			method: 'POST',
			body: JSON.stringify({ email: email() }),
		});
		const data = await response.text();

		if (data === 'exists') {
			setError('This email is already subscribed');
			return;
		}

		localStorage.setItem('subscribe-popup', new Date().getTime());
		localStorage.setItem('subscribed-email', email());
		handleClose();
	};

	const declineSubscribe = () => {
		localStorage.setItem('subscribe-popup', new Date().getTime());
		handleClose();
	};

	return (
		<Modal id="subscribe-component" label="Subscribe" handleClose={declineSubscribe}>
			<h2 class="font-bold tracking-tight text-heading text-2xl pr-8">Subscribe</h2>
			<p class="mt-2 text-muted">
				Want to be the first to know when I drop a new blog post? Fill out your email below and hit subscribe and you
				will be notified!
			</p>

			<label class="block mt-5">
				<span class="sr-only">Email address</span>
				<input
					id="subscribe-email"
					aria-label="Email address"
					type="email"
					placeholder="Enter your email"
					class={fieldClass}
					value={email()}
					onInput={e => setEmail(e.currentTarget.value)}
				/>
			</label>
			{error() && (
				<p role="alert" class="mt-2 text-sm text-accent-text">
					{error()}
				</p>
			)}

			<button id="subscribe-button" class={`${primaryButton} w-full mt-4`} onClick={subscribe} aria-label="Subscribe">
				Subscribe
			</button>
		</Modal>
	);
}
