import { resumeCertifications, resumeLanguages } from '@/data/resume';
import ResumeSkills from '@/components/resume/ResumeSkills';
import ResumeEducation from '@/components/resume/ResumeEducation';
import ResumeFacts from '@/components/resume/ResumeFacts';
import ResumeProjects from '@/components/resume/ResumeProjects';

// The narrow right column; its border runs down every printed page
export default function ResumeAside({ language, mode }) {
	const isExtended = () => mode() === 'extended';

	return (
		<aside class="min-w-0 flex flex-col gap-3.5 pl-5 border-l border-line">
			<ResumeSkills language={language} />
			<ResumeEducation language={language} isExtended={isExtended} />
			<ResumeFacts language={language} label="certifications" data={resumeCertifications} detail="year" />
			<ResumeFacts language={language} label="languages" data={resumeLanguages} detail="level" />
			<ResumeProjects language={language} isExtended={isExtended} />
		</aside>
	);
}
