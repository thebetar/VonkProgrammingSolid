// Shared class lists for the two button styles, so links and buttons look the same everywhere
const base = [
	'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full',
	'text-sm font-semibold transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed',
];

export const primaryButton = [...base, 'text-white bg-spark hover:brightness-110'].join(' ');

export const secondaryButton = [...base, 'text-ink border border-line bg-surface hover:border-muted'].join(' ');
