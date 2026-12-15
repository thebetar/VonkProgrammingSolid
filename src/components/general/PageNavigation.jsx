import { For } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { info } from '@/data/info';
import { isActiveRoute } from '@/utils/active-route';

const mobileRoutes = info.routes.filter(route => route.mobile);

export default function PageNavigation() {
	const location = useLocation();

	const isActive = url => isActiveRoute(location.pathname, url);

	return (
		<div class="md:hidden fixed left-0 bottom-0 w-screen bg-surface/95 backdrop-blur border-t border-line z-50 h-fit">
			<nav class="w-full flex" aria-label="Page navigation">
				<For each={mobileRoutes}>
					{route => (
						<a
							href={route.url}
							aria-label={route.title}
							aria-current={isActive(route.url) ? 'page' : undefined}
							class={[
								'flex-1 flex flex-col items-center gap-1 pt-2 pb-1.5',
								'text-[10px] leading-none transition-colors',
								isActive(route.url) ? 'text-accent-text font-semibold' : 'text-muted hover:text-ink',
							].join(' ')}
						>
							<span class="flex *:size-6">{route.icon}</span>
							<span>{route.title}</span>
						</a>
					)}
				</For>
			</nav>
		</div>
	);
}
