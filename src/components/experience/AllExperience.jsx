import PageHeader from '@/components/general/PageHeader';
import Timeline from '@/components/experience/Timeline';

export default function AllExperience({ title, intro, details }) {
	return (
		<section>
			<PageHeader title={title} intro={intro} />
			<div class="max-w-[52rem]">
				<Timeline items={details} headingLevel="h2" />
			</div>
		</section>
	);
}
