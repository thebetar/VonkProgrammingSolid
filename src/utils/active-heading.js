// Calls handleChange with the id of the heading whose section is being read: the last heading
// that has scrolled past the top third of the screen. Returns a function that stops watching.
// A passive scroll listener, at most once per frame; an IntersectionObserver misses jumps (anchor
// links, the End key) that move a heading past the line without it ever crossing it.
export function watchActiveHeading(ids, handleChange) {
	const headings = ids.map(id => document.getElementById(id)).filter(Boolean);
	let frame = 0;

	if (headings.length === 0) {
		return () => {};
	}

	function update() {
		frame = 0;
		const line = window.innerHeight / 3;
		const passed = headings.filter(heading => heading.getBoundingClientRect().top <= line);
		handleChange(passed.length > 0 ? passed[passed.length - 1].id : null);
	}

	function schedule() {
		frame ||= requestAnimationFrame(update);
	}

	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule, { passive: true });
	update();

	return () => {
		window.removeEventListener('scroll', schedule);
		window.removeEventListener('resize', schedule);
		cancelAnimationFrame(frame);
	};
}
