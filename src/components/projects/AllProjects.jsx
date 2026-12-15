import { createMemo, createSignal, For, Show } from 'solid-js';

import { projects } from '@/data/projects';
import { filterProjects, languageName, projectLanguages } from '@/utils/project-languages';
import FilterChips from '@/components/general/FilterChips';
import ResultCount from '@/components/general/ResultCount';
import NoResults from '@/components/general/NoResults';
import ProjectCard from '@/components/homepage/ProjectCard';

const languages = projectLanguages(projects);
const counts = Object.fromEntries(languages.map(({ key, count }) => [key, count]));

export default function AllProjects() {
	const [language, setLanguage] = createSignal(null);

	const results = createMemo(() => filterProjects(projects, language()));

	return (
		<>
			<div class="mb-8 p-4 md:p-6 rounded-2xl border border-line bg-surface">
				<FilterChips
					options={languages.map(({ key }) => key)}
					selected={language}
					handleSelect={setLanguage}
					label="Filter by language"
					allLabel="All languages"
					labelFor={languageName}
					countFor={key => counts[key]}
					countNoun="projects"
				/>
			</div>

			<div class="mb-5">
				<ResultCount count={() => results().length} total={projects.length} noun="projects" />
			</div>
			<Show
				when={results().length > 0}
				fallback={
					<NoResults
						message="No projects match this filter."
						hint="Try another language."
						clearLabel="Clear the language filter"
						handleClear={() => setLanguage(null)}
					/>
				}
			>
				<div class="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-8 gap-y-14">
					<For each={results()}>{project => <ProjectCard {...project} headingLevel="h2" />}</For>
				</div>
			</Show>
		</>
	);
}
