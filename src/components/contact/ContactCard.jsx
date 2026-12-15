import { info } from '@/data/info';
import ContactForm from '@/components/contact/ContactForm';
import { LinkedInSvg, MailSvg } from '@/components/Icons';

const linkClass = 'inline-flex items-center gap-3 text-ink hover:text-accent-text transition-colors break-all';

export default function ContactCard() {
	return (
		<div class="grid md:grid-cols-[minmax(0,1fr)_16rem] gap-10 md:gap-16 items-start">
			<div class="rounded-lg border border-line bg-surface p-6 md:p-8">
				<ContactForm />
			</div>

			<aside class="md:pt-2">
				<h2 class="font-bold tracking-tight text-heading text-2xl">Contact Info</h2>
				<ul class="mt-4 flex flex-col gap-3">
					<li>
						<a href={info.socialMedia.email} aria-label="Email info@vonkprogramming.nl" class={linkClass}>
							<MailSvg width={18} height={18} />
							info@vonkprogramming.nl
						</a>
					</li>
					<li>
						<a
							href={info.socialMedia.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Lars Vonk on LinkedIn"
							class={linkClass}
						>
							<LinkedInSvg width={18} height={18} />
							Lars Vonk on LinkedIn
						</a>
					</li>
				</ul>
			</aside>
		</div>
	);
}
