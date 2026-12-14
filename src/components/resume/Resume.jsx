import ResumeHeader from '@/components/resume/ResumeHeader';
import ResumeMain from '@/components/resume/ResumeMain';
import ResumeAside from '@/components/resume/ResumeAside';

// One A4 sheet (794px wide at 96 dpi); the print styles in index.css paginate the extended version
export default function Resume({ language, mode }) {
	return (
		<article
			id="resume"
			class="resume-page mx-auto w-[794px] min-h-[1123px] px-10 py-9 bg-paper text-ink shadow-2xl"
		>
			<ResumeHeader language={language} />
			<div class="mt-6 grid grid-cols-[minmax(0,1fr)_220px] gap-x-7">
				<ResumeMain language={language} mode={mode} />
				<ResumeAside language={language} mode={mode} />
			</div>
		</article>
	);
}
