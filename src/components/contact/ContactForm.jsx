import { createSignal, For } from 'solid-js';

import { fieldClass, labelClass } from '@/components/general/fields';
import { primaryButton } from '@/components/general/buttons';

const questionTypes = [
	{ value: 'General question', label: 'General question' },
	{ value: 'Blogs', label: 'Blogs (about articles, writing, etc.)' },
];

const emptyForm = () => ({ name: '', email: '', message: '', questionType: questionTypes[0].value, fax: '' });

export default function ContactForm() {
	const [form, setForm] = createSignal(emptyForm());
	const [status, setStatus] = createSignal('');
	const [loading, setLoading] = createSignal(false);

	const handleChange = e => {
		const { name, value } = e.target;
		setForm(f => ({ ...f, [name]: value }));
	};

	const handleSubmit = async e => {
		e.preventDefault();

		// Honeypot check: if the hidden field is filled, block submission
		if (form().fax && form().fax.trim() !== '') {
			setStatus('error');
			return;
		}

		setLoading(true);
		setStatus('');

		try {
			const res = await fetch('/scripts/contact.php', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form()),
			});
			const text = await res.text();

			if (res.ok && text.includes('success')) {
				setStatus('success');
				setForm(emptyForm());
			} else {
				setStatus('error');
			}
		} catch {
			setStatus('error');
		}

		setLoading(false);
	};

	return (
		<form class="flex flex-col gap-5" onSubmit={handleSubmit} autoComplete="off">
			<div class="absolute -top-[9999px] -left-[9999px]" aria-hidden="true">
				<label>
					Fax
					<input name="fax" tabIndex="-1" autoComplete="off" value={form().fax} onInput={handleChange} />
				</label>
			</div>
			<label class={labelClass}>
				Type of question
				<select required name="questionType" value={form().questionType} onInput={handleChange} class={fieldClass}>
					<For each={questionTypes}>{opt => <option value={opt.value}>{opt.label}</option>}</For>
				</select>
			</label>
			<div class="grid sm:grid-cols-2 gap-5">
				<label class={labelClass}>
					Name
					<input
						required
						name="name"
						value={form().name}
						onInput={handleChange}
						class={fieldClass}
						placeholder="Your name"
					/>
				</label>
				<label class={labelClass}>
					Email
					<input
						required
						type="email"
						name="email"
						value={form().email}
						onInput={handleChange}
						class={fieldClass}
						placeholder="you@email.com"
					/>
				</label>
			</div>
			<label class={labelClass}>
				Message
				<textarea
					required
					name="message"
					value={form().message}
					onInput={handleChange}
					rows={6}
					class={`${fieldClass} resize-y`}
					placeholder="Type your message..."
				/>
			</label>
			<div class="flex flex-wrap items-center gap-4">
				<button type="submit" disabled={loading()} class={primaryButton}>
					{loading() ? 'Sending...' : 'Send Message'}
				</button>
				{status() === 'success' && <p class="text-sm text-green-700 dark:text-green-400">Message sent successfully!</p>}
				{status() === 'error' && (
					<p class="text-sm text-red-700 dark:text-red-400">Something went wrong. Please try again.</p>
				)}
			</div>
		</form>
	);
}
