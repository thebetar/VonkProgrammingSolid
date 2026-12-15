import Comment from '@/components/blogs/Comment';
import CommentList from '@/components/blogs/CommentList';

export default function CommentSection({ blogId, comments, handleSubmitted }) {
	return (
		<section
			id="post-comments"
			aria-labelledby="comments-title"
			class="max-w-[44rem] mx-auto mt-16 scroll-mt-8 xl:col-start-1 xl:w-full"
		>
			<h2 id="comments-title" class="font-bold tracking-tight text-heading text-2xl">
				Comments <span class="text-muted font-semibold tabular-nums">({comments().length})</span>
			</h2>
			<Comment blogId={blogId} handleSubmitted={handleSubmitted} />
			<CommentList comments={comments} />
		</section>
	);
}
