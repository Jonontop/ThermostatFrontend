// src/routes/dashboard/+page.server.ts
// Dashboard load function. Signed-out users go to the login page.
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { userId } = locals.auth();

	if (!userId) {
		throw redirect(303, '/auth');
	}

	return { userId };
};
