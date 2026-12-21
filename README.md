# Thermostat Frontend

This is the web app for the smart thermostat project. It is a SvelteKit app with
Svelte 5, Tailwind CSS, Chart.js and Clerk for sign in.

It shows a dashboard of all thermostats, a detail page for each thermostat
(temperature, target temperature, mode, graph, device settings) and a settings page.

The app reads its data from the Thermostat Backend API at `http://localhost:8000`.
Start the backend first.

## Requirements

- Node.js 20 or newer (with npm)
- A Clerk account for sign in

## Setup

Install the packages:

```sh
npm install
```

Create a `.env` file in this folder with your Clerk keys:

```sh
PUBLIC_CLERK_PUBLISHABLE_KEY=your-publishable-key
CLERK_SECRET_KEY=your-secret-key
PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
```

Do not commit this file. It is already in `.gitignore`.

## Run

Start the backend, then start the dev server:

```sh
npm run dev
```

Open the link the terminal shows (usually `http://localhost:5173`).

## Checks and build

```sh
npm run check   # type check with svelte-check
npm run lint    # prettier and eslint
npm test        # unit tests with vitest
npm run build   # production build
```

## Main folders

- `src/routes/`: pages. `/` is the landing page, `/dashboard` is the thermostat
  list, `/thermostat/[id]` is one thermostat, `/settings` is the settings page and
  `/auth/[...slug]` is the Clerk sign in page.
- `src/routes/+layout.server.ts`: loads the device list from the backend for every page.
- `src/lib/components/`: layout components (sidebar, navigation) and thermostat
  components (card, add dialog, automation, temperature graph).
- `src/lib/time.ts`: helper functions for time formatting.
- `src/lib/theme.svelte.ts`: light and dark theme state.
- `src/hooks.server.ts`: Clerk server hook for sign in.
