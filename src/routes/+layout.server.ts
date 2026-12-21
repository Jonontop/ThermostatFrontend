import type { LayoutServerLoad } from './$types';

// Backend API address. The backend must run on port 8000.
const APIServer = {
    "host": "localhost",
    "port": 8000,
    "protocol": "http"
}

// Load the device list for every page. The API returns one nested list,
// so flat() turns it into a simple list. Use an empty list when there is no data.
export const load: LayoutServerLoad = async ({ fetch }) => {
    const res = await fetch(APIServer["protocol"]+"://"+APIServer["host"]+":"+APIServer["port"]+"/devices");

    const response = await res.json();

    return {
        thermostats: (response ?? []).flat()
    }
}
