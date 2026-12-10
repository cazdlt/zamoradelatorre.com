import { getAllPosts } from '#lib/utils/posts.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	const blog = await getAllPosts();
	return { blog };
};
