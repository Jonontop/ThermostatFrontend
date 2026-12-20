import { browser } from '$app/env';

export const theme = $state<{
	darkMode: boolean;
}>({
	darkMode: browser ? document.documentElement.classList.contains('dark') : false
});

export function toggleDarkMode(): void {
	theme.darkMode = !theme.darkMode;

	if (browser) {
		document.documentElement.classList.toggle('dark', theme.darkMode);
		try {
			localStorage.setItem('darkMode', theme.darkMode ? 'dark' : 'light');
		} catch {}
	}
}