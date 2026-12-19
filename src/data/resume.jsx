import { experience } from '@/data/experience';
import { SkillType } from '@/data/skills';

const getExperience = name => {
	const e = experience.find(x => x.name === name);
	return { name: e.name, title: e.title, skills: e.skills, link: e.link };
};

// The role I'm in now; its skills are shown first and in bold on the resume
export const currentStack = experience.find(x => x.endDate === 'Now')?.skills ?? [];

export const resumeTranslations = {
	en: {
		title: 'Resume',
		summary: 'Summary',
		experience: 'Experience',
		education: 'Education',
		certifications: 'Certifications',
		skills: 'Skills',
		languages: 'Languages',
		projects: 'Side projects',
		contact: 'Contact',
		download: 'Download PDF',
		present: 'Present',
		compact: 'Compact',
		extended: 'Extended',
		skillGroups: {
			[SkillType.PROGRAMMING_LANGUAGE]: 'Programming',
			[SkillType.FRAMEWORK]: 'Frameworks',
			[SkillType.DATABASE]: 'Databases',
			[SkillType.INFRASTRUCTURE]: 'Cloud & infrastructure',
			[SkillType.TOOL]: 'Tools',
		},
		summaryText: [
			`Full-stack engineer at Lab Digital with nearly a decade of experience, from enterprises like ING, SVB and SPAR to small startups. I started on the frontend (Vue, React, Lit, Angular), moved to the backend in three years as a freelancer (Laravel, Django, Express.js) and now build with Next.js, GraphQL and Fastify on AWS.`,
		],
		extendedSummaryText: [
			`Full-stack engineer at Lab Digital with nearly a decade of experience, from large enterprises like ING, SVB and SPAR to small startups. I mostly work with TypeScript and Python.`,
			`I started on the frontend, where I made a point of becoming framework agnostic with Vue, React, Lit and Angular. During three years as a freelancer I moved towards the backend with Laravel, Django and Express.js, and at Lab Digital I now build with Next.js, GraphQL and Fastify.`,
			`I hold the AWS Certified Developer - Associate certification and have worked with Azure, CI/CD pipelines and data engineering with SQL, Pandas and PySpark. I value code quality and test with Jest, Vitest, Pytest and Cypress.`,
			`Outside of work I rebuild tools to understand how they work under the hood, such as a reverse proxy, a message queue and a word-embedding model in Go and TypeScript, and I build AI tooling with MCP. I write about what I learn on my blog at vonkprogramming.nl.`,
		],
	},
	nl: {
		title: 'CV',
		summary: 'Samenvatting',
		experience: 'Werkervaring',
		education: 'Opleiding',
		certifications: 'Certificeringen',
		skills: 'Vaardigheden',
		languages: 'Talen',
		projects: 'Eigen projecten',
		contact: 'Contact',
		download: 'Download PDF',
		present: 'Heden',
		compact: 'Compact',
		extended: 'Uitgebreid',
		skillGroups: {
			[SkillType.PROGRAMMING_LANGUAGE]: 'Programmeertalen',
			[SkillType.FRAMEWORK]: 'Frameworks',
			[SkillType.DATABASE]: 'Databases',
			[SkillType.INFRASTRUCTURE]: 'Cloud & infrastructuur',
			[SkillType.TOOL]: 'Tools',
		},
		summaryText: [
			`Full-stack engineer bij Lab Digital met bijna tien jaar ervaring, van ING, SVB en SPAR tot kleine startups. Begonnen in de frontend (Vue, React, Lit, Angular), in drie jaar als freelancer opgeschoven naar de backend (Laravel, Django, Express.js) en nu bouw ik met Next.js, GraphQL en Fastify op AWS.`,
		],
		extendedSummaryText: [
			`Full-stack engineer bij Lab Digital met bijna tien jaar ervaring, van grote organisaties als ING, SVB en SPAR tot kleine startups. Ik werk vooral met TypeScript en Python.`,
			`Ik ben begonnen in de frontend, waar ik bewust framework-agnostisch werd met Vue, React, Lit en Angular. In drie jaar als freelancer schoof ik op naar de backend met Laravel, Django en Express.js, en bij Lab Digital bouw ik nu met Next.js, GraphQL en Fastify.`,
			`Ik heb het AWS Certified Developer - Associate-certificaat en ervaring met Azure, CI/CD-pipelines en data engineering met SQL, Pandas en PySpark. Ik hecht waarde aan codekwaliteit en test met Jest, Vitest, Pytest en Cypress.`,
			`Buiten mijn werk bouw ik tools na om te begrijpen hoe ze onder de motorkap werken, zoals een reverse proxy, een message queue en een word-embedding-model in Go en TypeScript, en bouw ik AI-tooling met MCP. Wat ik leer, schrijf ik op in blogs op vonkprogramming.nl.`,
		],
	},
};

// `parent` nests an assignment under the consultancy it was done for
export const resumeExperience = {
	en: [
		{
			...getExperience('Lab Digital'),
			startDate: 'Oct 2026',
			endDate: 'Present',
			description:
				"Building projects for Lab Digital's customers, responsible for their technical development and implementation.",
			extendedDescription: `
				As a senior full stack engineer at Lab Digital I work on various projects for Lab Digital's customers.
				I use Next.js, GraphQL, Fastify, TypeScript, Node.js and AWS to build these projects.
				Within this role I am responsible for the technical development of these customer projects and how they are implemented.
			`,
		},
		{
			...getExperience('Mikrocloud'),
			startDate: 'Jul 2025',
			endDate: 'Oct 2026',
			description:
				'Lead developer of an SD-WAN platform for Mikrotik routers (Laravel on AWS Lambda, Nuxt.js, SQS microservices), owning its architecture and infrastructure.',
			extendedDescription: `
				As the lead developer at Mikrocloud I was responsible for the technical decisions and infrastructure of an SD-WAN platform that helps users manage Mikrotik RouterOS devices.
				The backend was built with Laravel on AWS Lambda (via Laravel Vapor) using a microservices architecture with SQS for inter-service communication, and the frontend with Nuxt.js.
				I also wrote scripts in the RouterOS scripting language to configure routers remotely.
				Within this role I was responsible for the technical development of the platform, its architecture and infrastructure.
			`,
		},
		{
			...getExperience('WISEPIM'),
			startDate: 'Oct 2024',
			endDate: 'Oct 2026',
			description:
				'Frontend and backend of an AI-driven PIM that enriches product catalogues so products are easier to find and sell.',
			extendedDescription: `
				As a full stack developer at WISEPIM I worked on both the frontend and the backend of their PIM.
				WISEPIM is an AI company that improves product data. The PIM enriches catalogs so products are easier to find, search, and sell, and publishes that content to shops and marketplaces.
				The platform was built with Next.js and Django.
				Within this role I was responsible for the technical development of the frontend and the backend and how they were implemented.
			`,
		},
		{
			...getExperience('Webshopimporter'),
			startDate: 'Sep 2024',
			endDate: 'Oct 2026',
			description:
				'Led the app that syncs supplier data to e-commerce platforms: its architecture, mapping large supplier datasets and the Docker hosting.',
			extendedDescription: `
				As the lead developer at Webshopimporter I managed the entire application that synchronises supplier data to different e-commerce platforms. The platform uses CodeIgniter and Laravel. I also managed the hosting on a Linux server with Docker.
				A large part of the work was complex data mapping. Supplier data arrived in many different structures, and I had to map those large datasets onto the product models of the e-commerce platforms so the catalogues stayed in sync.
				Within this role I made the architectural decisions for the application and was responsible for how those mappings and the rest of the platform were implemented.
			`,
		},
		{
			...getExperience('Swiftsync'),
			startDate: 'Sep 2024',
			endDate: 'Oct 2026',
			extendedOnly: true,
			description:
				'Built custom software for clients with Django, NiceGUI, Playwright and Pandas, including a CCVShop management dashboard, a configurable web scraping dashboard and a Wintree product synchronisation tool.',
			extendedDescription: `
				As a full-stack developer at Swiftsync I worked on various software solutions based on client requirements.
				I used various frameworks, including Django, NiceGUI, Playwright, Pandas, Gemini's API and more.
				I built a data management dashboard in NiceGUI that provides an easier interface for managing CCVShop product data, and a web scraping dashboard using Django and Playwright for highly configurable data extraction from websites.
				I also developed a product synchronisation tool between Wintree, a management system in the Dutch horticultural industry, and various e-commerce platforms, handling not only product data but also stock levels, customer groups and tier pricing.
				Within this role I was responsible for the technical development of these tools and how they were implemented.
			`,
		},
		{
			...getExperience('Chary Solutions'),
			startDate: 'Jul 2024',
			endDate: 'Oct 2026',
			description:
				"Marketing integrations for platforms Klaviyo doesn't support, via Google Tag Manager and APIs, and internal automations with Gemini.",
			extendedDescription: `
				As the senior developer at Chary Solutions I handled the technical development of marketing integrations between various platforms that are not supported by Klaviyo out of the box.
				I used Google Tag Manager for custom tracking cookies for actions on websites and used the APIs of various companies to collect the required data and integrate it into Klaviyo.
				I also built internal automations, scripts and tools that streamline business processes and reduce manual work for the marketing team, including integrating Gemini's API to automatically categorise data.
				Within this role I was responsible for the technical development of these integrations and internal automations and how they were implemented.
			`,
		},
		{
			...getExperience('SPAR'),
			startDate: 'Jun 2024',
			endDate: 'Dec 2024',
			description:
				'Parsed and mapped big data for a major Dutch retail chain with Azure Data Factory, Databricks, Pandas and PySpark.',
			extendedDescription: `
				As a data engineer at SPAR Nederland I worked on data challenges for one of the Netherlands' largest retail chains, with a focus on parsing and mapping big data as efficiently as possible.
				I used Azure Data Factory, Azure Databricks and Azure SQL Database to manage and process large datasets.
				I used Pandas to efficiently shape data into the right form, and PySpark to split workloads into batches across multiple instances.
				Within this role I was responsible for the technical development of these data challenges and how they were implemented as a team member. For this I had to use my skills for working with big data and my knowledge of Azure's data services to solve the complex problems SPAR faced.
			`,
		},
		{
			...getExperience('Quintor'),
			startDate: 'Oct 2020',
			endDate: 'Oct 2023',
			description:
				'Started as a trainee at this IT consultancy, learned code quality and testing from senior consultants and gave knowledge sessions.',
			extendedDescription: `
				At Quintor, an IT consultancy, I started with a traineeship and later became an IT Consultant. Over my three years here, I completed assignments at SVB and ING.
				During my time at the company, I learned a lot from more experienced consultants about high code quality, development pipelines, and deep testing strategies. I also shared my own knowledge by giving knowledge sessions.
				The role focused on working in a framework-agnostic manner, teaching me to quickly adapt to different technologies and understand the entire application stack.
			`,
		},
		{
			...getExperience('ING'),
			parent: 'Quintor',
			startDate: 'Apr 2022',
			endDate: 'Sep 2023',
			description:
				'Banking interfaces with Lit web components, CI/CD and custom ESLint rules; as product owner, made every deadline.',
			extendedDescription: `
				As a full-stack developer and product owner at ING I worked on banking interfaces built with Lit web components, focusing on code quality by writing custom ESLint rules enforced across the team and driving unit testing standards with Jest.
				I managed Azure DevOps CI/CD pipelines for reliable deployments.
				In my role as product owner I focused on setting realistic expectations and preventing stakeholder misalignment.
				What the team said they could handle was what got planned, not more.
				This approach meant we made every deadline and kept both the team and stakeholders aligned throughout the project.
			`,
		},
		{
			...getExperience('SVB'),
			parent: 'Quintor',
			startDate: 'Apr 2021',
			endDate: 'Apr 2022',
			description:
				'A dashboard that served as a translation layer between legacy AngularJS and Angular, with Jasmine and Jenkins.',
			extendedDescription: `
				At SVB (Sociale Verzekeringsbank), a major Dutch government agency, I worked on a platform that translated raw data into an advanced frontend dashboard, as a translation layer between the legacy application and the new frontend.
				I used AngularJS for the legacy application and Angular for the new frontend, Jasmine for testing the code, and also worked with Jenkins for CI/CD pipelines.
			`,
		},
		{
			...getExperience('MedWeb'),
			startDate: 'Sep 2019',
			endDate: 'Aug 2020',
			extendedOnly: true,
			description:
				'Started as an intern and became a Software Developer on scheduling software for hospitals, with HCL Notes, LotusScript, Vue.js and Chart.js dashboards.',
			extendedDescription: `
				At MedWeb, my first full-time role, I started as an intern and later became a Software Developer. I worked on advanced scheduling software focused on the medical field, primarily used by hospitals.
				Within this role I worked with HCL Notes, which is a document-oriented database, using LotusScript as the backend language and Vue.js as the frontend language, along with Chart.js to create various data dashboards for scheduling insights.
				I was responsible for the technical development of this platform and how it was implemented, transforming large datasets from HCL Notes into clear, readable graphs.
			`,
		},
	],
	nl: [
		{
			...getExperience('Lab Digital'),
			startDate: 'Okt 2026',
			endDate: 'Heden',
			description:
				'Bouw projecten voor de klanten van Lab Digital en ben verantwoordelijk voor de technische ontwikkeling en implementatie.',
			extendedDescription: `
				Als senior full stack engineer bij Lab Digital werk ik aan verschillende projecten voor de klanten van Lab Digital.
				Hierbij gebruik ik Next.js, GraphQL, Fastify, TypeScript, Node.js en AWS.
				Binnen deze rol ben ik verantwoordelijk voor de technische ontwikkeling van deze klantprojecten en hoe deze geïmplementeerd worden.
			`,
		},
		{
			...getExperience('Mikrocloud'),
			startDate: 'Jul 2025',
			endDate: 'Okt 2026',
			description:
				'Lead developer van een SD-WAN-platform voor Mikrotik-routers (Laravel op AWS Lambda, Nuxt.js, SQS-microservices), verantwoordelijk voor architectuur en infrastructuur.',
			extendedDescription: `
				Als lead developer bij Mikrocloud was ik verantwoordelijk voor de technische beslissingen en de infrastructuur van een SD-WAN-platform dat gebruikers helpt om Mikrotik RouterOS-apparaten te beheren.
				De backend was gebouwd met Laravel op AWS Lambda (via Laravel Vapor) met een microservices-architectuur, via SQS voor communicatie tussen services, en de frontend met Nuxt.js.
				Ik schreef ook scripts in de RouterOS-scripttaal om routers op afstand te configureren.
				Binnen deze rol was ik verantwoordelijk voor de technische ontwikkeling van het platform, de architectuur en de infrastructuur.
			`,
		},
		{
			...getExperience('WISEPIM'),
			startDate: 'Okt 2024',
			endDate: 'Okt 2026',
			description:
				'Frontend en backend van een AI-gedreven PIM die productcatalogi verrijkt, zodat producten beter vindbaar en verkoopbaar zijn.',
			extendedDescription: `
				Als full stack developer bij WISEPIM werkte ik aan zowel de frontend als de backend van hun PIM.
				WISEPIM is een AI-bedrijf dat productdata verbetert. De PIM verrijkt catalogi zodat producten beter vindbaar, doorzoekbaar en verkoopbaar zijn, en publiceert die content naar webshops en marktplaatsen.
				Het platform was gebouwd met Next.js en Django.
				Binnen deze rol was ik verantwoordelijk voor de technische ontwikkeling van de frontend en de backend en hoe deze geïmplementeerd werden.
			`,
		},
		{
			...getExperience('Webshopimporter'),
			startDate: 'Sep 2024',
			endDate: 'Okt 2026',
			description:
				'Leidde de app die leveranciersdata synchroniseert naar webshops: architectuur, mapping van grote leveranciersdatasets en de Docker-hosting.',
			extendedDescription: `
				Als lead developer bij Webshopimporter beheerde ik de volledige applicatie die leveranciersdata synchroniseert naar verschillende e-commerce platformen. Het platform gebruikt CodeIgniter en Laravel. Ook beheerde ik de hosting op een Linux-server met Docker.
				Een groot deel van het werk was complexe datamapping. Leveranciersdata kwam binnen in veel verschillende structuren, en ik moest die grote datasets mappen op de productmodellen van de e-commerce platformen zodat de catalogi synchroon bleven.
				Binnen deze rol nam ik de architectuurbeslissingen voor de applicatie en was ik verantwoordelijk voor hoe die mappings en de rest van het platform geïmplementeerd werden.
			`,
		},
		{
			...getExperience('Swiftsync'),
			startDate: 'Sep 2024',
			endDate: 'Okt 2026',
			extendedOnly: true,
			description:
				'Bouwde maatwerksoftware voor klanten met Django, NiceGUI, Playwright en Pandas, waaronder een CCVShop-beheerdashboard, een configureerbaar web scraping dashboard en een Wintree-productsynchronisatietool.',
			extendedDescription: `
				Als full-stack developer bij Swiftsync werkte ik aan verschillende softwareoplossingen op basis van klantwensen.
				Hierbij gebruikte ik verschillende frameworks, waaronder Django, NiceGUI, Playwright, Pandas, Gemini's API en meer.
				Ik heb een databeheerdashboard gebouwd in NiceGUI dat een eenvoudiger interface biedt voor het beheren van CCVShop-productdata, en een web scraping dashboard met Django en Playwright voor uiterst configureerbare data-extractie van websites.
				Daarnaast heb ik een productsynchronisatietool ontwikkeld tussen Wintree, een beheersysteem in de Nederlandse sierteeltsector, en diverse e-commerce platformen, voor niet alleen productdata maar ook voorraadniveaus, klantgroepen en staffelprijzen.
				Binnen deze rol was ik verantwoordelijk voor de technische ontwikkeling van deze tools en hoe deze geïmplementeerd werden.
			`,
		},
		{
			...getExperience('Chary Solutions'),
			startDate: 'Jul 2024',
			endDate: 'Okt 2026',
			description:
				"Marketingintegraties voor platformen zonder Klaviyo-koppeling, via Google Tag Manager en API's, en interne automatiseringen met Gemini.",
			extendedDescription: `
				Als senior developer bij Chary Solutions zorgde ik voor de technische ontwikkeling van marketingintegraties tussen verschillende platformen die niet ondersteund worden vanuit Klaviyo.
				Hierbij maakte ik gebruik van Google Tag Manager voor custom tracking cookies voor handelingen op de website en gebruikte ik de API's van verschillende bedrijven om de benodigde data te verzamelen en te integreren in Klaviyo.
				Daarnaast bouwde ik interne automatiseringen, scripts en tools die de bedrijfsprocessen stroomlijnen en handmatig werk voor het marketingteam verminderen, waaronder het integreren van Gemini's API om data automatisch te categoriseren.
				Binnen deze rol was ik verantwoordelijk voor de technische ontwikkeling van deze integraties en interne automatiseringen en hoe deze geïmplementeerd werden.
			`,
		},
		{
			...getExperience('SPAR'),
			startDate: 'Jun 2024',
			endDate: 'Dec 2024',
			description:
				'Parste en mapte big data voor een grote Nederlandse retailketen met Azure Data Factory, Databricks, Pandas en PySpark.',
			extendedDescription: `
				Als data engineer bij SPAR Nederland werkte ik aan datavraagstukken voor een van de grootste retailketens van Nederland, met focus op het zo efficiënt mogelijk parsen en mappen van big data.
				Ik gebruikte Azure Data Factory, Azure Databricks en Azure SQL Database om grote datasets te beheren en verwerken.
				Hierbij gebruikte ik Pandas om efficiënt data in de juiste vorm te krijgen, en PySpark om werklasten in batches over meerdere instanties te verdelen.
				Binnen deze rol was ik als teamlid verantwoordelijk voor de technische ontwikkeling van deze datavraagstukken en hoe deze geïmplementeerd werden. Hiervoor zette ik mijn ervaring met big data en mijn kennis van Azure's data services in om de complexe problemen van SPAR op te lossen.
			`,
		},
		{
			...getExperience('Quintor'),
			startDate: 'Okt 2020',
			endDate: 'Okt 2023',
			description:
				'Begon als trainee bij deze IT-consultancy, leerde codekwaliteit en testen van ervaren consultants en gaf kennissessies.',
			extendedDescription: `
				Bij Quintor, een IT-consultancy, begon ik met een traineeship en werd ik later IT Consultant. In de drie jaar dat ik hier werkte, heb ik opdrachten uitgevoerd bij de SVB en ING.
				Tijdens mijn traineeship en verdere tijd bij het bedrijf heb ik enorm veel geleerd van meer ervaren consultants over hoge codekwaliteit, development pipelines en uitgebreide teststrategieën. Ook heb ik mijn eigen kennis gedeeld door het geven van kennissessies.
				De rol richtte zich op framework-agnostisch werken, waardoor ik me snel kon aanpassen aan verschillende technologieën en de volledige applicatiestack leerde begrijpen.
			`,
		},
		{
			...getExperience('ING'),
			parent: 'Quintor',
			startDate: 'Apr 2022',
			endDate: 'Sep 2023',
			description:
				'Bankinterfaces met Lit web components, CI/CD en custom ESLint-regels; haalde als product owner elke deadline.',
			extendedDescription: `
				Als full-stack developer en product owner bij ING werkte ik aan bankinterfaces gebouwd met Lit web components, met focus op codekwaliteit door het schrijven van custom ESLint-regels die teambreed werden afgedwongen en het aansturen van unit testing-standaarden met Jest.
				Ik beheerde Azure DevOps CI/CD-pipelines voor betrouwbare deployments.
				Binnen mijn rol als product owner richtte ik mij op het stellen van realistische verwachtingen en het voorkomen van misafstemming met stakeholders.
				Wat het team aangaf aan te kunnen was wat werd ingepland, niet meer.
				Deze aanpak zorgde ervoor dat we elke deadline haalden en zowel het team als de stakeholders gedurende het hele project op één lijn bleven.
			`,
		},
		{
			...getExperience('SVB'),
			parent: 'Quintor',
			startDate: 'Apr 2021',
			endDate: 'Apr 2022',
			description:
				'Een dashboard als vertaallaag tussen legacy AngularJS en Angular, met Jasmine en Jenkins.',
			extendedDescription: `
				Bij de SVB (Sociale Verzekeringsbank), een grote Nederlandse overheidsinstantie, werkte ik aan een platform dat ruwe data vertaalde naar een geavanceerd frontend dashboard, als vertaallaag tussen de legacy-applicatie en de nieuwe frontend.
				Ik gebruikte AngularJS voor de legacy-applicatie en Angular voor de nieuwe frontend, Jasmine voor het testen van de code, en werkte met Jenkins voor de CI/CD-pipelines.
			`,
		},
		{
			...getExperience('MedWeb'),
			startDate: 'Sep 2019',
			endDate: 'Aug 2020',
			extendedOnly: true,
			description:
				'Begon als stagiair en werd daarna Software Developer aan planningssoftware voor ziekenhuizen, met HCL Notes, LotusScript, Vue.js en dashboards in Chart.js.',
			extendedDescription: `
				Bij MedWeb, mijn eerste fulltime rol, begon ik als stagiair en daarna als Software Developer. Ik werkte aan geavanceerde planningssoftware gericht op de medische sector, voornamelijk voor ziekenhuizen.
				Binnen deze rol werkte ik met HCL Notes, wat een document-oriented database is, met LotusScript als backend taal en Vue.js als frontend taal, en Chart.js om verschillende data dashboards te maken voor planningsinzichten.
				Ik was verantwoordelijk voor de technische ontwikkeling van dit platform en hoe dit geïmplementeerd werd, waarbij ik grote datasets uit HCL Notes transformeerde naar overzichtelijke grafieken.
			`,
		},
	],
};

export const resumeEducation = {
	en: [
		{
			name: 'MSc Computer Systems and Networks',
			institution: 'Warsaw University of Technology',
			startDate: '2023',
			endDate: '2025',
			description: 'Thesis on Spectrum Sensing using Cognitive Radio (5/5). GPA: 4.55/5.',
		},
		{
			name: 'BSc Software Engineering',
			institution: 'Windesheim Flevoland',
			startDate: '2016',
			endDate: '2020',
			description: 'HBO-ICT with a minor in entrepreneurship.',
		},
	],
	nl: [
		{
			name: 'MSc Computersystemen en Netwerken',
			institution: 'Technische Universiteit Warschau',
			startDate: '2023',
			endDate: '2025',
			description: 'Scriptie over Spectrum Sensing met Cognitive Radio (5/5). GPA: 4,55/5.',
		},
		{
			name: 'BSc Software Engineering',
			institution: 'Windesheim Flevoland',
			startDate: '2016',
			endDate: '2020',
			description: 'HBO-ICT met een minor in ondernemerschap.',
		},
	],
};

// Options for the language and version switches on /resume and /resume-pdf
export const resumeLanguageOptions = () => [
	{ value: 'en', label: 'English', ariaLabel: 'English, switch to English' },
	{ value: 'nl', label: 'Nederlands', ariaLabel: 'Nederlands, switch to Dutch' },
];

export const resumeModeOptions = language => () => {
	const t = resumeTranslations[language()];
	return [
		{ value: 'compact', label: t.compact, ariaLabel: `${t.compact}, switch to the compact resume` },
		{ value: 'extended', label: t.extended, ariaLabel: `${t.extended}, switch to the extended resume` },
	];
};

export function resumePdfPath(language, mode) {
	return `/assets/pdf/resume_${language}_${mode}.pdf`;
}

export const resumeCertifications = {
	en: [
		{ name: 'Apollo Graph Developer - Professional', year: '2026' },
		{ name: 'AWS Certified Developer - Associate', year: '2026' },
		{ name: 'Certified Scrum Master', year: '2022' },
		{ name: 'AWS Cloud Practitioner', year: '2021' },
		{ name: 'Cambridge English: C1', year: '2016' },
	],
	nl: [
		{ name: 'Apollo Graph Developer - Professional', year: '2026' },
		{ name: 'AWS Certified Developer - Associate', year: '2026' },
		{ name: 'Gecertificeerd Scrum Master', year: '2022' },
		{ name: 'AWS Cloud Practitioner', year: '2021' },
		{ name: 'Cambridge English: C1', year: '2016' },
	],
};

export const resumeLanguages = {
	en: [
		{ name: 'Dutch', level: 'C2' },
		{ name: 'English', level: 'C1' },
	],
	nl: [
		{ name: 'Nederlands', level: 'C2' },
		{ name: 'Engels', level: 'C1' },
	],
};

const projectLinks = {
	fyndyr: 'https://play.google.com/store/apps/details?id=nl.vonkprogramming.fyndyr',
	steno: 'https://github.com/thebetar/steno-bot',
	hive: 'https://github.com/thebetar/hive-mcp-demo',
	utils: 'https://github.com/thebetar/vonk-utils',
};

export const resumeProjects = {
	en: [
		{
			name: 'Fyndyr',
			kind: 'Android app',
			link: projectLinks.fyndyr,
			linkLabel: 'Google Play',
			description:
				'Android app to find your friends in a crowd without signal, with Bluetooth chat and a compass. Ionic, React, Capacitor.',
		},
		{
			name: 'steno-bot',
			kind: 'AI bot',
			link: projectLinks.steno,
			linkLabel: 'github.com/thebetar/steno-bot',
			description:
				'Telegram bot that transcribes voice messages with whisper.cpp and summarises them with Claude. Runs in Docker on a Pi, laptop or server.',
		},
		{
			name: 'hive-mcp-demo',
			kind: 'GraphQL + MCP',
			link: projectLinks.hive,
			linkLabel: 'github.com/thebetar/hive-mcp-demo',
			description:
				'GraphQL federation behind the Hive Gateway MCP plugin: an AI agent uses a web shop through MCP tools with OAuth.',
		},
		{
			name: 'vonk-utils',
			kind: 'Go, TypeScript',
			link: projectLinks.utils,
			linkLabel: 'github.com/thebetar/vonk-utils',
			description:
				'A reverse proxy, HTTP cache, message queue, TCP-like protocol and word embeddings, built in Go and TypeScript to learn how they work.',
		},
	],
	nl: [
		{
			name: 'Fyndyr',
			kind: 'Android-app',
			link: projectLinks.fyndyr,
			linkLabel: 'Google Play',
			description:
				'Android-app om je vrienden te vinden in een menigte zonder bereik, met Bluetooth-chat en een kompas. Ionic, React, Capacitor.',
		},
		{
			name: 'steno-bot',
			kind: 'AI-bot',
			link: projectLinks.steno,
			linkLabel: 'github.com/thebetar/steno-bot',
			description:
				'Telegram-bot die spraakberichten transcribeert met whisper.cpp en samenvat met Claude. Draait in Docker op een Pi, laptop of server.',
		},
		{
			name: 'hive-mcp-demo',
			kind: 'GraphQL + MCP',
			link: projectLinks.hive,
			linkLabel: 'github.com/thebetar/hive-mcp-demo',
			description:
				'GraphQL-federatie achter de MCP-plugin van Hive Gateway: een AI-agent gebruikt een webshop via MCP-tools met OAuth.',
		},
		{
			name: 'vonk-utils',
			kind: 'Go, TypeScript',
			link: projectLinks.utils,
			linkLabel: 'github.com/thebetar/vonk-utils',
			description:
				'Een reverse proxy, HTTP-cache, message queue, TCP-achtig protocol en word embeddings, gebouwd in Go en TypeScript om te leren hoe ze werken.',
		},
	],
};
