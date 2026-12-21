// Load one thermostat from the backend API by its id.
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, fetch }) => {
    const response = await fetch(
        `http://localhost:8000/devices/${params.id}`
    );

    if (response.status === 404) {
        error(404, 'Thermostat not found');
    }

    if (!response.ok) {
        error(500, 'Failed to fetch thermostat');
    }

    return {
        thermostat: await response.json()
    };
};
