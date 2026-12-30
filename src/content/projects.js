import closetic from "../images/projects/closetic.webp";
import codeity from "../images/projects/codeity.webp";
import collat from "../images/projects/collat.webp";
import copernican from "../images/projects/copernican.webp";
import dashboard from "../images/projects/dashboard.webp";
import datcaptures from "../images/projects/datcaptures.webp";
import defimentum from "../images/projects/defimentum.webp";
import dropmint from "../images/projects/dropmint.webp";
import getlinked from "../images/projects/getlinked.webp";
import hypertrove from "../images/projects/hypertrove.webp";
import outlook from "../images/projects/outlook.webp";
import adacubator from "../images/projects/adacubator.webp";
import avera from "../images/projects/avera.webp";
import eaglesight from "../images/projects/eaglesight.webp";
import locus from "../images/projects/locus.webp";
import enzo from "../images/projects/enzo.webp";
import whisperer from "../images/projects/whisperer.webp";
import watchway from "../images/projects/watchway.webp";
import softplayer from "../images/projects/softplayer.webp";
import streamlab from "../images/projects/streamlab.webp";
import solidify from "../images/projects/solidify.webp";

/**
 * Project demos live on subdomains of the production domain. This is pinned
 * rather than read from window.location so the links stay correct on
 * localhost, on preview deploys, and anywhere else the site is served.
 */
const host = "deniyi.link";

export const disciplines = [
	{ id: "all", label: "All" },
	{ id: "or", label: "Optimisation & simulation" },
	{ id: "ai", label: "Applied AI & agents" },
	{ id: "platform", label: "Platforms" },
	{ id: "web3", label: "Web3" },
];

/**
 * `image: null` renders a drafting placeholder rather than a wrong screenshot.
 * Drop a WebP into src/images/projects/ and import it above to fill one in.
 */
export const selected = [
	{
		id: "solidify",
		name: "Solidify",
		kind: "Engineering machines in 3D and VR",
		discipline: "or",
		year: "2026",
		image: solidify,
		video: {
			youtubeId: "guURp0dNtBA",
			title: "Solidify: engineering machines in 3D and VR demo",
		},
		summary:
			"An engineering platform where machines run on their own physics. 95 hand-built rigs across 16 systems, from a four-stroke diesel and a synchromesh gearbox to a whole tractor at work, can be cut open at any angle, taken apart and run, with every reading computed by the rig itself. Create in 3D turns a description or a photo into a working model: Gemini plans the parts and how each is held, the app assembles them by relation rather than by coordinates, and checks the result before anyone sees it, turning the mechanism through a cycle to catch parts that collide or come loose. Any lab or model opens in a Quest headset through WebXR, on the table at hand size or beside you at real size. Models save to .slfy, an open format with a public specification and schema.",
		method: [
			{ label: "Coverage", value: "95 working rigs across 16 engineering systems" },
			{
				label: "Generation",
				value: "Gemini plans then builds; parts placed by relation, not coordinates",
			},
			{
				label: "Verification",
				value: "Every part held, moves freely through a cycle, loads act the right way",
			},
			{ label: "Headset", value: "WebXR on Quest: table or real size, worked by hand" },
			{ label: "Physics", value: "Typed engineering formulas under 1,400+ tests" },
			{ label: "Open format", value: ".slfy: specification, JSON Schema and examples" },
		],
		stack: [
			"TypeScript",
			"React Three Fiber",
			"WebXR",
			"Gemini on Vertex AI",
			"Hono on Cloud Run",
			"Firestore",
		],
		// UTM tags let Solidify's Google Analytics credit visits to this site;
		// the outbound links use rel=noreferrer, which hides the referrer otherwise.
		// The app's repository is not public; the product, the demo and the open format are.
		links: [
			{ label: "Live", href: "https://solidify.studio/?utm_source=deniyi.link&utm_medium=referral&utm_campaign=portfolio" },
			{ label: "Demo video", href: "https://youtu.be/guURp0dNtBA" },
			{ label: "Format", href: "https://slfy.solidify.studio" },
			{ label: "Format code", href: "https://github.com/HectorGitt/slfy" },
		],
	},
	{
		id: "haven",
		name: "Haven",
		kind: "Offline spray diary & safe-harvest calculator",
		discipline: "ai",
		year: "2026",
		image: null,
		video: {
			youtubeId: "H6RgN9teuVY",
			title: "Haven: offline spray diary and safe-harvest dates demo",
		},
		summary:
			"An offline-first spray diary built for smallholder farmers and agricultural co-ops working in low-connectivity dead zones. Farmers log chemical applications by voice, plain text or a photograph of the bottle — including foreign-language packaging — and the app splits tank mixes into structured records. Gemini Nano handles quick notes on-device with no signal, while Cloud Gemini via Firebase AI Logic parses harder tank mixes and bottle labels once connectivity returns. The model only parses the note; deterministic TypeScript computes every pre-harvest interval and worker re-entry date from verified pesticide label tables, flags repeated active ingredients, and publishes a crate QR code buyers can scan with no app or sign-in.",
		method: [
			{
				label: "Hybrid AI",
				value: "On-device Gemini Nano offline; Cloud Gemini via Firebase AI Logic on sync",
			},
			{
				label: "Safety rules",
				value: "Deterministic PHI and worker re-entry dates from verified label tables",
			},
			{
				label: "Offline sync",
				value: "PWA with IndexedDB write queue that reconciles on reconnect",
			},
			{
				label: "Traceability",
				value: "Public QR crate passport showing harvest clearance and spray history",
			},
			{
				label: "Field context",
				value: "Live Google Weather forecasts and colour-coded satellite plot maps",
			},
		],
		stack: [
			"TypeScript",
			"React",
			"Vite",
			"PWA",
			"Gemini Nano",
			"Firebase AI Logic",
			"Firestore",
		],
		links: [
			{ label: "Live", href: "https://haven-spray-diary.web.app/" },
			{ label: "Demo video", href: "https://youtu.be/H6RgN9teuVY" },
			{
				label: "Devpost",
				href: "https://devpost.com/software/haven-offline-spray-diary-safe-harvest-dates",
			},
		],
	},
	{
		id: "batchguard",
		name: "BatchGuard",
		kind: "AI food safety & SHE agent for dairy plants",
		discipline: "ai",
		year: "2026",
		image: null,
		video: {
			youtubeId: "_up04iU7wos",
			title: "BatchGuard: an AI food safety agent for dairy plants in Jira",
		},
		summary:
			"An assignable Atlassian Rovo agent built in Jira for dairy plant food safety and Safety, Health & Environment compliance, shaped by real cold-store power outages and pasteuriser deviations on the plant floor. When assigned a deviation work item, BatchGuard traces every affected lot, runs a deterministic warming model to estimate pallet temperatures from storage position, and recommends dispositions — release, hold for QA, reprocess, destroy or recall for dispatched stock. It routes high-risk recovery jobs such as generator lockout/tagout only to certified on-shift technicians, flags recurring 90-day infrastructure faults, estimates stock loss and effluent load, and pauses behind a human-in-the-loop gate until the QA manager explicitly confirms before writing any Jira change.",
		method: [
			{
				label: "Platform",
				value: "Atlassian Rovo agent and Forge app backed by Cloud Run",
			},
			{
				label: "Thermal model",
				value: "Deterministic pallet warming estimates by cold-store position",
			},
			{
				label: "Safeguard",
				value: "Human-in-the-loop confirmation gate before any Jira state write",
			},
			{
				label: "Dispatch",
				value: "Routes lockout/tagout and restart tasks to certified on-shift staff",
			},
			{
				label: "Impact",
				value: "Estimates held stock value, recall exposure and effluent waste load",
			},
		],
		stack: [
			"TypeScript",
			"Atlassian Forge",
			"Atlassian Rovo",
			"Express",
			"Docker",
			"Cloud Run",
		],
		links: [
			{ label: "Demo video", href: "https://youtu.be/_up04iU7wos" },
			{ label: "Devpost", href: "https://devpost.com/software/batchguard" },
		],
	},
	{
		id: "eaglesight",
		name: "EagleSight",
		kind: "Fleet logistics & diagnostics engine",
		discipline: "or",
		year: "2025",
		image: eaglesight,
		summary:
			"A scheduling engine for the Tractor-on-the-Go ecosystem. It solves vehicle routing problems with time windows using linear and mixed-integer programming to minimise fuel cost, then runs a second, physical model on top: a fluid-mechanics diagnostic that correlates live location against telemetry to predict engine breakdown before it strands a machine mid-operation.",
		method: [
			{ label: "Formulation", value: "VRPTW as MIP, solved with Google OR-Tools" },
			{
				label: "Constraints",
				value: "Road distances, time windows and shift capacity",
			},
			{ label: "Diagnostic", value: "Fluid-mechanics model over real-time telemetry" },
			{ label: "Reports", value: "Fuel estimate, schedule efficiency, active conflicts" },
		],
		stack: ["Python", "OR-Tools", "MIP", "Telemetry", "FastAPI"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/eagle-fleet-command" },
			{ label: "Live", href: "https://eaglesight.deniyi.link/" },
			{
				label: "Write-up",
				href: "https://medium.com/@deniyi_dev/building-eaglesight-a-next-gen-fleet-management-system-c29aa3b5ba80",
			},
		],
	},
	{
		id: "locus",
		name: "Locus",
		kind: "Distributed multi-agent routing system",
		discipline: "ai",
		year: "2025",
		image: locus,
		summary:
			"A distributed AI system built on Google's Agent Development Kit. One orchestrator delegates to seven specialised agents — navigator, weather, environmental hazards, language, explorer, search and wardrobe — each holding a single competence, so a plan is assembled from independent judgements rather than one model guessing at everything. Built as a demonstration that autonomous dispatch decomposes cleanly.",
		method: [
			{ label: "Topology", value: "Seven specialised agents under one orchestrator" },
			{ label: "Framework", value: "Google Agent Development Kit" },
			{
				label: "Agents",
				value: "navigator, weather, env_hazards, language, explorer, search, wardrobe",
			},
			{
				label: "Services",
				value: "Directions, Maps, Places, Weather, Air Quality, Translate, Custom Search, Cloud SQL",
			},
		],
		stack: ["Python", "Google ADK", "Multi-agent", "Cloud Run"],
		// The Cloud Run deployment returns 503; the Live link is pulled until the
		// service is back rather than sending readers to an error page.
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/Locus" },
			{
				label: "Write-up",
				href: "https://medium.com/@deniyi_dev/building-locus-a-multi-agent-ai-travel-assistant-from-scratch-53fb89125ba7",
			},
		],
	},
	{
		id: "copernican",
		name: "Copernican",
		kind: "Solar system & Earth simulator",
		discipline: "or",
		year: "2025",
		image: copernican,
		summary:
			"An interactive 3D simulation of the solar system that integrates orbital mechanics for planetary motion and sunlight dynamics, then overlays live natural-hazard events pulled from NASA's EONET API onto the Earth model. Scientific accuracy and browser performance held against each other.",
		method: [
			{ label: "Physics", value: "Keplerian orbital integration, sunlight dynamics" },
			{ label: "Live data", value: "NASA EONET natural event feed" },
			{ label: "Renderer", value: "Three.js over Vite" },
		],
		stack: ["Three.js", "JavaScript", "Vite", "NASA EONET"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/copernican" },
			{ label: "Live", href: `https://copernican.${host}` },
			{
				label: "Write-up",
				href: "https://medium.com/@deniyi_dev/building-the-copernican-solar-system-and-earth-simulator-with-live-nasa-eonet-data-e46798b97923",
			},
		],
	},
	{
		id: "glance-glamour",
		name: "Glance & Glamour",
		kind: "Virtual try-on with image-to-3D avatars",
		discipline: "ai",
		year: "2025",
		image: avera,
		summary:
			"A try-on platform that turns an uploaded photograph into a 3D body avatar before any garment goes on it. The preview is a real mesh the wearer can orbit rather than a rendered turntable, checked against fit measurements first. I built the platform and its onboarding, and the serving layer underneath: TripoSG — an open image-to-3D rectified-flow model — put behind a FastAPI inference API and containerised on a PyTorch CUDA image for GPU deployment.",
		method: [
			{ label: "Generation", value: "TripoSG image-to-3D, served behind FastAPI" },
			{ label: "Runtime", value: "CUDA container for GPU inference" },
			{ label: "Interface", value: "React Three Fiber mesh viewer with orbit control" },
		],
		stack: [
			"TypeScript",
			"React Three Fiber",
			"three.js",
			"FastAPI",
			"TripoSG",
			"CUDA",
		],
		links: [
			{ label: "Frontend", href: "https://github.com/HectorGitt/glance-glamour" },
			{ label: "Backend", href: "https://github.com/HectorGitt/avera-backend" },
			{ label: "3D service", href: "https://github.com/HectorGitt/avera" },
		],
	},
	{
		id: "enzo",
		name: "Enzo",
		kind: "Zero-touch career copilot",
		discipline: "ai",
		year: "2025",
		image: enzo,
		summary:
			"A career management platform that ingests GitHub webhooks in real time and keeps a resume and portfolio current without being asked. An agentic RAG system on Gemini 2.5 Flash reads commit history and applies semantic filtering to separate low-impact noise from work that is actually worth claiming. It answers questions over that history in conversation, and publishes the result as a profile page with the highlights already written up.",
		method: [
			{ label: "Trigger", value: "Real-time GitHub webhook ingestion" },
			{ label: "Reasoning", value: "Agentic RAG on Gemini 2.5 Flash" },
			{ label: "Hard part", value: "Semantic filtering of noise from signal" },
			{ label: "Output", value: "Conversational answers and a published profile page" },
		],
		stack: ["Python", "Gemini 2.5 Flash", "RAG", "Webhooks", "Vector search"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/enzo" },
			{ label: "Live", href: "https://enzo.stabilty.com/" },
		],
	},
	{
		id: "watchway",
		name: "WatchWay",
		kind: "Civic infrastructure registry & accountability tracker",
		discipline: "or",
		year: "2025",
		image: watchway,
		summary:
			"A nationwide crowdsourced registry for the decay of Nigerian federal and state infrastructure, from washouts on the Lagos-Ibadan Expressway to missing manhole covers. Reports arrive as GIS telemetry and are ranked by hazard severity through a priority queue, so crews are dispatched against risk rather than against whoever complained loudest. The other half is public: a per-state tracker scoring safety, resolution rate and average response time, which turns the same data into pressure on the authorities responsible.",
		method: [
			{ label: "Input", value: "Crowdsourced reports as GIS telemetry" },
			{ label: "Ranking", value: "Priority queue keyed on hazard severity" },
			{ label: "Output", value: "Ordered municipal resource allocation" },
			{
				label: "Workflow",
				value: "Reports move unverified, verified, fixed, resolved",
			},
			{
				label: "Accountability",
				value: "Per-state safety score, resolution rate and response time",
			},
		],
		stack: ["TypeScript", "React", "Python", "GIS", "Priority queues"],
		links: [
			{ label: "Live", href: "https://watchway.stabilty.com/" },
			{ label: "Code", href: "https://github.com/HectorGitt/watchway" },
			{ label: "Backend", href: "https://github.com/HectorGitt/watchway-backend" },
		],
	},
	{
		id: "closetic",
		name: "Closetic",
		kind: "Fashion AI agent",
		discipline: "ai",
		year: "2025",
		image: closetic,
		summary:
			"A wardrobe platform built on React, TypeScript and FastAPI with Google Calendar integration and subscription billing. Its stylist runs on the OpenAI Realtime API as a voice agent, so recommendations happen in conversation rather than through a form.",
		method: [
			{ label: "Voice", value: "OpenAI Realtime API stylist agent" },
			{ label: "Context", value: "Google Calendar integration" },
			{ label: "Commercial", value: "Subscription payments" },
		],
		stack: ["React", "TypeScript", "FastAPI", "OpenAI Realtime", "Stripe"],
		// Repo is private — it 404s for visitors, so only the live product is linked.
		links: [{ label: "Live", href: "https://closetic.com" }],
	},
	{
		id: "whisperer",
		name: "Whisperer",
		kind: "Horror reader on a phosphor terminal",
		discipline: "platform",
		year: "2025",
		image: whisperer,
		summary:
			"A horror story reader built as a CRT terminal — green phosphor, scanlines, monospace throughout. The conceit is that the text blurs while you sit still and sharpens as you read, so the interface behaves like something that does not want to be read carefully. A curator console takes new stories in as PDF, plain text or Markdown, and an optional narrator reads them aloud.",
		method: [
			{ label: "Interface", value: "Phosphor CRT styling with blur-on-idle text" },
			{ label: "Curation", value: "Console ingesting PDF, TXT and Markdown" },
			{
				label: "Controls",
				value: "Toggles for blur, motion, colour theme and narration",
			},
		],
		stack: ["Kiro", "JavaScript", "Speech synthesis"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/Whisperer" },
			{ label: "Live", href: "https://whisperer.deniyi.link/" },
			{
				label: "Write-up",
				href: "https://medium.com/@deniyi_dev/whisperer-building-a-horror-story-reader-with-kiro-93c0ce0adb0f",
			},
		],
	},
];

export const archive = [
	{
		name: "Collat",
		kind: "On-chain lending against tokenised real-world assets",
		discipline: "web3",
		image: collat,
		stack: ["Solana", "React"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/collat" },
			{ label: "Live", href: `https://collat.${host}` },
		],
	},
	{
		name: "Dropmint",
		kind: "Sweepstake platform on Django, Web3.py and Solana.py",
		discipline: "web3",
		image: dropmint,
		stack: ["Django", "Web3.py", "Tweepy"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/twitter-mint" },
			{ label: "Live", href: "http://app.dropmint.com/" },
		],
	},
	{
		name: "Defimentum",
		kind: "Site for an angel investment outfit in crypto",
		discipline: "web3",
		image: defimentum,
		stack: ["Next.js"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/defimentum" },
			{ label: "Live", href: `https://defimentum.${host}` },
		],
	},
	{
		name: "getLinked",
		kind: "Hackathon registration platform with validated multi-step forms",
		discipline: "platform",
		image: getlinked,
		stack: ["React", "Formik", "Yup"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/getlinked" },
			{ label: "Live", href: `https://getlinked.${host}` },
		],
	},
	{
		name: "Codeity",
		kind: "Multi-language security scanner taking an upload or a GitHub repository",
		discipline: "platform",
		image: codeity,
		stack: ["FastAPI", "Python", "Static analysis"],
		// The old Cloud Run deployment is gone (404). Re-add a Live link once redeployed.
		links: [{ label: "Code", href: "https://github.com/HectorGitt/codeity" }],
	},
	{
		name: "Adacubator",
		kind: "Idea pitching platform",
		discipline: "platform",
		image: adacubator,
		stack: ["Next.js"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/adacubator" },
			{ label: "Live", href: `https://adacubator.${host}` },
		],
	},
	{
		name: "Hypertrove",
		kind: "Idea pitching platform",
		discipline: "platform",
		image: hypertrove,
		stack: ["Next.js"],
		// hypertrove.deniyi.link no longer resolves; restore the Live link if the DNS returns.
		links: [{ label: "Code", href: "https://github.com/HectorGitt/hypertrove" }],
	},
	{
		name: "DAT Captures",
		kind: "Photography portfolio",
		discipline: "platform",
		image: datcaptures,
		stack: ["Next.js", "styled-components"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/DATCaptures" },
			{ label: "Live", href: `https://datcaptures.${host}` },
		],
	},
	{
		name: "React Dashboard",
		kind: "Admin dashboard with charting, scheduling and validated forms",
		discipline: "platform",
		image: dashboard,
		stack: ["React", "Material UI", "Nivo"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/react-admin" },
			{ label: "Live", href: `https://dashboard.${host}` },
		],
	},
	{
		name: "Stream Lab",
		kind: "Film catalogue over the TMDB API",
		discipline: "platform",
		image: streamlab,
		stack: ["React", "Firebase", "SCSS"],
		links: [
			{ label: "Code", href: "https://github.com/HectorGitt/stream-lab" },
			{ label: "Live", href: `https://streamlab.${host}` },
		],
	},
	{
		name: "Soft Player",
		kind: "Music player",
		discipline: "platform",
		image: softplayer,
		stack: ["React", "SCSS"],
		links: [],
	},
	{
		name: "Outlook Phishing Test",
		kind: "Security awareness exercise simulating a credential-harvest page",
		discipline: "platform",
		image: outlook,
		stack: ["React", "Bootstrap"],
		links: [
			{
				label: "Code",
				href: "https://github.com/HectorGitt/outlook-phishing-test",
			},
			{ label: "Live", href: `https://phishing-test.${host}` },
		],
	},
];

/** Derived so the counts printed around the site cannot drift from the data. */
export const totalProjects = selected.length + archive.length;

export const writing = [
	{
		title: "Building the Copernican solar system and Earth simulator with live NASA EONET data",
		date: "Dec 2025",
		readTime: "7 min",
		blurb:
			"Bridging scientific accuracy and browser performance: orbital integration, sunlight dynamics and a live natural-hazard feed in Three.js.",
		href: "https://medium.com/@deniyi_dev/building-the-copernican-solar-system-and-earth-simulator-with-live-nasa-eonet-data-e46798b97923",
	},
	{
		title: "Building EagleSight: a next-gen fleet management system",
		date: "Dec 2025",
		readTime: "4 min",
		blurb:
			"Solving vehicle routing problems with time windows, and predicting engine failure from telemetry before it happens.",
		href: "https://medium.com/@deniyi_dev/building-eaglesight-a-next-gen-fleet-management-system-c29aa3b5ba80",
	},
	{
		title: "Building Locus: a multi-agent AI travel assistant from scratch",
		date: "Nov 2025",
		readTime: "12 min",
		blurb:
			"How seven specialised agents divide one planning problem, and what breaks when you let them talk to each other.",
		href: "https://medium.com/@deniyi_dev/building-locus-a-multi-agent-ai-travel-assistant-from-scratch-53fb89125ba7",
	},
	{
		title: "Whisperer: building a horror story reader with Kiro",
		date: "Dec 2025",
		readTime: "14 min",
		blurb:
			"Architecture and development notes on an atmospheric reading experience with an AI companion.",
		href: "https://medium.com/@deniyi_dev/whisperer-building-a-horror-story-reader-with-kiro-93c0ce0adb0f",
	},
];

export const skills = [
	{
		group: "Languages",
		items: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java"],
	},
	{
		group: "Backend & APIs",
		items: ["Django", "FastAPI", "Flask", "REST design", "Celery", "Redis"],
	},
	{
		group: "Data engineering",
		items: [
			"Apache Airflow",
			"Kafka",
			"ETL pipelines",
			"Pandas",
			"Model Context Protocol",
			"Selenium",
		],
	},
	{
		group: "Databases",
		items: [
			"PostgreSQL",
			"Neo4j",
			"Vector stores",
			"Time-series stores",
			"MySQL",
		],
	},
	{
		group: "Applied AI",
		items: [
			"Gemini on Vertex AI",
			"Retrieval-augmented generation",
			"Multi-agent systems",
			"AWS Bedrock",
			"SageMaker",
			"Google ADK",
			"Agentic workflows",
		],
	},
	{
		group: "Cloud & platform",
		items: [
			"AWS (Lambda, EC2, ECR, S3)",
			"Kubernetes",
			"Docker",
			"Terraform",
			"CI/CD",
			"Cloud Run",
		],
	},
	{
		group: "Frontend",
		items: ["React", "Next.js", "Redux", "styled-components", "SCSS"],
	},
	{
		group: "3D & model serving",
		items: [
			"TripoSG",
			"Image-to-3D inference",
			"CUDA / GPU serving",
			"three.js",
			"React Three Fiber",
			"WebXR",
		],
	},
	{
		group: "Operations research",
		items: [
			"Linear programming",
			"Mixed-integer programming",
			"Vehicle routing (VRPTW)",
			"Google OR-Tools",
		],
	},
	{
		group: "Engineering simulation",
		items: [
			"Orbital mechanics",
			"Fluid dynamics",
			"Thermodynamic modelling",
			"AutoCAD",
			"Arduino & sensors",
		],
	},
];
