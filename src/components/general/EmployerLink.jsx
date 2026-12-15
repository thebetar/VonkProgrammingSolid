import { info } from '@/data/info';

// The employer next to the job title (hero, resume header): it keeps the heading's colour and
// size and only shows an underline on hover or keyboard focus
export default function EmployerLink() {
	return (
		<a
			href={info.employerUrl}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`Visit ${info.jobDescription2}'s website`}
			class="underline-offset-4 decoration-1 hover:underline focus-visible:underline"
		>
			{info.jobDescription2}
		</a>
	);
}
