// Client-side search for /skills, with Fuse.js for fuzzy matching so typos ("typscript",
// "dockr") still find the skill. Built like blog-search.js; both import the same basic build.
import Fuse from 'fuse.js/basic';

const FUSE_OPTIONS = {
	// A hit in the name counts most, then another name for it (JS, Postgres), then the category
	keys: [
		{ name: 'title', weight: 3 },
		{ name: 'keywords', weight: 2 },
		{ name: 'type', weight: 1 },
	],
	threshold: 0.3,
	ignoreLocation: true,
	ignoreDiacritics: true,
	minMatchCharLength: 2,
	useExtendedSearch: false,
};

// One index per list of skills, built on the first search instead of on every keystroke
const indexes = new WeakMap();

function indexFor(skills) {
	if (!indexes.has(skills)) {
		indexes.set(skills, new Fuse(skills, FUSE_OPTIONS));
	}

	return indexes.get(skills);
}

const names = skill => [skill.title, ...(skill.keywords ?? [])].map(name => name.toLowerCase());

// Fuse ignores one-letter matches (minMatchCharLength), so "c" would not find C: a skill whose
// name or keyword is exactly the query always comes first
function search(skills, query) {
	const exact = skills.filter(skill => names(skill).includes(query.toLowerCase()));
	const fuzzy = indexFor(skills)
		.search(query)
		.map(result => result.item)
		.filter(skill => !exact.includes(skill));

	return [...exact, ...fuzzy];
}

// With a query the skills come back best match first, without one in their original order
export function filterSkills(skills, { query = '', type = null } = {}) {
	const trimmed = query.trim();
	const matches = trimmed ? search(skills, trimmed) : skills;

	return type ? matches.filter(skill => skill.type === type) : matches;
}

// The categories that have skills, in the order of SkillType
export function usedTypes(skills, SkillType) {
	return Object.values(SkillType).filter(type => skills.some(skill => skill.type === type));
}

// [category, skills] pairs without empty categories. Without a query the categories keep the
// SkillType order; with one, the category with the best match comes first. Inside a category
// the skills keep the order they come in: best match first, or the data order.
export function groupSkills(skills, types, { ranked = false } = {}) {
	const order = ranked ? [...new Set(skills.map(skill => skill.type))] : types;

	return order
		.map(type => [type, skills.filter(skill => skill.type === type)])
		.filter(([, group]) => group.length > 0);
}
