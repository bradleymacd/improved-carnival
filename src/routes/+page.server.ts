import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { auth } from '$lib/server/auth';
import { db } from '$lib/server/db';
import { watchlistItem } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		redirect(302, '/login');
	}

	const items = await db
		.select()
		.from(watchlistItem)
		.where(eq(watchlistItem.userId, locals.user.id))
		.orderBy(desc(watchlistItem.createdAt));

	return { user: locals.user, items };
};

export const actions: Actions = {
	add: async (event) => {
		if (!event.locals.user) {
			return fail(401, { message: 'Unauthorized' });
		}

		const formData = await event.request.formData();
		const title = formData.get('title')?.toString()?.trim() ?? '';

		if (!title) {
			return fail(400, { message: 'Title is required' });
		}
		if (title.length > 500) {
			return fail(400, { message: 'Title must be 500 characters or less' });
		}

		await db.insert(watchlistItem).values({
			userId: event.locals.user.id,
			title
		});
	},

	signOut: async (event) => {
		await auth.api.signOut({
			headers: event.request.headers
		});
		redirect(302, '/login');
	}
};
