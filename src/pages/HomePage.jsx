import { info } from '@/data/info';
import { experience } from '@/data/featured-experience';
import { education } from '@/data/featured-education';

import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import Hero from '@/components/homepage/Hero';
import BlogsPreview from '@/components/homepage/BlogsPreview';
import SkillsPreview from '@/components/homepage/SkillsPreview';
import ExperiencesPreview from '@/components/homepage/ExperiencesPreview';
import ProjectsPreview from '@/components/homepage/ProjectsPreview';

export default function Homepage() {
	const homeJsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': `${info.baseUrl}/#website`,
				url: `${info.baseUrl}/`,
				name: 'VonkProgramming',
				description: 'CV and blog of Lars Vonk, Senior Full-Stack Engineer.',
			},
			{
				'@type': 'Person',
				'@id': `${info.baseUrl}/#person`,
				name: info.name,
				url: info.baseUrl,
				image: `${info.baseUrl}/assets/images/lars-vonk-800.webp`,
				jobTitle: `Senior ${info.jobDescription1}`,
				worksFor: {
					'@type': 'Organization',
					name: info.jobDescription2,
					url: 'https://www.labdigital.nl/',
				},
				sameAs: [info.socialMedia.github, info.socialMedia.linkedin, info.socialMedia.stackoverflow],
			},
		],
	};

	const template = (
		<>
			<SEO
				title="Lars Vonk - Full-Stack Engineer at Lab Digital"
				titleOverride
				description="Lars Vonk, full-stack engineer at Lab Digital. Experience, projects and blogs on TypeScript, Python, Next.js, GraphQL, AI and IoT."
				path="/"
				keywords={info.keywords}
				jsonLd={homeJsonLd}
			/>
			<Hero />
			<BlogsPreview />
			<ProjectsPreview />
			<ExperiencesPreview title="Experience" details={experience} />
			<SkillsPreview />
			<ExperiencesPreview title="Education" details={education} />
		</>
	);

	return <Layout slot={template} />;
}
