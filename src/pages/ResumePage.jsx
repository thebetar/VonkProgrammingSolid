import { createSignal } from 'solid-js';

import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';
import {
	resumeTranslations,
	resumePdfPath,
	resumeLanguageOptions,
	resumeModeOptions,
} from '@/data/resume';
import PageHeader from '@/components/general/PageHeader';
import ResumeToggle from '@/components/resume/ResumeToggle';
import { primaryButton } from '@/components/general/buttons';
import { DownloadSvg } from '@/components/Icons';

export default function ResumePage() {
	const [language, setLanguage] = createSignal('en');
	const [mode, setMode] = createSignal('compact');

	const t = () => resumeTranslations[language()];
	const pdfPath = () => resumePdfPath(language(), mode());

	const template = (
		<div>
			<SEO
				title="Resume"
				description="Resume of Lars Vonk — Full-Stack Engineer at Lab Digital with nearly a decade of experience in TypeScript, Python, Next.js, GraphQL and AWS."
				path="/resume"
				keywords={['resume', 'CV', 'full-stack engineer']}
			/>

			<PageHeader title={t().title} intro="Select a language and version, then download the resume as PDF." />

			<div class="flex flex-col gap-4 items-start">
				<ResumeToggle options={resumeLanguageOptions} value={language} setValue={setLanguage} class="w-full max-w-md" />
				<ResumeToggle options={resumeModeOptions(language)} value={mode} setValue={setMode} class="w-full max-w-md" />

				<a
					href={pdfPath()}
					download={`resume_${language()}_${mode()}.pdf`}
					class={`${primaryButton} w-full max-w-md`}
					aria-label={t().download}
				>
					<DownloadSvg width={16} height={16} />
					{t().download}
				</a>

				{/* the viewer's own toolbar and thumbnails are hidden: the page fills the frame like a sheet of paper */}
				<embed
					src={`${pdfPath()}#toolbar=0&navpanes=0&view=FitH`}
					type="application/pdf"
					class="mt-6 w-full max-w-[794px] h-[min(80vh,1123px)] rounded-xl border border-line shadow-2xl"
				/>
			</div>
		</div>
	);

	return <Layout slot={template} />;
}
