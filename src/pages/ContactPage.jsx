import { info } from '@/data/info';
import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import ContactCard from '@/components/contact/ContactCard';
import PageHeader from '@/components/general/PageHeader';

export default function ContactPage() {
	const path = '/contact';

	const template = (
		<div>
			<SEO
				title="Contact"
				description="Get in touch with Lars Vonk about blogs, projects, or anything else."
				path={path}
				keywords={['contact', 'inquiry', 'blogs']}
				jsonLd={{
					'@context': 'https://schema.org',
					'@type': 'ContactPage',
					url: `${info.baseUrl}${path}`,
					name: 'Contact VonkProgramming',
					mainEntity: {
						'@type': 'Person',
						name: info.name,
						email: info.socialMedia.email.replace('mailto:', ''),
						sameAs: [info.socialMedia.github, info.socialMedia.linkedin, info.socialMedia.stackoverflow],
					},
				}}
			/>

			<PageHeader
				title="Contact"
				intro="Questions about a blog post, a project or something else? Send me a message."
			/>
			<ContactCard />
		</div>
	);

	return <Layout slot={template} />;
}
