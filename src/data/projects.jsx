export const projects = [
	{
		title: 'Square of Iron',
		description: `
				Square of Iron is a pixel-art auto-battler that you play in the browser. You set your heroes in formation on a grid, press play and lead the battle by using their skills and giving orders. Heroes never pick a class, but earn one through the stats they train and the equipment they carry, across eleven chapters and 110 levels. It is built with TypeScript, Phaser and Solid.
			`,
		thumbnail: '/assets/images/projects/square-of-iron.webp',
		liveUrl: 'https://squareofiron.vonkprogramming.nl',
		language: 'typescript',
	},
	{
		title: 'Sentry Triage',
		description: `
				Sentry Triage scores Sentry issues as low, medium or high with a small local decision model in Ollama, using the new event and the recent history of the issue. High issues are sent to Slack right away and investigated by Claude Code with read-only access, while medium issues are collected into a daily digest. It is written in Python.
			`,
		thumbnail: '/assets/images/projects/sentry-triage.webp',
		language: 'python',
	},
	{
		title: 'De Otters Het Gooi',
		description: `
				A new website for De Otters Het Gooi, a swimming and water polo club in Bussum, built with Astro. It is still a work in progress.
			`,
		thumbnail: '/assets/images/projects/otters-website.webp',
		language: 'typescript',
	},
	{
		title: 'Couples app',
		description: `
				A small private web app for two, with a list of reasons, shared plans in a calendar and a chat. It is built with Vue and TypeScript and protected with a password.
			`,
		thumbnail: '/assets/images/projects/couples-app.webp',
		language: 'typescript',
	},
	{
		title: 'OpenTelemetry + Jaeger demo',
		description: `
				A small demo to understand how OpenTelemetry works with Jaeger. Two Express services, a shop and a payment service, run with Docker Compose, and Jaeger shows a whole request across both as a single trace.
			`,
		thumbnail: '/assets/images/projects/otel-jaeger-demo.webp',
		language: 'javascript',
	},
	{
		title: 'cve-mcp',
		description: `
				cve-mcp is an MCP server that finds recent vulnerabilities for the technologies you use, combining the NVD database and the GitHub Advisory Database. It is deliberately small and simple, as a way to learn how to build an MCP server from scratch.
			`,
		thumbnail: '/assets/images/projects/cve-mcp.webp',
		language: 'typescript',
	},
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
		title: 'decision-tagger',
		description: `
				decision-tagger tags text, such as a note, summary or transcript, with tags from your own list, using a local decision model in Ollama. The model writes no text: it answers one yes or no question per tag with a probability, and the most likely tags that pass a threshold are applied, which makes tagging fast and repeatable. It works as a command line tool and as a TypeScript library, and includes an evaluation script that I used to compare models on my own blog posts.
			`,
		thumbnail: '/assets/images/projects/decision-tagger.webp',
		githubUrl: 'https://github.com/thebetar/decision-tagger',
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
		title: 'steno-bot',
		description: `
				steno-bot is a Telegram bot that transcribes and summarises voice messages. It runs in Docker, so anywhere from a Raspberry Pi to a laptop or server. Send it a voice message, audio file or video note in English, Dutch or Polish, and it transcribes the audio locally with whisper.cpp, writes a summary with Claude and replies with both, and can also email them. Only Telegram users on an allow list can use it, and recordings wait in a queue so it handles one at a time. I wrote it in TypeScript for Node.js.
			`,
		thumbnail: '/assets/images/projects/steno-bot.webp',
		githubUrl: 'https://github.com/thebetar/steno-bot',
		language: 'typescript',
	},
	{
		title: 'Arduino Christmas Show 2026',
		description: `
				Arduino Christmas Show 2026 is a Christmas show on an Arduino Uno. Three beepers play four Christmas songs in three voices, six LEDs blink along with the notes of the tune, and a small OLED screen shows Christmas wishes in English, Polish and Dutch. Pressing the button starts the next song.
			`,
		thumbnail: '/assets/images/projects/arduino-christmas-show-2026.webp',
		githubUrl: 'https://github.com/thebetar/ArduinoChristmas2026',
		liveUrl: '/blogs/christmas-show-2026',
		language: 'C++',
	},
	{
		title: 'vonk-utils',
		description: `
				vonk-utils is a collection of small projects for exploring how specific concepts work, like compression, hashing, messaging and databases. Each project has its own repository and is included as a git submodule, from Turms Word Transcoder and Janus Zip to VonkHash and VonkDB. Most of them are written in Go, C or C++, and I wrote about the idea behind it in my blog Opening the Black Box.
			`,
		thumbnail: '/assets/images/projects/vonk-utils.webp',
		githubUrl: 'https://github.com/thebetar/vonk-utils',
		liveUrl: '/blogs/opening-the-black-box',
		language: 'go',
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
	{
		title: 'Mimir Cache',
		description: `
				Mimir Cache is an in-memory HTTP caching service written in Go. It sits in front of another service and returns cached responses until their time to live expires, only calling the service behind it when needed.
			`,
		thumbnail: '/assets/images/projects/mimir-cache.webp',
		githubUrl: 'https://github.com/thebetar/mimir-cache',
		language: 'go',
	},
	{
		title: 'Chronos Cron',
		description: `
				Chronos Cron is a simple cron job runner written in TypeScript. Instead of the classic cron syntax, jobs are described in a JSON file and can run every minute, hour, day, week, month or year.
			`,
		thumbnail: '/assets/images/projects/chronos-cron.webp',
		githubUrl: 'https://github.com/thebetar/chronos-cron',
		language: 'typescript',
	},
	{
		title: 'Janus Zip',
		description: `
				Janus Zip is a compression library I built in Go to explore how compression algorithms work. It uses Huffman coding to shrink the number of bits used for characters that occur more often.
			`,
		thumbnail: '/assets/images/projects/janus-zip.webp',
		githubUrl: 'https://github.com/thebetar/janus-zip',
		language: 'go',
	},
	{
		title: 'Pheme Protocol',
		description: `
				Pheme Protocol is a TCP-like protocol written in Go on top of UDP. It uses a three-way handshake and ensures delivery by waiting for an acknowledgement for every packet and resending it when none arrives.
			`,
		thumbnail: '/assets/images/projects/pheme-protocol.webp',
		githubUrl: 'https://github.com/thebetar/pheme-protocol',
		language: 'go',
	},
	{
		title: 'Kwik MQ',
		description: `
				Kwik MQ is a lightweight message queue service written in Go. It aims to be fast and flexible without requiring a lot of system resources, and can run as a single binary or with Docker.
			`,
		thumbnail: '/assets/images/projects/kwik-mq.webp',
		githubUrl: 'https://github.com/thebetar/kwik-mq',
		language: 'go',
	},
	{
		title: 'SparkTracker',
		description: `
				SparkTracker is a lightweight and anonymous event tracking library for the web. With a single script tag it tracks page loads, button clicks, form submits and scroll depth, using a random anonymous ID instead of personal data. It also powers the analytics of this website.
			`,
		thumbnail: '/assets/images/projects/spark-tracker.webp',
		githubUrl: 'https://github.com/thebetar/SparkTracker',
		language: 'javascript',
	},
	{
		title: 'GitBackup',
		description: `
				GitBackup is a minimal Docker Compose setup that mirrors all your GitHub repositories to a self-hosted Gitea instance. I run it on a Raspberry Pi 5 so I always have a copy of my code, even if I lose access to my GitHub account.
			`,
		thumbnail: '/assets/images/projects/git-backup.webp',
		githubUrl: 'https://github.com/thebetar/GitBackup',
		language: 'docker',
	},
	{
		title: 'Spectrum Sensing',
		description: `
				For my master's thesis I trained an AI model that predicts the occupancy of radio frequencies, making it easier to find a frequency with little interference, for instance for Wi-Fi in a crowded apartment block.
			`,
		thumbnail: '/assets/images/projects/spectrum-sensing-spectrogram.webp',
		githubUrl: 'https://github.com/thebetar/SpectrumSensing',
		liveUrl: '/blogs/spectrum-sensing-cognitive-radio',
		language: 'python',
	},
	{
		title: 'Vonk Wifi Scan',
		description: `
				Scan each WiFi channel using promiscuous mode to find the channel where the least packets are being sent. This can be used to find the best channel for your WiFi network.
			`,
		thumbnail: '/assets/images/projects/vonk-wifi-scan.webp',
		githubUrl: 'https://github.com/thebetar/VonkWifiScan',
		language: 'C++',
	},
	{
		title: 'VonkServer (home automation)',
		description: `
				With the VonkServer project I attempted to write my own simple web server using only C. I succeeded in this fairly quickly so I decided to find a good use case for it which became running it as the central hub for my home automation system. The web server runs on my raspberry pi while the sensors are read by an ESP32 which sends the data every 20 minutes to the web server.
			`,
		thumbnail: '/assets/images/projects/vonkserver-home-automation.webp',
		liveUrl: '/blogs/iot-hobby',
		language: 'C',
	},
	{
		title: 'ZenuNet',
		description: `
				ZenuNet is a project I started to create an easy way to create and configure neural networks making it accessible to everyone. It is a web application that was written using React.js and PHP.
			`,
		thumbnail: '/assets/images/projects/zenunet.webp',
		liveUrl: 'https://zenunet.nl/',
		language: 'javascript',
	},
	{
		title: 'VonkCountGame',
		description: `
				VonkCountGame is a simple game I made to practice my C++ skills. The game is a simple counting game where you have to count the number of objects on the screen. It is a simple game but it was a good exercise to practice my C++ skills.
			`,
		thumbnail: '/assets/images/projects/vonk-count-game.webp',
		githubUrl: 'https://github.com/thebetar/VonkCountGame',
		language: 'C++',
	},
	{
		title: 'VonkMaze',
		description: `
				VonkMaze is a simple game I made to practice my C++ skills. The game is a simple maze game where you have to find your way through the maze. It is a simple game but it was a good exercise to practice my C++ skills.
			`,
		thumbnail: '/assets/images/projects/vonk-maze.webp',
		githubUrl: 'https://github.com/thebetar/VonkMaze',
		language: 'C++',
	},
	{
		title: 'VonkEcrypt',
		description: `
				VonkEncrypt is a simple tool I created to practise both my skills in C++ and cryptography. The tool is a simple command line tool that can encrypt and decrypt files using a simple key. It is a simple tool but it was a good exercise to practice my C++ skills and learn more about cryptography.
			`,
		thumbnail: '/assets/images/projects/vonk-encrypt.webp',
		githubUrl: 'https://github.com/thebetar/VonkEncrypt',
		language: 'C++',
	},
	{
		title: 'VonkListTree',
		description: `
				VonkListTree is a simple tool I created to practise both my skills in C++ and data structures. The tool is a simple command line tool that can create a tree structure from the current directory, it's subdirectories and files. It is a simple tool but it was a good exercise to practice my C++ skills and learn more about data structures.
			`,
		thumbnail: '/assets/images/projects/vonk-list-tree.webp',
		githubUrl: 'https://github.com/thebetar/VonkListTree',
		language: 'C++',
	},
	{
		title: 'VonkDB',
		description: `
				VonkDB is a simple database I created to practise both my skills in C++ and databases. The database contains a simple table structure using CSV to store every table.
			`,
		thumbnail: '/assets/images/projects/vonk-db.webp',
		githubUrl: 'https://github.com/thebetar/VonkDB',
		language: 'C++',
	},
	{
		title: 'VonkHash',
		description: `
				VonkHash is a simple hash function I created to practise both my skills in C and cryptography. The hash function is a simple command line tool that can hash it's input and be used for checksums. It does not support a way to decrypt the hash.
			`,
		thumbnail: '/assets/images/projects/vonk-hash.webp',
		githubUrl: 'https://github.com/thebetar/VonkHash',
		language: 'C',
	},
	{
		title: 'ArduinoChristmas',
		description: `
				ArduinoChristmas was a project I created to practise my electrical engineering skills. I ordered a simple christmas tree that I had to solder myself and I added some extra addons like a small speaker and extra lights that would turn on based on a timer or button input.
			`,
		thumbnail: '/assets/images/projects/arduino-christmas.webp',
		githubUrl: 'https://github.com/thebetar/ArduinoChristmas',
		language: 'C',
	},
	{
		title: 'AssistAI',
		description: `
				AssistAI is a tool that I created that uses RAG to take context from the notes that exist in one's application. This will be the base of a note-taking app that I am working on that will integrate AI to quickly search your notes or create new notes based on quick scribbles from the user.
			`,
		thumbnail: '/assets/images/projects/assistai.webp',
		githubUrl: 'https://github.com/thebetar/AssistAI',
		language: 'python',
	},
	{
		title: 'VonkOS',
		description: `
				VonkOS is my portfolio website as a terminal in the browser. Instead of clicking through pages, you type commands like blog get latest, experience list or resume to read my blogs, experience, projects, skills and resume, and links like /blogs run the matching command. It also has a small JavaScript scratchpad. I built it with SolidJS, TypeScript and xterm.js.
			`,
		thumbnail: '/assets/images/projects/vonk-os.webp',
		githubUrl: 'https://github.com/thebetar/VonkOSSolid',
		liveUrl: 'https://os.vonkprogramming.nl',
		language: 'typescript',
	},
	{
		title: 'Portfolio website (Solid)',
		description: `
				This is my portfolio website that I created using SolidJS. It is a simple website that showcases my skills and projects. It is a simple website but it was a good exercise to practice my SolidJS skills and learn more about web development.
			`,
		thumbnail: '/assets/images/projects/vonkprogramming-solid.webp',
		githubUrl: 'https://github.com/thebetar/VonkProgrammingSolid',
		language: 'javascript',
	},
	{
		title: 'Portfolio website (Astro)',
		description: `
				This is my previous portfolio website that I created using Astro. It is a simple website that showcases my skills and projects. It is a simple website but it was a good exercise to practice my Astro skills and learn more about web development.
			`,
		thumbnail: '/assets/images/projects/vonkprogramming-astro.webp',
		githubUrl: 'https://github.com/thebetar/VonkProgrammingAstro',
		language: 'javascript',
	},
	{
		title: 'Encrypted replicated messaging',
		description: `
				Encrypted replicated messaging is a project I created to practise my skills in distributed systems and cryptography. The project is a simple command line tool that can send and receive messages between multiple nodes in a distributed system. The messages are encrypted using a simple key and can be decrypted by the recipient.
			`,
		thumbnail: '/assets/images/projects/encrypted-message-exchange.webp',
		githubUrl: 'https://github.com/thebetar/EncryptedMessageExchange',
		language: 'javascript',
	},
	{
		title: 'x86 assembly',
		description: `
				During my master's studies at Politechnika Warszawska, I had multiple exercises, a project and a test about x86 assembly. For this purpose I have grouped the exercises I made, the project and multiple exercises I made to practise my x86 assembly skills for the final test.
			`,
		thumbnail: '/assets/images/projects/x86-assembly.png',
		githubUrl: 'https://github.com/thebetar/x86-assembly',
		language: 'assembly',
	},
	{
		title: 'Risc-V assembly',
		description: `
				During my master's studies at Politechnika Warszawska, I had multiple exercises, a project and a test about Risc-V assembly. For this purpose I have grouped the exercises I made, the project and multiple exercises I made to practise my Risc-V assembly skills for the final test.
			`,
		thumbnail: '/assets/images/projects/risc-v-assembly.webp',
		githubUrl: 'https://github.com/thebetar/RISC-V-assembly',
		language: 'assembly',
	},
	// {
	// 	title: 'AssistAI',
	// 	thumbnail: '/assets/images/assistai.png',
	// 	githubUrl: 'https://github.com/thebetar/AssistAI',
	// },
	{
		title: 'Resilient hosting',
		description: `
				A simple docker compose setup which show cases the methodology to setup docker compose with replication and fail-safes for when a single container crashes.
			`,
		thumbnail: '/assets/images/projects/resilienthosting.webp',
		githubUrl: 'https://github.com/thebetar/ResillientHosting',
		language: 'docker',
	},
	{
		title: 'Advent of code',
		description: `
				Advent of code is a yearly coding challenge that I participate in. I have created a repository where I store my solutions to the challenges. The challenges are in Go and Python, but I also have some solutions in JavaScript.
			`,
		thumbnail: '/assets/images/projects/adventofcode.webp',
		githubUrl: 'https://github.com/thebetar/AdventOfCode',
		liveUrl: 'https://adventofcode.com/',
		language: 'go',
	},
	{
		title: 'Voice calculator',
		thumbnail: '/assets/images/projects/voicecalculator.webp',
		githubUrl: 'https://github.com/thebetar/IASRProject',
		language: 'python',
	},
	{
		title: 'ESlint custom rules',
		thumbnail: '/assets/images/projects/eslint.webp',
		githubUrl: 'https://github.com/thebetar/EslintCustomRules',
		language: 'javascript',
	},
	{
		title: 'Bun vs Node',
		thumbnail: '/assets/images/projects/bunvsnode.webp',
		githubUrl: 'https://github.com/thebetar/BunVsNode',
		language: 'javascript',
	},
	{
		title: 'Webserver Testing',
		description: `
				Webserver Testing compares the same basic web server in Go (Gin), JavaScript (Express) and Python (Flask). Every server reads a JSON file of Pokémon on each request, converts the legendary flag and returns the list as JSON. I made it when I picked up Go, to see how the languages compare under load with the oha load-testing tool.
			`,
		thumbnail: '/assets/images/projects/webserver-testing.webp',
		githubUrl: 'https://github.com/thebetar/WebserverTesting',
		language: 'go',
	},
	{
		title: 'FietsTracker',
		thumbnail: '/assets/images/projects/fietstrekker.webp',
		githubUrl: 'https://github.com/thebetar/fietsTracker',
		language: 'javascript',
	},
	{
		title: 'Klets',
		thumbnail: '/assets/images/projects/klets.webp',
		liveUrl: 'https://vonkprogramming.nl',
		language: 'javascript',
	},
	{
		title: 'Deet',
		thumbnail: '/assets/images/projects/deet.webp',
		liveUrl: 'https://play.google.com/store/apps/details?id=nl.vonkprogramming.deetcalendar',
		language: 'javascript',
	},
];
