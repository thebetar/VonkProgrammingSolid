import { resumeLanguageOptions, resumeModeOptions } from '@/data/resume';
import ResumeToggle from '@/components/resume/ResumeToggle';
import { primaryButton } from '@/components/general/buttons';
import { DownloadSvg } from '@/components/Icons';

export default function ResumeControls({ language, setLanguage, mode, setMode }) {
	return (
		<div class="flex flex-wrap justify-between items-center gap-3 mb-6 print:hidden max-w-[794px] mx-auto">
			<div class="flex flex-wrap gap-3">
				<ResumeToggle options={resumeLanguageOptions} value={language} setValue={setLanguage} />
				<ResumeToggle options={resumeModeOptions(language)} value={mode} setValue={setMode} />
			</div>

			<button class={primaryButton} onClick={() => window.print()} aria-label="Print or save the resume as PDF">
				<DownloadSvg width={16} height={16} />
				PDF
			</button>
		</div>
	);
}
