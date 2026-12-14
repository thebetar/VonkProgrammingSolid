import Layout from '@/layouts/Layout';
import SEO from '@/components/general/SEO';

import AllSkills from '@/components/skills/AllSkills';

export default function SkillsPage() {
	const template = (
		<div>
			<SEO
				title="Skills"
				description="Technical skills of Lars Vonk: TypeScript, JavaScript, Python, Next.js, GraphQL, Node.js, Laravel, Django, SQL, Docker, AWS, AI and more."
				path="/skills"
				keywords={['skills', 'typescript', 'javascript', 'python', 'next.js', 'graphql', 'docker', 'aws', 'AI']}
			/>

			<AllSkills />
		</div>
	);

	return <Layout slot={template} />;
}
