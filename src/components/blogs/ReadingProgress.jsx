// A thin bar at the top that fills while the post is read. It is driven by CSS (a scroll-driven
// animation on the post's view timeline, see .reading-progress in index.css): no scroll listener,
// no layout shift. Browsers without scroll-driven animations, and visitors who ask for reduced
// motion, simply do not get the bar.
export default function ReadingProgress() {
	return <div aria-hidden="true" class="reading-progress fixed inset-x-0 top-0 z-40 h-[3px] bg-accent" />;
}
