import { info } from '@/data/info';
import Logo from '@/components/general/Logo';
import NavLinks from '@/components/general/NavLinks';
import IconLink from '@/components/general/IconLink';
import ThemeToggle from '@/components/general/ThemeToggle';
import PageNavigation from '@/components/general/PageNavigation';
import { GitHubSvg, LinkedInSvg } from '@/components/Icons';

export default function Navbar() {
	return (
		<header class="container flex items-center justify-between gap-4 h-20 md:h-24">
			<Logo />

			<div class="flex items-center">
				<NavLinks />
				<IconLink href={info.socialMedia.github} label="GitHub profile" class="md:hidden lg:inline-flex">
					<GitHubSvg />
				</IconLink>
				<IconLink href={info.socialMedia.linkedin} label="LinkedIn profile" class="md:hidden lg:inline-flex">
					<LinkedInSvg width={18} height={18} />
				</IconLink>
				<ThemeToggle />
				<a
					href="/contact"
					aria-label="Contact"
					class="hidden md:inline-flex ml-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-spark hover:brightness-110 transition"
				>
					Contact
				</a>
			</div>

			<PageNavigation />
		</header>
	);
}
