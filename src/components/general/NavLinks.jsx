import { For } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { info } from '@/data/info';

// The logo already links home, so the desktop bar only lists the sections
const desktopRoutes = info.routes.filter(route => route.url !== '/');

export default function NavLinks() {
	const location = useLocation();

	const isActive = url => location.pathname.startsWith(url);

	return (
		<nav aria-label="Main" class="hidden md:flex items-center gap-1 lg:gap-2 mr-2">
			<For each={desktopRoutes}>
				{route => (
					<a
						href={route.url}
						aria-label={route.title}
						aria-current={isActive(route.url) ? 'page' : undefined}
						class={[
							'relative px-2 py-2 text-[0.9375rem] transition-colors',
							'after:absolute after:left-2 after:right-2 after:-bottom-0.5 after:h-0.5 after:rounded-full',
							isActive(route.url)
								? 'text-ink font-medium after:bg-accent'
								: 'text-muted hover:text-ink after:bg-transparent',
						].join(' ')}
					>
						{route.title}
					</a>
				)}
			</For>
		</nav>
	);
}
