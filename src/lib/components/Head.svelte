<script lang="ts">
	import { page } from '$app/state';
	import { title } from '#lib/stores/title.ts';
	import { meta as pageMeta } from '#lib/stores/meta.ts';
	import { lang } from '#lib/stores/lang.ts';
	import { ui } from '#lib/data/i18n.ts';
	import { site } from '#lib/data/site.ts';

	const toAbsoluteUrl = (path: string) =>
		path.startsWith('http') ? path : `${site.url}${path.startsWith('/') ? path : `/${path}`}`;

	let description = $derived($pageMeta.description || ui[$lang].metaDescription);
	let ogType = $derived($pageMeta.type ?? 'website');
	let ogImage = $derived(toAbsoluteUrl($pageMeta.image || site.defaultOgImage));
	let canonicalUrl = $derived(
		page.url.pathname === '/' ? site.url : `${site.url}${page.url.pathname}`
	);
	let ogLocale = $derived($lang === 'es' ? 'es_CO' : 'en_US');

	let jsonLd = $derived.by(() => {
		const sameAs = [
			site.author.socials.github ? `https://github.com/${site.author.socials.github}` : null,
			site.author.socials.linkedin
				? `https://www.linkedin.com/in/${site.author.socials.linkedin}/`
				: null,
			site.author.socials.lastfm ? `https://www.last.fm/user/${site.author.socials.lastfm}` : null,
			site.author.socials.spotify
				? `https://open.spotify.com/user/${site.author.socials.spotify}`
				: null
		].filter((url): url is string => url !== null);

		const person = {
			'@type': 'Person',
			name: site.author.fullName,
			alternateName: site.author.name,
			url: site.url,
			jobTitle: 'Machine Learning & Data Engineer',
			sameAs
		};

		if (ogType === 'article') {
			return JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'BlogPosting',
				headline: $title,
				description,
				image: ogImage,
				url: canonicalUrl,
				datePublished: $pageMeta.publishedTime,
				keywords: $pageMeta.tags,
				author: person
			}).replace(/</g, '\\u003c');
		}

		return JSON.stringify({
			'@context': 'https://schema.org',
			...person
		}).replace(/</g, '\\u003c');
	});

	const jsonLdOpen = '<script type="application/ld+json">';
	const jsonLdClose = '</' + 'script>';
</script>

<svelte:head>
	<title>{$title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />

	<meta property="og:site_name" content={site.author.name} />
	<meta property="og:type" content={ogType} />
	<meta property="og:title" content={$title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:locale" content={ogLocale} />

	{#if ogType === 'article' && $pageMeta.publishedTime}
		<meta property="article:published_time" content={$pageMeta.publishedTime} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={$title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `${jsonLdOpen}${jsonLd}${jsonLdClose}`}
</svelte:head>
