export default function HeroPhoto() {
	return (
		<img
			src="/assets/images/lars-vonk-800.webp"
			srcset="/assets/images/lars-vonk-400.webp 400w, /assets/images/lars-vonk-800.webp 800w"
			sizes="(min-width: 1024px) 20rem, (min-width: 768px) 17rem, 9rem"
			width="800"
			height="1000"
			alt="Portrait of Lars Vonk"
			fetchpriority="high"
			class="order-first md:order-last w-36 md:w-full aspect-[4/5] object-cover rounded-xl bg-[#808080]"
		/>
	);
}
