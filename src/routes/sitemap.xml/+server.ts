import { getAllPosts } from '#lib/utils/posts.ts';
import { site } from '#lib/data/site.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

const staticRoutes = ['/', '/about', '/blog', '/contact', '/archive', '/tags'];

export const GET: RequestHandler = async () => {
	const posts = await getAllPosts();

	const urls = [
		...staticRoutes.map(
			(route) => `
	<url>
		<loc>${site.url}${route === '/' ? '' : route}</loc>
	</url>`
		),
		...posts.map(
			(post) => `
	<url>
		<loc>${site.url}${post.path}</loc>
		<lastmod>${post.date.toISOString().split('T')[0]}</lastmod>
	</url>`
		)
	].join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
