import NoResults from '@/components/general/NoResults';

export default function NoBlogsFound({ handleClear }) {
	return (
		<NoResults
			message="No posts match your search."
			hint="Try fewer or other words, or another tag."
			clearLabel="Clear the search and tag filter"
			handleClear={handleClear}
		/>
	);
}
