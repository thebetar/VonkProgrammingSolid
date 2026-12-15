import { createMemo, createSignal, For, Show } from 'solid-js';

import { skills, SkillType } from '@/data/skills';
import { filterSkills, groupSkills, usedTypes } from '@/utils/skill-search';
import PageHeader from '@/components/general/PageHeader';
import SearchField from '@/components/general/SearchField';
import FilterChips from '@/components/general/FilterChips';
import ResultCount from '@/components/general/ResultCount';
import NoResults from '@/components/general/NoResults';
import SkillGroup from '@/components/skills/SkillGroup';

const skillTypes = usedTypes(skills, SkillType);

export default function AllSkills() {
	const [query, setQuery] = createSignal('');
	const [type, setType] = createSignal(null);

	const results = createMemo(() => filterSkills(skills, { query: query(), type: type() }));
	// With a query the category with the best match comes first; without one the order never changes
	const groups = createMemo(() => groupSkills(results(), skillTypes, { ranked: query().trim() !== '' }));

	function clearFilters() {
		setQuery('');
		setType(null);
	}

	return (
		<section>
			<PageHeader title="Skills" />

			<div role="search" class="mb-8 p-4 md:p-6 flex flex-col gap-5 rounded-2xl border border-line bg-surface">
				<SearchField label="Search the skills" placeholder="Language, framework or tool" query={query} handleInput={setQuery} />
				<FilterChips options={skillTypes} selected={type} handleSelect={setType} label="Filter by category" allLabel="All categories" />
			</div>

			<div class="mb-5">
				<ResultCount count={() => results().length} total={skills.length} noun="skills" />
			</div>
			<Show
				when={results().length > 0}
				fallback={
					<NoResults
						message="No skills match your search."
						hint="Try fewer or other words, or another category."
						clearLabel="Clear the search and category filter"
						handleClear={clearFilters}
					/>
				}
			>
				<div class="flex flex-col gap-14">
					<For each={groups()}>{([groupType, group]) => <SkillGroup type={groupType} skills={group} />}</For>
				</div>
			</Show>
		</section>
	);
}
