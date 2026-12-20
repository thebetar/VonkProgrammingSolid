import { For } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { info } from '@/data/info';
import { isActiveRoute } from '@/utils/active-route';

export default function NavLinks() {
	const location = useLocation();

	const isActive = url => isActiveRoute(location.pathname, url);

	// Tighter spacing below lg; Resume (not in the mobile bar) moves into the More menu below lg, so the links,
	// More, the theme toggle and Contact fit at 768px

	return (
		<nav aria-label="Main" class="hidden md:flex items-center gap-0.5 lg:gap-2 mr-2">
			<For each={info.routes}>
				{route => (
					<a
						href={route.url}
						aria-label={route.title}
						aria-current={isActive(route.url) ? 'page' : undefined}
						class={[
							'relative px-1.5 lg:px-2 py-2 text-[0.9375rem] transition-colors',
							route.mobile ? '' : 'hidden lg:block',
							'after:absolute after:left-1.5 after:right-1.5 lg:after:left-2 lg:after:right-2 after:-bottom-0.5 after:h-0.5 after:rounded-full',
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
