import { now } from '@/data/now';
import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import NowList from '@/components/now/NowList';
import PageHeader from '@/components/general/PageHeader';

export default function NowPage() {
	const template = (
		<div>
			<SEO
				title="Now"
				description="What I am working on at the moment: side projects, this website and new blog posts."
				path="/now"
				keywords={['now', 'side projects', 'blogs']}
			/>

			<PageHeader title="Now" intro="What I am working on at the moment." />
			<NowList items={now.items} updated={now.updated} />
		</div>
	);

	return <Layout slot={template} />;
}
