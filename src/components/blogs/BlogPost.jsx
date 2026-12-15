import { createEffect, createSignal, onCleanup, Show } from 'solid-js';

import Share from '@/components/blogs/Share';
import BlogPostHeader from '@/components/blogs/BlogPostHeader';
import BlogPostActions from '@/components/blogs/BlogPostActions';
import CommentSection from '@/components/blogs/CommentSection';
import PostNavigation from '@/components/blogs/PostNavigation';
import ReadingProgress from '@/components/blogs/ReadingProgress';
import RelatedPosts from '@/components/blogs/RelatedPosts';
import TableOfContents from '@/components/blogs/TableOfContents';
import TocDisclosure from '@/components/blogs/TocDisclosure';
import { watchActiveHeading } from '@/utils/active-heading';
import { collectHeadings, readingMinutes } from '@/utils/article-outline';
import { scrollToElement } from '@/utils/scroll';

// Each post's content is its own chunk, so a post only downloads its own text
const contentLoaders = Object.fromEntries(
	Object.entries(import.meta.glob('@/data/blog-content/*.jsx')).map(([file, load]) => [
		file.split('/').pop().replace('.jsx', ''),
		load,
	]),
);

export default function BlogPost({ id, title, date, tags, keywords, link }) {
	let contentElement;
	const [content, setContent] = createSignal(null);
	const [minutes, setMinutes] = createSignal(null);
	const [headings, setHeadings] = createSignal([]);
	const [activeId, setActiveId] = createSignal(null);
	const [viewCount, setViewCount] = createSignal(1);
	const [comments, setComments] = createSignal([]);
	const [showShare, setShowShare] = createSignal(false);

	contentLoaders[link.split('/').pop()]?.().then(module => setContent(() => module.content));

	// Effects run after the content is in the page, so it can be measured
	createEffect(() => {
		if (!content()) return;
		setMinutes(readingMinutes(contentElement));
		setHeadings(collectHeadings(contentElement));
	});

	createEffect(() => {
		const stop = watchActiveHeading(
			headings().map(heading => heading.id),
			setActiveId,
		);
		onCleanup(stop);
	});

	async function fetchBlogStats() {
		try {
			const response = await fetch(`/scripts/blog.php?id=${id}`);
			const data = await response.json();

			if (!data.blog || !data.comments) {
				setViewCount(1);
				return;
			}

			setViewCount(data.blog.views);

			// Newest comments first
			const sorted = [...data.comments].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
			setComments(sorted);
		} catch {
			// Views and comments are optional, the post still renders without them
		}
	}

	createEffect(() => {
		document.querySelector('title').textContent = `VonkProgramming - ${title}`;
		document.querySelector('meta[name="keywords"]').content = keywords.join(', ');

		fetchBlogStats();
	});

	function goToComments() {
		scrollToElement(document.getElementById('post-comments'));
		document.getElementById('comment-name')?.focus({ preventScroll: true });
	}

	return (
		<div class="blog-page xl:grid xl:grid-cols-[minmax(0,44rem)_15rem] xl:justify-center xl:gap-x-16">
			<ReadingProgress />
			{showShare() && <Share handleClose={() => setShowShare(false)} />}

			<article class="min-w-0">
				<BlogPostHeader
					title={title}
					date={date}
					tags={tags}
					minutes={minutes}
					viewCount={viewCount}
					commentCount={() => comments().length}
					handleShare={() => setShowShare(true)}
					handleComments={goToComments}
				/>
				<TocDisclosure headings={headings} activeId={activeId} />
				<div
					ref={contentElement}
					class="blog-post max-w-[44rem] mx-auto mt-8 md:mt-10"
					classList={{ 'min-h-screen': !content() }}
				>
					<Show when={content()}>{content()()}</Show>
				</div>
			</article>
			<aside class="hidden xl:block xl:col-start-2 xl:row-start-1 pt-10 md:pt-16">
				<TableOfContents headings={headings} activeId={activeId} sticky />
			</aside>

			{/* What to do after reading comes first: react, read on, then the discussion */}
			<BlogPostActions handleShare={() => setShowShare(true)} handleComment={goToComments} />
			<RelatedPosts current={{ link, tags, keywords }} />
			<PostNavigation link={link} />
			<CommentSection blogId={id} comments={comments} handleSubmitted={fetchBlogStats} />
		</div>
	);
}
