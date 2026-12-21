// Clerk server hook. It reads the session and adds auth data to locals.
import { withClerkHandler } from 'svelte-clerk/server';

export const handle = withClerkHandler();
