import {json} from '@sveltejs/kit';
import {listPosts} from '#lib/blog/posts.js';
import {postsSource} from '#lib/blog/source.js';

export const prerender = true;

export function GET() {
	return json(listPosts(postsSource));
}
