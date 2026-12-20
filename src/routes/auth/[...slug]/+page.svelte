<script lang="ts">
	import { page } from '$app/state';
	import { SignIn, SignUp } from 'svelte-clerk';

	const isSignUp = $derived(page.url.pathname.startsWith('/auth/sign-up'));
</script>

<div class="min-h-screen w-full flex flex-col items-center justify-center bg-main px-4 gap-6">
	<div class="text-center">
		<h1 class="text-2xl font-bold tracking-tight text-ink">Thermostat</h1>
		<p class="text-sm text-ink-muted mt-1">
			{isSignUp ? 'Create an account to get started' : 'Sign in to manage your climate controls'}
		</p>
	</div>

	{#if isSignUp}
		<SignUp />
	{:else}
		<SignIn />
	{/if}
</div>
