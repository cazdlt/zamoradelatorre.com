<script lang="ts">
	import { page } from '$app/state';
	import SidebarPageList from './sidebarPageList.svelte';
	import { site, pages } from '#lib/data/site.ts';
	import { lang } from '#lib/stores/lang.ts';

	const mainPages = pages.filter((p) => p.mainSidebar);
	const subpages = pages.filter((p) => !p.mainSidebar);

	let isHome = $derived(page.url.pathname === '/');
</script>

<aside
	class="flex flex-col bg-light min-h-full px-6 py-6 lg:py-16 lg:items-end justify-center text-center lg:text-right border-b lg:border-b-0 lg:border-r border-dark/10"
>
	{#if isHome}
		<h1 class="my-1">
			<a
				href="/"
				class="text-2xl font-semibold tracking-tight text-primary hover:opacity-85 transition-opacity"
			>
				{site.author.name.toLowerCase()}
			</a>
		</h1>
	{:else}
		<a
			href="/"
			class="text-2xl font-semibold tracking-tight text-primary my-1 hover:opacity-85 transition-opacity"
		>
			{site.author.name.toLowerCase()}
		</a>
	{/if}
	{#if site.author.job}
		<p class="font-mono text-[11px] text-dark/55 mb-3 tracking-tight whitespace-nowrap">
			{site.author.job[$lang].toLowerCase()}
		</p>
	{/if}
	<nav aria-label="Primary" class="space-y-0.5">
		<SidebarPageList pages={mainPages} />
		<SidebarPageList pages={subpages} />
	</nav>
</aside>
