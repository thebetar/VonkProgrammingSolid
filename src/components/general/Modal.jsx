import { CloseSvg } from '@/components/Icons';

export default function Modal({ id, label, handleClose, children }) {
	return (
		<div
			id={id}
			role="dialog"
			aria-modal="true"
			aria-label={label}
			class="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#0b1120]/60 backdrop-blur-sm"
		>
			<div class="relative w-full md:max-w-[440px] p-6 md:p-8 rounded-2xl bg-surface border border-line text-ink shadow-2xl">
				<button
					id={`${id}-close-button`}
					class="absolute top-3 right-3 size-9 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
					aria-label="Close"
					onClick={handleClose}
				>
					<CloseSvg />
				</button>
				{children}
			</div>
		</div>
	);
}
