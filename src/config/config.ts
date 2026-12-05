// Config
// ------------
// Description: The configuration file for the website.

export interface Logo {
	src: string
	alt: string
}

export type Mode = 'auto' | 'light' | 'dark'

export interface Config {
	siteTitle: string
	siteDescription: string
	ogImage: string
	logo: Logo
	canonical: boolean
	noindex: boolean
	mode: Mode
	scrollAnimations: boolean
}

export const configData: Config = {
	siteTitle: 'Revolt Energy | Find and assess grid connections in Germany',
	siteDescription:
		'Grid intelligence and independent advisory for battery storage, renewables and data centres in Germany: GridScore™ connection screening, FCA analysis and grid studies.',
	ogImage: '/og.jpg',
	logo: {
		src: '/favicon.ico',
		alt: 'Revolt Energy logo'
	},
	canonical: true,
	noindex: false,
	mode: 'auto',
	scrollAnimations: true
}
