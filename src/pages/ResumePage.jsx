import { createSignal } from 'solid-js';

import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import { resumeTranslations, resumePdfPath } from '@/data/resume';
import PageHeader from '@/components/general/PageHeader';
import { primaryButton } from '@/components/general/buttons';
import { DownloadSvg } from '@/components/Icons';

export default function ResumePage() {
	const [language, setLanguage] = createSignal('en');
	const [mode, setMode] = createSignal('compact');

	const t = () => resumeTranslations[language()];
	const pdfPath = () => resumePdfPath(language(), mode());

	const toggleClass = active =>
		[
			'flex-1 py-2 text-sm font-semibold rounded-full transition-colors cursor-pointer',
			active ? 'bg-heading text-paper' : 'text-muted hover:text-ink',
		].join(' ');

	const template = (
		<div>
			<SEO
				title="Resume"
				description="Resume of Lars Vonk — Full-Stack Engineer with nearly a decade of experience in JavaScript, Python, PHP, Go, AI integrations, and IoT."
				path="/resume"
				keywords={['resume', 'CV', 'full-stack engineer']}
			/>

			<PageHeader title={t().title} intro="Select a language and version, then download the resume as PDF." />

			<div class="flex flex-col gap-4 items-start">
				<div class="flex gap-1 p-1 w-full max-w-md rounded-full bg-ink/5 border border-line">
					<button
						class={toggleClass(language() === 'en')}
						onClick={() => setLanguage('en')}
						aria-label="English, switch to English"
						aria-pressed={language() === 'en'}
					>
						English
					</button>
					<button
						class={toggleClass(language() === 'nl')}
						onClick={() => setLanguage('nl')}
						aria-label="Nederlands, switch to Dutch"
						aria-pressed={language() === 'nl'}
					>
						Nederlands
					</button>
				</div>

				<div class="flex gap-1 p-1 w-full max-w-md rounded-full bg-ink/5 border border-line">
					<button
						class={toggleClass(mode() === 'compact')}
						onClick={() => setMode('compact')}
						aria-label={`${t().compact}, switch to the compact resume`}
						aria-pressed={mode() === 'compact'}
					>
						{t().compact}
					</button>
					<button
						class={toggleClass(mode() === 'extended')}
						onClick={() => setMode('extended')}
						aria-label={`${t().extended}, switch to the extended resume`}
						aria-pressed={mode() === 'extended'}
					>
						{t().extended}
					</button>
				</div>

				<a
					href={pdfPath()}
					download={`resume_${language()}_${mode()}.pdf`}
					class={`${primaryButton} w-full max-w-md`}
					aria-label={t().download}
				>
					<DownloadSvg width={16} height={16} />
					{t().download}
				</a>

				<embed
					src={pdfPath()}
					type="application/pdf"
					class="mt-6 w-full max-w-[794px] h-[min(70vh,900px)] rounded-xl border border-line shadow-2xl"
				/>
			</div>
		</div>
	);

	return <Layout slot={template} />;
}
