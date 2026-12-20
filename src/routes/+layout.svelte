<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ClerkProvider } from 'svelte-clerk';
	import favicon from '#lib/assets/favicon.svg';
	import '../app.css';

	let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ClerkProvider
	appearance={{
		variables: {
			colorBackground: 'var(--bg-card)',
			colorText: 'var(--text-main)',
			colorTextSecondary: 'var(--text-secondary)',
			colorInputBackground: 'var(--bg-main)',
			colorInputText: 'var(--text-main)',
			colorNeutral: 'var(--text-main)',
			borderRadius: '0.5rem'
		},
		elements: {
			card: 'border border-line shadow-xl',
			socialButtonsBlockButton: 'border border-line hover:bg-hover-sidebar',
			formFieldInput: 'border border-line'
		}
	}}
>
	{@render children()}
</ClerkProvider>
