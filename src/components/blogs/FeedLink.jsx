import { RssSvg } from '@/components/Icons';

// rel="external" stops the router from handling /feed.xml as an app route
export default function FeedLink() {
	return (
		<a
			href="/feed.xml"
			rel="external"
			aria-label="RSS feed of the blog"
			class="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink underline underline-offset-4 decoration-1 transition-colors"
		>
			<RssSvg width={15} height={15} />
			RSS feed
		</a>
	);
}
