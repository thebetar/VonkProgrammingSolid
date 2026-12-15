import TagList from '@/components/blogs/TagList';
import BlogPostMeta from '@/components/blogs/BlogPostMeta';
import { ArrowLeftSvg } from '@/components/Icons';

export default function BlogPostHeader({
	title,
	date,
	tags,
	minutes,
	viewCount,
	commentCount,
	handleShare,
	handleComments,
}) {
	return (
		<header class="max-w-[44rem] mx-auto pt-4 md:pt-10 pb-8 border-b border-line">
			<a
				href="/blogs"
				aria-label="All blog posts"
				class="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent-text transition-colors"
			>
				<ArrowLeftSvg width={16} height={16} />
				All posts
			</a>
			<div class="mt-8">
				<TagList tags={tags} />
			</div>
			<h1 class="mt-4 font-bold tracking-tight text-heading text-4xl md:text-5xl leading-[1.1] text-balance">
				{title}
			</h1>
			<BlogPostMeta
				date={date}
				minutes={minutes}
				viewCount={viewCount}
				commentCount={commentCount}
				handleShare={handleShare}
				handleComments={handleComments}
			/>
		</header>
	);
}
