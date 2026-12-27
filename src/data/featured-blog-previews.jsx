import { BlogTags } from '@/data/blog-tags';

export const blogs = [
	{
		id: 40,
		title: 'Learning a language with AI: turning one hour of Polish a week into a full course 🗣️',
		description: `
			I take one hour of Polish lessons per week, where I used to have three, so on its own I do not make a lot of progress. To get more out of it I built a small workflow around the lesson: I record it with OBS, transcribe it locally with Whisper and let Claude summarise it. Claude then turns those notes into the next town of a game that I use to practise, and I ask it questions about the words and grammar I find hard. It does not replace the lesson, but it makes that one hour feel like a full course.
		`,
		keywords: ['language learning', 'polish', 'ai', 'claude', 'whisper', 'transcription', 'game', 'gamification', 'artifacts', 'learning', 'group lessons', 'obs'],
		tags: [BlogTags.Education, BlogTags.Innovation, BlogTags.Productivity],
		date: '2026-12-20',
		link: '/blogs/learning-languages-with-ai',
	},
	{
		id: 39,
		title: 'Electronics made easy: building a Christmas show with Claude 🎄',
		description: `
			For my yearly Christmas project with microcontrollers I built a Christmas show on an Arduino Uno, together with Claude. I came up with the ideas, and the agent drew the wiring diagram, wrote all the code and answered every question I had, like how you actually choose a resistor. In this blog I explain how easy and fun this made it, and why I think anyone can now build projects like this and learn about electronics along the way.
		`,
		keywords: ['arduino', 'christmas', 'ai agents', 'agentic coding', 'claude', 'microcontrollers', 'iot', 'hobby', 'electronics for beginners', 'music', 'electronics'],
		tags: [BlogTags.Development, BlogTags.Innovation, BlogTags.Lifestyle],
		date: '2026-12-13',
		link: '/blogs/christmas-show-2026',
	},
	{
		id: 38,
		title: 'Supercharging your AI using MCP tools 🔌',
		description: `
			Most of us already use AI every day, but we are often still the ones copying messages, user stories and notes into a chat window and writing long prompts to explain the situation. The Model Context Protocol (MCP) changes this by connecting your AI agent directly to the tools where your work lives. In this blog I explain what MCP is, how it connects your e-mail, task board and meetings to your agent, what work is left for us and what to be careful with.
		`,
		keywords: [
			'ai',
			'mcp',
			'model context protocol',
			'ai agents',
			'productivity',
			'automation',
		],
		tags: [BlogTags.Development, BlogTags.Innovation, BlogTags.Productivity],
		date: '2026-11-11',
		link: '/blogs/mcp-tools',
	},
	{
		id: 37,
		title: 'Opening the Black Box 📦',
		description: `
			Understanding concepts like TCP, messaging queues, and encryption on a conceptual level is often enough for day-to-day work. But once you try to recreate them yourself, you quickly realise how much more ingenious these tools really are. In this blog, I share what I've learned by opening the black box and building my own versions of the fundamentals we use every day.
		`,
		keywords: [
			'side projects',
			'programming',
			'learning',
			'messaging queue',
			'encryption',
			'databases',
		],
		tags: [BlogTags.Development, BlogTags.Education],
		date: '2026-07-30',
		link: '/blogs/opening-the-black-box',
	},
	{
		id: 36,
		title: 'What is a good password? 🔒',
		description: `
			Passwords are the key to your online identity and data. In this blog, I will explain what makes a good password, why using just one password is risky, and how a password manager can help you stay secure in an increasingly dangerous online world.
		`,
		keywords: ['passwords', 'security', 'hacking', 'password manager'],
		tags: [BlogTags.Education, BlogTags.Guide],
		date: '2026-05-21',
		link: '/blogs/password-policy',
	},
];

export default blogs;
