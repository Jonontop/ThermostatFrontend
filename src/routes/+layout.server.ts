import type { LayoutServerLoad } from './$types';

const APIServer = {
    "host": "localhost",
    "port": 8000,
    "protocol": "http"
}

export const load: LayoutServerLoad = async ({ fetch }) => {
    const res = await fetch(APIServer["protocol"]+"://"+APIServer["host"]+":"+APIServer["port"]+"/devices");

    const reponse = await res.json();
    
    return {
        thermostats: reponse.flat()
    }
}
