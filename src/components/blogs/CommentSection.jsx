import Comment from '@/components/blogs/Comment';
import CommentList from '@/components/blogs/CommentList';

export default function CommentSection({ blogId, comments, handleSubmitted }) {
	return (
		<>
			{/* Same divider and spacing as above the related posts: full width, both grid columns on xl */}
			<div aria-hidden="true" class="mt-16 border-t border-line xl:col-span-2" />
			<section
				id="post-comments"
				aria-labelledby="comments-title"
				class="max-w-[44rem] mx-auto mt-12 scroll-mt-8 xl:col-start-1 xl:w-full"
			>
				<h2 id="comments-title" class="font-bold tracking-tight text-heading text-2xl">
					Comments <span class="text-muted font-semibold tabular-nums">({comments().length})</span>
				</h2>
				<Comment blogId={blogId} handleSubmitted={handleSubmitted} />
				<CommentList comments={comments} />
			</section>
		</>
	);
}
