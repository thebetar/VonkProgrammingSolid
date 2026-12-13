import { For } from 'solid-js';

import { blogs } from '@/data/featured-blog-previews';
import BlogCard from '@/components/blogs/BlogCard';
import HomeSection from '@/components/homepage/HomeSection';

export default function BlogsPreview() {
	return (
		<HomeSection id="blogs" title="Blog" link="/blogs" linkLabel="See all blogs">
			<For each={blogs.slice(0, 4)}>{blog => <BlogCard blog={blog} />}</For>
		</HomeSection>
	);
}
