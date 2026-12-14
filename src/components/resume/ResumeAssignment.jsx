import ResumeEntryHeading from '@/components/resume/ResumeEntryHeading';
import { entryText } from '@/components/resume/entry-text';

// An assignment done for a consultancy, shown as a tinted card inside that role
export default function ResumeAssignment({ item, isExtended }) {
	return (
		<li class="resume-keep rounded-lg bg-surface px-3 py-2">
			<ResumeEntryHeading item={item} small={true} />
			<p class="mt-0.5 text-[12px] leading-[1.45] text-muted">{entryText(item, isExtended())}</p>
		</li>
	);
}
