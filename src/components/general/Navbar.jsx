import Logo from '@/components/general/Logo';
import NavLinks from '@/components/general/NavLinks';
import MoreMenu from '@/components/general/MoreMenu';
import ThemeToggle from '@/components/general/ThemeToggle';
import PageNavigation from '@/components/general/PageNavigation';

const subscribeClass = [
	'hidden lg:inline-flex ml-2 px-4 py-2 rounded-md text-sm font-semibold cursor-pointer',
	'text-ink border border-line hover:border-muted transition',
].join(' ');

// The blog post page and the More menu open the subscribe popup in Layout with the same event
function openSubscribe() {
	document.body.dispatchEvent(new Event('open-subscribe'));
}

export default function Navbar() {
	return (
		<header class="container flex items-center justify-between gap-4 h-20 md:h-24">
			<Logo />

			<div class="flex items-center">
				<NavLinks />
				<MoreMenu />
				<ThemeToggle />
				<button type="button" aria-label="Subscribe to the blog" class={subscribeClass} onClick={openSubscribe}>
					Subscribe
				</button>
				<a
					href="/contact"
					aria-label="Contact"
					class="hidden md:inline-flex ml-2 px-4 py-2 rounded-md text-sm font-semibold text-white bg-accent hover:brightness-110 transition"
				>
					Contact
				</a>
			</div>

			<PageNavigation />
		</header>
	);
}
