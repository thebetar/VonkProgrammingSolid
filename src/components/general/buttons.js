// Shared class lists for the button styles, so links and buttons look the same everywhere
const base = [
	'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md',
	'text-sm font-semibold transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed',
];

export const primaryButton = [...base, 'text-white bg-accent hover:brightness-110 active:brightness-95'].join(' ');

export const secondaryButton = [...base, 'text-ink border border-line bg-surface hover:border-muted'].join(' ');

// For buttons on a `surface` background (cards), where the secondary button would blend in
export const outlineButton = [
	...base,
	'text-ink border border-line bg-paper hover:border-accent hover:text-accent-text active:bg-surface',
].join(' ');
