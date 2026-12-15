import SEO from '@/components/general/SEO';
import PageHeader from '@/components/general/PageHeader';

export default function BlogNotFound({ id }) {
	return (
		<>
			<SEO title="Blog not found" description="This blog post does not exist." path={`/blogs/${id}`} noindex />
			<PageHeader title="Blog not found" backHref="/blogs" backLabel="See all blogs" backEmoji="📚" />
		</>
	);
}
