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
		thumbnail: '/assets/images/projects/hive-mcp-demo-flow.webp',
		githubUrl: 'https://github.com/thebetar/hive-mcp-demo',
		language: 'typescript',
	},
	{
		title: 'steno-bot',
		description: `
				steno-bot is a Telegram bot that transcribes and summarises voice messages. It runs in Docker, so anywhere from a Raspberry Pi to a laptop or server. Send it a voice message, audio file or video note in English, Dutch or Polish, and it transcribes the audio locally with whisper.cpp, writes a summary with Claude and replies with both, and can also email them. Only Telegram users on an allow list can use it, and recordings wait in a queue so it handles one at a time. I wrote it in TypeScript for Node.js.
			`,
		thumbnail: '/assets/images/projects/steno-bot-flow.webp',
		githubUrl: 'https://github.com/thebetar/steno-bot',
		language: 'typescript',
	},
	{
		title: 'vonk-utils',
		description: `
				vonk-utils is a collection of small projects for exploring how specific concepts work, like compression, hashing, messaging and databases. Each project has its own repository and is included as a git submodule, from Turms Word Transcoder and Janus Zip to VonkHash and VonkDB. Most of them are written in Go, C or C++, and I wrote about the idea behind it in my blog Opening the Black Box.
			`,
		thumbnail: '/assets/images/projects/vonk-utils-flow.webp',
		githubUrl: 'https://github.com/thebetar/vonk-utils',
		liveUrl: '/blogs/opening-the-black-box',
		language: 'go',
	},
];
