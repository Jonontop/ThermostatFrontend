<script lang="ts">
	import { theme, toggleDarkMode } from '#lib/theme.svelte.ts';
    import { UserButton } from 'svelte-clerk';
</script>
<nav class="flex h-16 items-center justify-between border-b px-6">
    <!-- Left side -->
    <div>
        <h1 class="text-xl font-semibold">Dashboard</h1>
    </div>

    <!-- Right side -->
    <div class="flex items-center gap-4">
        <button class="">
            <UserButton />
        </button>
        <button onclick={toggleDarkMode} aria-pressed="{theme.darkMode}">
            <span class="material-symbols-outlined">
            dark_mode
            </span>
        </button>

        <a href="/settings" class="">
            <span class="material-symbols-outlined">settings</span>
        </a>
    </div>
</nav>