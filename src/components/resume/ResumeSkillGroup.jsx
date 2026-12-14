import { For } from 'solid-js';

// One skill type; the current stack is set in bold
export default function ResumeSkillGroup({ label, skills, isCurrent }) {
	return (
		<div>
			<dt class="text-[11px] font-semibold text-muted">{label()}</dt>
			<dd class="mt-0.5 text-[11.5px] leading-snug text-ink">
				<For each={skills}>
					{(skill, index) => (
						<>
							<span class={isCurrent(skill) ? 'font-semibold' : ''}>{skill.title}</span>
							{index() < skills.length - 1 ? ', ' : ''}
						</>
					)}
				</For>
			</dd>
		</div>
	);
}
