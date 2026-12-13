import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import PageHeader from '@/components/general/PageHeader';

export default function NotFoundPage() {
	const template = (
		<div class="min-h-[50vh]">
			<SEO title="404 Not Found" description="The page you are looking for does not exist." path="/404" noindex />

			<PageHeader
				title="Page not found"
				intro="The page you are looking for does not exist. Go back to the home page or use the menu to find what you need."
			/>
		</div>
	);

	return <Layout slot={template} />;
}
