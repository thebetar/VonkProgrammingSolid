import { resumeTranslations } from '@/data/resume';

// A titled block of the resume; `label` is a key of resumeTranslations
export default function ResumeSection({ language, label, children }) {
	return (
		<section>
			<h2 class="mb-2 text-[15px] font-bold tracking-tight text-heading">
				{resumeTranslations[language()][label]}
			</h2>
			{children}
		</section>
	);
}
