import { For } from 'solid-js';

import { projects } from '@/data/featured-projects';
import ProjectCard from '@/components/homepage/ProjectCard';
import HomeSection from '@/components/homepage/HomeSection';

export default function ProjectsPreview() {
	return (
		<HomeSection id="projects" title="Projects" link="/projects" linkLabel="See all projects">
			<div class="grid sm:grid-cols-2 gap-x-8 gap-y-12">
				<For each={projects}>{project => <ProjectCard {...project} small={true} />}</For>
			</div>
		</HomeSection>
	);
}
