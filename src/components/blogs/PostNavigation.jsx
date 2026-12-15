import { Show } from 'solid-js';

import { blogs } from '@/data/blogs';
import PostNavLink from '@/components/blogs/PostNavLink';

const byDate = [...blogs].sort((a, b) => b.date.localeCompare(a.date));

// The older and the newer post next to this one, by date
export default function PostNavigation({ link }) {
	const index = byDate.findIndex(blog => blog.link === link);
	const older = byDate[index + 1];
	const newer = index > 0 ? byDate[index - 1] : undefined;

	return (
		<Show when={index !== -1 && (older || newer)}>
			<nav aria-label="Previous and next post" class="mt-10 grid gap-4 sm:grid-cols-2 xl:col-span-2">
				<Show when={older}>
					<PostNavLink blog={older} direction="previous" />
				</Show>
				<Show when={newer}>
					<PostNavLink blog={newer} direction="next" />
				</Show>
			</nav>
		</Show>
	);
}
