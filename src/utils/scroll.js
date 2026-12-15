// Scrolls an element into view; the CSS reduced-motion rule does not cover scrolling started from
// JavaScript, so this checks the preference itself
export function scrollToElement(element) {
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	element?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}
