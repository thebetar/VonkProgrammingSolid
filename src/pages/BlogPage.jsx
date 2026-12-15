import { createMemo, Show } from 'solid-js';
import { useParams } from '@solidjs/router';

import { blogs } from '@/data/blogs';
import Layout from '@/layouts/Layout';
import BlogArticle from '@/components/blogs/BlogArticle';
import BlogNotFound from '@/components/blogs/BlogNotFound';

export default function BlogPage() {
	const params = useParams();
	const blog = createMemo(() => blogs.find(b => b.link.replace('/blogs/', '') === params.id));

	// The router keeps this page mounted when a post links to another post (related posts),
	// so `keyed` renders the post again, with its own content, comments and SEO, for every id
	const template = (
		<div>
			<Show when={blog()} keyed fallback={<BlogNotFound id={params.id} />}>
				{post => <BlogArticle blog={post} />}
			</Show>
		</div>
	);

	return <Layout slot={template} />;
}
