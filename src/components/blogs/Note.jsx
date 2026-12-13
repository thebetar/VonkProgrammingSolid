import { LightBulbSvg } from '@/components/Icons';

export default function Note({ text, children }) {
	return (
		<div role="note" class="my-6 flex gap-3 rounded-xl border border-line bg-surface px-4 py-3.5">
			<span class="shrink-0 pt-0.5 text-accent-text">
				<LightBulbSvg width="22" height="22" />
			</span>
			<div class="flex-1 text-[0.9375rem] leading-relaxed">{children || text}</div>
		</div>
	);
}
