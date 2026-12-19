export type palette = {
	name: string;
	code: string;
}[];

export type thoughtType = {
	href: string;
	date: string;
	content: string;
};

export type experienceType = {
	id: number;
	header: string;
	infoList: {
		info: { text: string };
		links?: { word: string; link: string }[];
	}[];
};

export type portfolioType = {
	id: number;
	header: string;
	item: {
		info: string;
		subInfo?: string;
	}[];
};

export type projectType = {
	id: number;
	name: string;
	stack: string[];
	description: string;
	disclaimer?: string;
	siteLink?: string;
	pics: string[];
};

export type contactType = {
	id: number;
	media: 'instagram' | 'github' | 'facebook' | 'X' | 'Linkedin';
	link: string;
};

export const experience: experienceType[] = [
	{
		id: 1,
		header: 'Web development',
		infoList: [
			{ info: { text: 'Svelte 5' } },
			{ info: { text: 'Next.js' } },
			{ info: { text: 'HTML, CSS, JS and TS' } },
			{
				info: { text: 'Project Course (StreamList project)' },
				links: [
					{ word: 'Project Course (StreamList project)', link: '/certificates/project-cert.pdf' }
				]
			}
		]
	},
	{
		id: 2,
		header: 'Other skills',
		infoList: [{ info: { text: 'Python' } }, { info: { text: 'Git' } }, { info: { text: 'Figma' } }]
	},
	{
		id: 4,
		header: 'Hackathons and other events',
		infoList: [
			{
				info: {
					text: 'NewWorkTech - 3rd Place: Redesigned and prototyped a new application flow for diverse applicants, earning an award for accessibility and UX design. The NewWorkTech UX award'
				},
				links: [{ word: 'The NewWorkTech UX award', link: '/certificates/newworktech.pdf' }]
			}
		]
	},
	{
		id: 5,
		header: 'Jobs',
		infoList: [
			{ info: { text: '2025 summer -> present work at Mikkeller Old Town' } },
			{ info: { text: '2024 summer worked at Nike' } }
		]
	}
];

export const projects: projectType[] = [
	{
		id: 5,
		name: 'workhal',
		stack: ['Next.js', 'Convex', 'Clerk', 'Tailwind'],
		siteLink: 'https://workhal.com',
		description:
			'workhal is my take on an employee relationship management (ERM) platform. It gives staff one place to check today’s schedule and announcements, follow step-by-step guides, and search for workplace documents, events, and answers to common questions. In a separate area, managers can draft and preview guides before publishing, post announcements, schedule calendar events, and decide who can view or edit content. Teams can also use join codes or private links to give staff access on shared devices without requiring everyone to create an account.',
		pics: [
			'/pictures/workhal-today.png',
			'/pictures/workhal-guide.png',
			'/pictures/workhal-calendar.png'
		]
	},
	{
		id: 4,
		name: 'Pageboard',
		stack: ['Next.js', 'Convex', 'Tailwind'],
		siteLink: 'https://www.pageboard.app',
		description:
			'Pageboard is a client communication and collaboration tool for freelancers and small teams to keep projects clear, structured and easy to follow. Instead of scattered messages and constant hand holding, you can build shared project pages where clients can review progress, leave feedback, answer questions, choose between options and stay in loop all the time. It also includes reusable templates, live updates, join-by-code access and different interactive components to make the whole project feel more organised and professional.',
		pics: [
			'/pictures/pb.png',
			'/pictures/pref-pb.png',
			'/pictures/ideas-pb.png',
			'/pictures/prog-pb.png'
		]
	},
	{
		id: 1,
		name: 'NoorteKunst',
		stack: ['Vanilla HTML', 'CSS', 'JS'],
		disclaimer: 'I developed the frontend; domain has expired',
		description:
			"noorteKunst is a web gallery combined with social media aspects for young starting artists to start or boost their art jounrey. A simple way to stand out (which is basically impossible in social media), grow your portfolio and find fans. Also if you're interested in art, noorteKunst is a great way to find young artists and do things that you can do on every social media platform - like posts, save them and follow artists. (site is only in estonian)",
		pics: [
			'/pictures/noortekunst-landing.png',
			'/pictures/noortekunst-feed.png',
			'/pictures/noortekunst-login.png'
		]
	},
	{
		id: 2,
		name: 'StreamList',
		stack: ['Next.js', 'Tailwind'],
		disclaimer: "I developed the frontend and connected the movie DB; TalTech's project",
		description:
			"A site similar to Letterboxd, but with a new intuitive UI and a more userfriendly alternative, with analytics and more. Add movies AND SHOWS (which isn't possible in Letterboxd) to either 'Watched' or 'Watchlist', rate them, leave an overview etc. You can even create your own groups which you can share with friends, to share what each of you likes.",
		pics: [
			'/pictures/moviesite-dashboard.jpg',
			'/pictures/moviesite-feed.jpg',
			'/pictures/moviesite-news.jpg'
		]
	},
	{
		id: 3,
		name: 'Termnotes',
		stack: ['Python'],
		description:
			"A simple, elegant and yet fast terminal based note taking app! It has all the features you might need, like markdown support, copying notes, moving them between folders, dailynotes etc. If you need something more, then the code is open source and you can add as many features as you'd like, since the code is written is basic python!",
		pics: [
			'pictures/termnotes-home.png',
			'pictures/termnotes-view.png',
			'pictures/termnotes-md.png'
		]
	}
];

export const socials: contactType[] = [
	{
		id: 1,
		media: 'instagram',
		link: 'https://www.instagram.com/lucomic/'
	},
	{
		id: 2,
		media: 'facebook',
		link: 'https://www.facebook.com/profile.php?id=100032004948809'
	},
	{
		id: 3,
		media: 'github',
		link: 'https://github.com/LuComic'
	},
	{
		id: 4,
		media: 'X',
		link: 'https://x.com/LuComic3'
	},
	{
		id: 5,
		media: 'Linkedin',
		link: 'https://www.linkedin.com/in/lukas-jääger-6a0747307/'
	}
];

export const portfolioList: portfolioType[] = [
	{
		id: 1,
		header: 'Why would I need a portfolio?',
		item: [
			{
				info: 'Strong first impression',
				subInfo:
					'People usually search each other before actually meeting. Having a portfolio makes you look more credible and serious.'
			},
			{
				info: 'Presenting yourself',
				subInfo:
					'A portfolio gives you full control over your story, achievements, and how you’re perceived.'
			},
			{
				info: 'Standing out',
				subInfo:
					'Amongst other artists, freelancers, students, designers and more, having a portfolio will help you stand out and look more professional.'
			},
			{
				info: 'And a lot more, so why not?'
			}
		]
	},
	{
		id: 2,
		header: 'Features',
		item: [
			{
				info: 'Your portfolio could have a simple and clean design like this one, or you could provide some of your own ideas and sites for inspiration.'
			},
			{
				info: "You can decide how to customise the site however you'd like. Just message me, tell me what you'd like removed/added and I'll get working."
			}
		]
	},
	{
		id: 3,
		header: 'Time and pricing',
		item: [
			{
				info: "Depending on the amount of pages you'd like, creating a portfolio like this one will take a maximum of one week."
			},
			{
				info: "For smaller changes later on, after you've messaged me I'll do my best to add the changes as fast as possible."
			},
			{
				info: 'Pricing will also depend on the amount of pages, customisation and more (overall complexity), that will be discussed beforehand.'
			}
		]
	}
];

export const thoughts: thoughtType[] = [
	{
		href: 'peptides-and-sams-warning',
		date: '10.03.2026',
		content: 'peptides.md'
	},
	{
		href: 'best-series',
		date: '11.03.2026',
		content: 'series.md'
	},
	{
		href: 'running_and_dissociation',
		date: '11.03.2026',
		content: 'dissociation.md'
	},
	{
		href: 'frontend-unproductivity',
		date: '14.03.2026',
		content: 'frontend-unproductivity.md'
	},
	{
		href: 'why-i-like-twin-peaks-so-much',
		date: '19.03.2026',
		content: 'why-i-like-twin-peaks-so-much.md'
	},
	{
		href: 'taking-rare-chances',
		date: '20.03.2026',
		content: 'taking-rare-chances.md'
	},
	{
		href: 'explaining-as-an-idea',
		date: '22.03.2026',
		content: 'explaining-as-a-pitch.md'
	},
	{
		href: 'creating-and-testing-my-project',
		date: '10.05.2026',
		content: 'creating-and-testing-my-project.md'
	},
	{
		href: 'the-importance-of-universities',
		date: '25.09.2026',
		content: 'the-importance-of-unis.md'
	}
];

export const colors: palette[] = [
	[
		{
			name: 'Firey Coral',
			code: '#EF4A55'
		},
		{
			name: 'Midnight N?',
			code: '#323E4D'
		},
		{
			name: 'Cloud Cream',
			code: '#E5DAC1'
		}
	],
	[
		{
			name: 'Soft Cream',
			code: '#F2F1E9'
		},
		{
			name: 'Bright green',
			code: '#83FA8D'
		},
		{
			name: 'Forest green',
			code: '#123125'
		}
	],
	[
		{
			name: 'Warm White',
			code: '#F5F5EF'
		},
		{
			name: 'Periwinkle + blur',
			code: '#BBC7FC'
		},
		{
			name: 'Darker blue',
			code: '#1442ED'
		}
	],
	[
		{
			name: 'Some green',
			code: '#4D624D'
		},
		{
			name: 'Some red',
			code: '#E84237'
		},
		{
			name: 'Some white',
			code: '#F3F2F0'
		}
	],
	[
		{
			name: 'Warm Ivory',
			code: '#EAE6DE'
		},
		{
			name: 'Deep Editoral Blue',
			code: '#226192'
		},
		{
			name: 'Coral Orange',
			code: '#EF8557'
		}
	],
	[
		{
			name: 'Background',
			code: '#090E17'
		},
		{
			name: 'Surface',
			code: '#18283D'
		},
		{
			name: 'Accent',
			code: '#454363'
		},
		{
			name: 'Text',
			code: '#C9C9D5'
		}
	],
	[
		{
			name: 'Background',
			code: '#0B1013'
		},
		{
			name: 'Surface',
			code: '#1B3037'
		},
		{
			name: 'Accent',
			code: '#D83A50'
		},
		{
			name: 'Text',
			code: '#D2C4CD'
		}
	]
];
