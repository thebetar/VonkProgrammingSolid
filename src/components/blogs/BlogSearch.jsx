import { fieldClass, labelClass } from '@/components/general/fields';

export default function BlogSearch({ query, handleInput }) {
	return (
		<label class={labelClass}>
			Search the blog
			<input
				type="search"
				name="search"
				aria-label="Search the blog"
				placeholder="Title, topic or keyword"
				autocomplete="off"
				class={fieldClass}
				value={query()}
				onInput={event => handleInput(event.currentTarget.value)}
			/>
		</label>
	);
}
