import { createSignal, createEffect, onCleanup } from 'solid-js';

import Cookie from '@/components/general/Cookie';
import Subscribe from '@/components/general/Subscribe';
import Navbar from '@/components/general/Navbar';
import SkipLink from '@/components/general/SkipLink';
import Footer from '@/components/general/Footer';

export default function Layout({ slot }) {
	const [showCookie, setShowCookie] = createSignal(!localStorage.getItem('cookie-accept'));
	const [showSubscribe, setShowSubscribe] = createSignal(null);

	function openSubscribe() {
		setShowSubscribe(true);
		localStorage.setItem('subscribe-popup', new Date().getTime());
	}

	// Every page renders its own Layout, so remove the listener again when it unmounts
	document.body.addEventListener('open-subscribe', openSubscribe);
	onCleanup(() => document.body.removeEventListener('open-subscribe', openSubscribe));

	// Offer the subscribe popup at most once a year, and only after the cookie banner is answered
	createEffect(() => {
		if (showCookie() || localStorage.getItem('subscribed-email')) {
			return;
		}

		const lastClosed = localStorage.getItem('subscribe-popup');
		const oneYearAgo = new Date().getTime() - 365 * 24 * 60 * 60 * 1000;

		if (lastClosed && Number(lastClosed) >= oneYearAgo) {
			return;
		}

		const timer = setTimeout(() => setShowSubscribe(true), 10000);
		onCleanup(() => clearTimeout(timer));
	});

	return (
		<div class="md:pb-0 pb-16 min-h-screen flex flex-col">
			<SkipLink />
			<Navbar />

			<main id="main-content" tabindex="-1" class="container flex-1 w-full focus:outline-none">
				{showCookie() && <Cookie handleClose={() => setShowCookie(false)} />}
				{showSubscribe() && <Subscribe handleClose={() => setShowSubscribe(false)} />}

				{slot}
			</main>

			<Footer />
		</div>
	);
}
