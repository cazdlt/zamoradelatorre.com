import { writable } from 'svelte/store';

export type PageMeta = {
	description?: string;
	image?: string;
	type?: 'website' | 'article';
	publishedTime?: string;
	tags?: string[];
};

function createMeta() {
	const { subscribe, set } = writable<PageMeta>({});

	return {
		subscribe,
		/** Sets page-specific SEO and social metadata. */
		set: (next: PageMeta) => set(next),
		/** Resets metadata back to site defaults. */
		reset: () => set({})
	};
}

export const meta = createMeta();
