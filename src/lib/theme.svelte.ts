// Light and dark theme state. The choice is kept in localStorage.
import { browser } from '$app/env';

export const theme = $state<{
	darkMode: boolean;
}>({
	darkMode: browser ? document.documentElement.classList.contains('dark') : false
});

// Switch the theme and update the page class and saved value.
export function toggleDarkMode(): void {
	theme.darkMode = !theme.darkMode;

	if (browser) {
		document.documentElement.classList.toggle('dark', theme.darkMode);
		try {
			localStorage.setItem('darkMode', theme.darkMode ? 'dark' : 'light');
		} catch {
			// Ignore storage errors (for example, private browsing mode).
		}
	}
}
