// The /now page: what I'm working on at the moment. Update `updated` when you change the items,
// it is shown on the page and used as the page's lastmod in the sitemap.
// Plain strings only (no JSX): the sitemap and pre-render scripts read this file in Node.
export const now = {
	updated: '2026-12-15',
	items: [
		{
			title: 'Hive MCP Demo',
			description:
				'I am building a small demo of how an AI agent can use a federated GraphQL API through the Model Context Protocol (MCP): a web shop with products, reviews and orders subgraphs behind Hive Gateway.',
			link: 'https://github.com/thebetar/hive-mcp-demo',
			linkLabel: 'View the code on GitHub',
		},
		{
			title: 'A Christmas show on an Arduino',
			description:
				'My yearly Christmas project with microcontrollers: a show on an Arduino Uno with LEDs, beepers and a small screen, built together with Claude.',
			link: '/blogs/christmas-show-2026',
			linkLabel: 'Read the blog about it',
		},
		{
			title: 'Turms Word Transcoder',
			description: 'A small word encoder and decoder in Go, to understand how word embeddings like Word2Vec work.',
			link: 'https://github.com/thebetar/turms-word-transcoder',
			linkLabel: 'View the code on GitHub',
		},
		{
			title: 'This website',
			description:
				'Adding a search and tag filter to the blog, related posts, an RSS feed and pre-rendered pages for search engines and link previews.',
			link: '/projects',
			linkLabel: 'See my other projects',
		},
		{
			title: 'Writing',
			description: 'Writing blogs about the things I build and learn, lately about AI agents and MCP.',
			link: '/blogs',
			linkLabel: 'Read the blogs',
		},
	],
};
