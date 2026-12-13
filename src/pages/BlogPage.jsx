import { useParams } from '@solidjs/router';

import { info } from '@/data/info';
import { blogs } from '@/data/blogs';
import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import BlogPost from '@/components/blogs/BlogPost';
import PageHeader from '@/components/general/PageHeader';

function cleanText(text) {
	return text
		? text
				.replace(/<[^>]*>?/gm, '')
				.replace(/\s+/g, ' ')
				.trim()
		: '';
}

function buildJsonLd(blog) {
	const description = cleanText(blog.description);
	const url = `${info.baseUrl}${blog.link}`;
	const image = `${info.baseUrl}${blog.image || '/assets/images/logo.webp'}`;

	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		mainEntityOfPage: { '@type': 'WebPage', '@id': url },
		headline: blog.title,
		description,
		image,
		author: { '@type': 'Person', name: info.name, url: info.baseUrl },
		publisher: {
			'@type': 'Organization',
			name: 'VonkProgramming',
			logo: { '@type': 'ImageObject', url: `${info.baseUrl}/assets/images/logo.webp` },
		},
		datePublished: blog.date,
		dateModified: blog.dateModified || blog.date,
		keywords: Array.isArray(blog.keywords) ? blog.keywords.join(', ') : blog.keywords,
		url,
	};
}

export default function BlogPage() {
	const blogId = useParams().id;
	const blog = blogs.find(b => b.link.replace('/blogs/', '') === blogId);

	const template = (
		<div>
			{blog && (
				<SEO
					title={blog.title}
					description={cleanText(blog.description)}
					path={blog.link}
					image={blog.image || '/assets/images/logo.webp'}
					type="article"
					keywords={blog.keywords}
					jsonLd={buildJsonLd(blog)}
				/>
			)}

			{blog ? (
				<BlogPost {...blog} />
			) : (
				<PageHeader
					title="Post not found"
					intro="This blog post does not exist or has moved. Find it in the list of all posts."
					backHref="/blogs"
					backLabel="All posts"
				/>
			)}
		</div>
	);

	return <Layout slot={template} />;
}
