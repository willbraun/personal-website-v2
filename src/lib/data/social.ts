export interface SocialLink {
	label: string;
	href: string;
	icon: string;
}

export const socialLinks: SocialLink[] = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/williamhbraun/',
		icon: '/images/linkedin.svg'
	},
	{ label: 'X', href: 'https://x.com/WillBraunDev', icon: '/images/x.svg' },
	{ label: 'GitHub', href: 'https://github.com/willbraun', icon: '/images/github.svg' }
];
