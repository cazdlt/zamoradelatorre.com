import type { PageDefinition, Site } from '#lib/types/site.d.ts';

export const site: Site = {
	url: 'https://zamoradelatorre.com',
	defaultOgImage: '/img/home/cocuy.jpg',
	author: {
		name: 'Andrés Zamora',
		fullName: 'Camilo Andrés Zamora de la Torre',
		job: {
			en: 'ai, music & tinkering',
			es: 'ia, música y cacharreo'
		},
		email: 'cazdlt@gmail.com',
		socials: {
			lastfm: 'cazdlt',
			spotify: 'cazdlt',
			github: 'cazdlt',
			linkedin: 'cazdlt',
			mail: 'cazdlt'
		},
		phone: '(+57) 318 560 8101',
		whatsapp: '573185608101',
		location: 'Bogotá, Colombia'
	}
};

export const cvLinks = [
	{ label: 'Resume (EN)', href: '/cv/resume.pdf' },
	{ label: 'Hoja de Vida (ES)', href: '/cv/hoja-de-vida.pdf' },
	{ label: 'Europass CV', href: '/cv/europass.pdf' }
] as const;

export const pages: PageDefinition[] = [
	{
		title: { en: 'home', es: 'inicio' },
		path: '/',
		mainSidebar: true
	},
	{
		title: { en: 'blog', es: 'blog' },
		path: '/blog',
		mainSidebar: true,
		home: {
			img: '/img/home/cocuy.webp',
			width: 1008,
			height: 567,
			description: 'PNN El Cocuy'
		}
	},
	{
		title: { en: 'about', es: 'sobre mí' },
		path: '/about',
		mainSidebar: true,
		home: {
			img: '/img/home/iglesia.webp',
			width: 1024,
			height: 683,
			description: 'Canaletal, Bolívar'
		}
	},
	{
		title: { en: 'contact', es: 'contacto' },
		path: '/contact',
		mainSidebar: true,
		home: {
			img: '/img/home/norosi.webp',
			width: 1200,
			height: 800,
			description: 'Norosí, Bolívar'
		}
	},
	{
		title: { en: 'archive', es: 'archivo' },
		path: '/archive',
		mainSidebar: false,
		onlyShowIn: ['/tags', '/blog', '/post']
	},
	{
		title: { en: 'tags', es: 'etiquetas' },
		path: '/tags',
		onlyShowIn: ['/archive', '/blog', '/post'],
		mainSidebar: false
	}
];
