export interface ProjectLink {
	label: string;
	href: string;
	icon: 'external' | 'github';
}

export type ProjectMedia =
	| { type: 'image'; src: string; alt: string }
	| { type: 'video'; src: string }
	| { type: 'embed'; src: string; title: string };

export interface Project {
	title: string;
	description: string[];
	links: ProjectLink[];
	media: ProjectMedia;
	/** `split` puts the text beside a clickable preview image instead of stacking them. */
	layout?: 'stacked' | 'split';
}

const github = (repo: string): ProjectLink => ({
	label: 'GitHub',
	href: `https://github.com/willbraun/${repo}`,
	icon: 'github'
});

export const projects: Project[] = [
	{
		title: 'Music Recs',
		description: [
			'Finding new music can be tedious, so I created Music Recs. This is a free desktop app for Apple Silicon Macs that helps you discover new music. You can specify your musical taste and the app will recommend songs to you using local AI models. Play songs in the app and link to streaming services like Spotify and Apple Music.'
		],
		media: {
			type: 'image',
			src: '/images/music-recs.png',
			alt: 'Music Recs'
		},
		links: [
			{
				label: 'Download from Github',
				href: 'https://github.com/willbraun/music-recs',
				icon: 'github'
			}
		]
	},
	{
		title: 'LinkedIn Message Preview',
		description: [
			"Want to read LinkedIn messages without marking them as read? This Chrome extension lets you preview messages simply by hovering over them. It's available for free on the Chrome Web Store and has over 200 weekly users with a 5-star rating."
		],
		media: {
			type: 'image',
			src: '/images/linkedin-message-preview.jpg',
			alt: 'LinkedIn Message Preview'
		},
		links: [
			{
				label: 'Chrome Web Store',
				href: 'https://chromewebstore.google.com/detail/linkedin-message-preview/ldlcapdmaddcmhnmelfehiklgclgknhk?hl=en',
				icon: 'external'
			},
			github('linkedin-message-preview')
		]
	},
	{
		title: 'Unison',
		description: [
			'Unison is an online community where women can share stories and discuss health and wellness in a safe, inclusive space. Members can create posts, comment, reply, like, search, and report content to keep the conversations supportive. I designed and developed the platform as a freelance project for a friend who saw the need for this kind of community, taking the idea from vision to launch. The frontend is built with Next.js and hosted on Vercel, and the backend is built with Supabase.'
		],
		media: { type: 'image', src: '/images/unison.png', alt: 'Unison' },
		links: [{ label: 'unisoncommunity.com', href: 'https://unisoncommunity.com', icon: 'external' }]
	},
	{
		title: 'Racquet Rivals',
		description: [
			"My wife and I used to create brackets by hand for the last 16 players of the four major tennis tournaments. We had so much fun I made it into a web app, like March Madness. Sign up, add your predictions during a major tournament, and you'll be awarded points by round for correct choices. You can compare scores with your friends along the way. The frontend is built with SvelteKit hosted on Netlify, and the backend is Pocketbase hosted on a Digital Ocean Linux Droplet."
		],
		media: { type: 'image', src: '/images/racquet-rivals-image3.png', alt: 'Racquet Rivals' },
		links: [
			{ label: 'racquetrivals.com', href: 'https://racquetrivals.com', icon: 'external' },
			github('racquet-rivals')
		]
	},
	{
		title: 'OpenSeat',
		description: [
			"When I moved to Greenville, SC, I was working remotely and found it tough to meet new people. I was inspired to create a solution to connect people based on their unique interests. With OpenSeat, you can create events to do any activity you'd like with a small group. You can also search for and sign up for events that others have posted. It is a full stack app that I built with React, Django, Google and Twilio APIs, and deployed to Heroku. This was my final project at Carolina Code School, and I've included a video demo of the app below."
		],
		media: {
			type: 'embed',
			src: 'https://www.loom.com/embed/ec1cf09e45434ab29c6b323d3856634a',
			title: 'Open Seat Loom video demo'
		},
		links: [github('openseat-app')]
	},
	{
		title: 'Gridlock',
		layout: 'split',
		description: [
			"Gridlock is a 2-player strategy game that a friend showed me on a whiteboard, and I thought it would be fun to create a digital version. The goal is to connect 4 numbers in a row, using a factor of the number from your opponent's previous turn. I designed the app to be mobile-friendly, built it using React, and deployed it to Netlify.",
			'Do you like a challenge? The "Computer - Hard" mode in the settings is an AI inspired by chess engines that I created to play against you. It uses a DFS minimax algorithm, alpha-beta pruning, and an evaluation function. See if you can beat it!'
		],
		media: { type: 'image', src: '/images/gridlock-image.png', alt: 'Gridlock' },
		links: [
			{ label: 'Play Gridlock', href: 'https://gridlock.willbraun.dev', icon: 'external' },
			github('gridlock')
		]
	},
	{
		title: '3D Dice Roll',
		description: [
			'Roll two six-sided dice and watch them bounce around. I used SvelteKit, Three.js, Threlte, the Rapier Physics Engine, and deployed it to Netlify.'
		],
		media: { type: 'video', src: '/3d-dice-roll.mp4' },
		links: [
			{ label: 'Roll Dice', href: 'https://dice.willbraun.dev', icon: 'external' },
			github('3d-dice-roll')
		]
	}
];
