import { info } from '@/data/info';
import IconLink from '@/components/general/IconLink';
import FooterLinks from '@/components/general/FooterLinks';
import { GitHubSvg, LinkedInSvg, MailSvg, StackOverflowSvg } from '@/components/Icons';

const email = info.socialMedia.email.replace('mailto:', '');

export default function Footer() {
	return (
		<footer class="container w-full mt-24 md:mt-32 mb-8">
			<div class="border-t border-line pt-10 flex md:flex-row flex-col md:items-end justify-between gap-8">
				<div>
					<h2 class="font-bold tracking-tight text-3xl text-heading">Get in touch</h2>
					<p class="mt-2 text-muted">
						Email{' '}
						<a
							href={info.socialMedia.email}
							aria-label={`Email ${email}`}
							class="text-accent-text underline underline-offset-4"
						>
							{email}
						</a>{' '}
						or use the{' '}
						<a href="/contact" aria-label="contact form" class="text-accent-text underline underline-offset-4">
							contact form
						</a>
						.
					</p>
				</div>

				<div class="flex -ml-2 md:ml-0 md:-mr-2">
					<IconLink href={info.socialMedia.github} label="GitHub profile">
						<GitHubSvg />
					</IconLink>
					<IconLink href={info.socialMedia.linkedin} label="LinkedIn profile">
						<LinkedInSvg width={18} height={18} />
					</IconLink>
					<IconLink href={info.socialMedia.stackoverflow} label="Stack Overflow profile">
						<StackOverflowSvg width={18} height={18} />
					</IconLink>
					<IconLink href={info.socialMedia.email} label="Send me an email">
						<MailSvg width={18} height={18} />
					</IconLink>
				</div>
			</div>

			<div class="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
				<p>
					Developed by <span class="text-ink font-semibold">VonkProgramming</span>
				</p>
				<FooterLinks />
			</div>
		</footer>
	);
}
