import { createSignal, createEffect } from 'solid-js';

import { MoonSvg, SunSvg } from '@/components/Icons';
import { iconButtonClass } from '@/components/general/IconLink';

// Matches --paper in index.css, so the browser chrome blends with the page
const themeColors = { light: '#f7f8fb', dark: '#0b1120' };

function initialTheme() {
	const stored = localStorage.getItem('theme');

	if (stored) {
		return stored;
	}

	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
	const [theme, setTheme] = createSignal(initialTheme());

	createEffect(() => {
		document.documentElement.setAttribute('data-theme', theme());
		document.querySelector('[name="theme-color"]').content = themeColors[theme()];
	});

	function toggleTheme() {
		const next = theme() === 'dark' ? 'light' : 'dark';
		localStorage.setItem('theme', next);
		setTheme(next);
	}

	return (
		<button
			id="theme-button"
			class={iconButtonClass}
			aria-label={theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			onClick={toggleTheme}
		>
			{theme() === 'dark' ? <SunSvg /> : <MoonSvg />}
		</button>
	);
}
