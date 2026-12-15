import { info } from '@/data/info';
import SEO from '@/components/general/SEO';
import BlogPost from '@/components/blogs/BlogPost';
import { DEFAULT_SHARE_IMAGE, DEFAULT_SHARE_IMAGE_ALT, shareImage } from '@/utils/share-image';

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
	const image = `${info.baseUrl}${blog.image || DEFAULT_SHARE_IMAGE}`;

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

// One blog post with its SEO tags; BlogPage renders a new one for every post id
export default function BlogArticle({ blog }) {
	return (
		<>
			<SEO
				title={blog.title}
				description={cleanText(blog.description)}
				path={blog.link}
				image={shareImage(blog.image)}
				imageAlt={blog.image ? blog.title : DEFAULT_SHARE_IMAGE_ALT}
				type="article"
				keywords={blog.keywords}
				jsonLd={buildJsonLd(blog)}
			/>
			<BlogPost {...blog} />
		</>
	);
}
