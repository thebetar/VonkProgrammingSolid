import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import PageHeader from '@/components/general/PageHeader';
import AllProjects from '@/components/projects/AllProjects';

export default function ProjectsPage() {
	const template = (
		<>
			<SEO
				title="Projects"
				description="Personal and open-source projects by Lars Vonk: the Fyndyr Android app, TypeScript and Go tools, IoT home automation and more."
				path="/projects"
				keywords={['projects', 'open source', 'TypeScript', 'Go', 'IoT', 'Android app', 'github']}
				jsonLd={{
					'@context': 'https://schema.org',
					'@type': 'CollectionPage',
					name: 'VonkProgramming Projects',
					url: 'https://vonkprogramming.nl/projects',
				}}
			/>

			<PageHeader
				title="Projects"
				intro="Here are the projects that I have worked on in my free time, every project card has a link to the Github repository (if available) and a marker for which programming language was used."
			/>

			<AllProjects />
		</>
	);

	return <Layout slot={template} />;
}
