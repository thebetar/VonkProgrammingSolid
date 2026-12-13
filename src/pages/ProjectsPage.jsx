import { For } from 'solid-js';

import { projects } from '@/data/projects';
import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import ProjectCard from '@/components/homepage/ProjectCard';
import PageHeader from '@/components/general/PageHeader';

export default function ProjectsPage() {
	const template = (
		<>
			<SEO
				title="Projects"
				description="Personal and open-source projects by Lars Vonk — the Fyndyr Android app, Go and TypeScript infrastructure tools, C++ experiments, IoT automation and more."
				path="/projects"
				keywords={['projects', 'open source', 'Go', 'TypeScript', 'C++', 'IoT', 'Android app', 'github']}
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

			<div class="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-8 gap-y-14">
				<For each={projects}>{project => <ProjectCard {...project} headingLevel="h2" />}</For>
			</div>
		</>
	);

	return <Layout slot={template} />;
}
