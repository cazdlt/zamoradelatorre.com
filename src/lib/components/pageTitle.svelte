<script lang="ts">
	import { untrack } from 'svelte';
	import { title as headTitle } from '#lib/stores/title.ts';
	import { meta } from '#lib/stores/meta.ts';

	let { title, description }: { title: string; description?: string } = $props();

	const applyHead = (nextTitle: string, nextDescription?: string) => {
		headTitle.set(nextTitle);
		meta.set({ description: nextDescription, type: 'website' });
	};

	$effect.pre(() => {
		applyHead(title, description);
	});
	applyHead(
		untrack(() => title),
		untrack(() => description)
	);
</script>

<h1 class="text-3xl md:text-4xl font-semibold tracking-tight text-dark my-8">{title}</h1>
