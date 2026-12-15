// The language filter on /projects. The data spells languages in different cases ("C++",
// "javascript"), so they are grouped on a lowercase key and shown with a display name.
const DISPLAY_NAMES = {
	assembly: 'Assembly',
	c: 'C',
	'c++': 'C++',
	docker: 'Docker',
	go: 'Go',
	javascript: 'JavaScript',
	python: 'Python',
	typescript: 'TypeScript',
};

export const languageKey = language => language?.toLowerCase() ?? null;

export const languageName = key => DISPLAY_NAMES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);

// The languages that are used, most projects first (ties alphabetical), with their count
export function projectLanguages(projects) {
	const counts = new Map();

	for (const project of projects) {
		const key = languageKey(project.language);

		if (key) {
			counts.set(key, (counts.get(key) ?? 0) + 1);
		}
	}

	return [...counts]
		.map(([key, count]) => ({ key, count }))
		.sort((a, b) => b.count - a.count || languageName(a.key).localeCompare(languageName(b.key)));
}

// Projects without a language only show without a filter
export function filterProjects(projects, key = null) {
	return key ? projects.filter(project => languageKey(project.language) === key) : projects;
}
