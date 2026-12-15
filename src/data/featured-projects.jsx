export const projects = [
	{
		title: 'Fyndyr',
		description: `
				Fyndyr is an Android app that helps you find your friends in any crowd, even without signal. Hold up a giant flashing sign, chat with your group over Bluetooth without internet or an account, and follow a compass that points straight at your friend. It is built with Ionic, React and Capacitor and is available on the Google Play Store.
			`,
		thumbnail: '/assets/images/projects/fyndyr-showcase.webp',
		liveUrl: 'https://play.google.com/store/apps/details?id=nl.vonkprogramming.fyndyr',
		language: 'typescript',
	},
	{
		title: 'Hive MCP Demo',
		description: `
				Hive MCP Demo shows how an AI agent can use a federated GraphQL API through the Model Context Protocol (MCP). It is a small web shop with products, reviews and orders subgraphs behind Hive Gateway, where every tool the agent can call is just a GraphQL operation with an @mcpTool directive. The agent logs in as you with OAuth, and the gateway checks the token and only passes your user id on to the subgraphs. I wrote it in TypeScript on Bun, and it runs with Docker Compose.
			`,
		thumbnail: '/assets/images/projects/hive-mcp-demo.webp',
		githubUrl: 'https://github.com/thebetar/hive-mcp-demo',
		language: 'typescript',
	},
	{
		title: 'Turms Word Transcoder',
		description: `
				Turms Word Transcoder is a small word encoder and decoder that I wrote in Go to understand how word embeddings like Word2Vec work. A tiny neural network learns to predict the next word, and in doing so learns a set of numbers for every word, so that words used in the same way get similar numbers. It is trained on Homer's Iliad and Odyssey, where Achilles ends up closest to Priam, Agamemnon and Patroclus.
			`,
		thumbnail: '/assets/images/projects/turms-word-transcoder.webp',
		githubUrl: 'https://github.com/thebetar/turms-word-transcoder',
		language: 'go',
	},
	{
		title: 'Nabu',
		description: `
				Nabu is a small CLI for sending messages to other devices on your local network. It scans the networks you choose for other peers every minute and lets you chat with them directly, without a central server or internet connection. It is written in TypeScript and runs on Bun without any runtime dependencies.
			`,
		thumbnail: '/assets/images/projects/nabu-local-messaging.webp',
		githubUrl: 'https://github.com/thebetar/nabu-local-messaging',
		language: 'typescript',
	},
	{
		title: 'Abeona Proxy',
		description: `
				Abeona Proxy is a reverse proxy with load balancing that I wrote in TypeScript to understand how tools like Nginx route traffic. Routes are configured in JSON and can spread requests over multiple services using round robin, weighted round robin or IP hash strategies.
			`,
		thumbnail: '/assets/images/projects/abeona-proxy.webp',
		githubUrl: 'https://github.com/thebetar/abeona-proxy',
		language: 'typescript',
	},
];
