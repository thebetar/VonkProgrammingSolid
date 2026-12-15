import { createEffect, createSignal, Show } from 'solid-js';

import Share from '@/components/blogs/Share';
import Comment from '@/components/blogs/Comment';
import TagList from '@/components/blogs/TagList';
import BackLink from '@/components/general/BackLink';
import BlogPostMeta from '@/components/blogs/BlogPostMeta';
import CommentList from '@/components/blogs/CommentList';
import RelatedPosts from '@/components/blogs/RelatedPosts';
import BlogPostActions from '@/components/blogs/BlogPostActions';

// Each post's content is its own chunk, so a post only downloads its own text
const contentLoaders = Object.fromEntries(
	Object.entries(import.meta.glob('@/data/blog-content/*.jsx')).map(([file, load]) => [
		file.split('/').pop().replace('.jsx', ''),
		load,
	]),
);

export default function BlogPost({ id, title, date, tags, keywords, link }) {
	const [content, setContent] = createSignal(null);
	contentLoaders[link.split('/').pop()]?.().then(module => setContent(() => module.content));

	const [viewCount, setViewCount] = createSignal(1);
	const [comments, setComments] = createSignal([]);

	const [showShare, setShowShare] = createSignal(false);
	const [showComment, setShowComment] = createSignal(false);

	async function fetchBlogStats() {
		try {
			const response = await fetch(`/scripts/blog.php?id=${id}`);
			const data = await response.json();

			if (!data.blog || !data.comments) {
				console.error('Invalid response from blog.php:', data);
				setViewCount(1);
				return;
			}

			setViewCount(data.blog.views);

			// Newest comments first
			const sorted = [...data.comments].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
			setComments(sorted);
		} catch (error) {
			console.error(error);
		}
	}

	createEffect(() => {
		document.querySelector('title').textContent = `VonkProgramming - ${title}`;
		document.querySelector('meta[name="keywords"]').content = keywords.join(', ');

		fetchBlogStats();
	});

	async function closeComment() {
		await fetchBlogStats();
		setShowComment(false);
	}

	return (
		<>
			{showShare() && <Share handleClose={() => setShowShare(false)} />}
			<div id="blog_id" class="hidden">
				{id}
			</div>

			<header class="max-w-[44rem] mx-auto pt-6 md:pt-12">
				<BackLink href="/blogs" label="See all blogs" emoji="📚" />
				<h1 class="mt-5 font-bold tracking-tight text-heading text-4xl md:text-5xl leading-[1.1]">{title}</h1>
				<BlogPostMeta
					date={date}
					viewCount={viewCount}
					commentCount={() => comments().length}
					handleShare={() => setShowShare(true)}
				/>
				<div class="mt-3">
					<TagList tags={tags} />
				</div>
			</header>

			<div class="blog-post max-w-[44rem] mx-auto mt-10" classList={{ 'min-h-screen': !content() }}>
				<Show when={content()}>{content()()}</Show>
			</div>

			<Show
				when={showComment()}
				fallback={<BlogPostActions handleShare={() => setShowShare(true)} handleComment={() => setShowComment(true)} />}
			>
				<Comment blogId={id} handleClose={closeComment} />
			</Show>
			<CommentList comments={comments} />
			<RelatedPosts current={{ link, tags, keywords }} />
		</>
	);
}
