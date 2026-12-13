import Timeline from '@/components/experience/Timeline';
import HomeSection from '@/components/homepage/HomeSection';

export default function ExperiencesPreview({ title, details }) {
	const path = `/${title.toLowerCase()}`;

	return (
		<HomeSection id={title.toLowerCase()} title={title} link={path} linkLabel={`View all my ${title.toLowerCase()}`}>
			<Timeline items={details} small={true} />
		</HomeSection>
	);
}
