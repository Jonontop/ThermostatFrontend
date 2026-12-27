<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import Navigation from '#lib/components/layout/Navigation.svelte';
	import ThermostatCard from '#lib/components/thermostat/ThermostatCard.svelte';
	import ThermostatAdd from '#lib/components/thermostat/ThermostatAdd.svelte';
	import { getTimeDifferenceFromNow } from '#lib/time.ts';

	interface DashboardThermostat {
		id: string | number;
		name: string;
		is_online: boolean;
		target_temp: number | null;
		last_seen_at: string;
		temperature_readings: { temperature: number }[];
	}

	let { data }: { data: { thermostats?: DashboardThermostat[]; userId?: string } } = $props();
	let refreshing = $state(false);

	const thermostats = $derived(data.thermostats ?? []);
	const onlineCount = $derived(thermostats.filter((t) => t.is_online).length);
	const offlineCount = $derived(thermostats.length - onlineCount);

	let showAddThermostat = $state(false);

	async function handleRefresh() {
		refreshing = true;
		try {
			await invalidateAll();
		} finally {
			refreshing = false;
		}
	}
</script>

<div class="flex min-h-screen bg-main text-ink">
	<Sidebar {data} onAddThermostat={() => (showAddThermostat = true)} />

	<div class="flex flex-1 flex-col">
		<Navigation />

		<main class="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-8 lg:px-12">
			<!-- Page header -->
			<header
				class="flex flex-col gap-4 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between"
			>
				<div>
					<h1 class="text-2xl font-bold tracking-tight">Dashboard</h1>
					<div class="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
						<span>{thermostats.length} devices</span>
						<span>·</span>
						<span
							class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400"
						>
							<span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
							{onlineCount} online
						</span>
						{#if offlineCount > 0}
							<span
								class="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-0.5 text-xs font-medium text-rose-600 dark:text-rose-400"
							>
								<span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
								{offlineCount} offline
							</span>
						{/if}
					</div>
				</div>

				<button
					type="button"
					onclick={handleRefresh}
					disabled={refreshing}
					class="inline-flex items-center gap-2 self-start rounded-xl border border-line bg-card px-4 py-2 text-sm font-medium shadow-xs transition hover:border-blue-500/40 hover:bg-hover-sidebar active:scale-[0.99] disabled:opacity-60 sm:self-auto"
				>
					<svg
						class="h-4 w-4 {refreshing ? 'animate-spin' : ''}"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M21 12a9 9 0 1 1-2.64-6.36" />
						<polyline points="21 3 21 9 15 9" />
					</svg>
					{refreshing ? 'Refreshing...' : 'Refresh'}
				</button>
			</header>

			<!-- Thermostat cards -->
			{#if thermostats.length > 0}
				<section class="grid grid-cols-1 gap-5 pt-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
					{#each thermostats as thermostat (thermostat.id)}
						<ThermostatCard
							{thermostat}
							last_seen={getTimeDifferenceFromNow(thermostat.last_seen_at)}
						/>
					{/each}
				</section>
			{:else}
				<div
					class="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-card/50 p-12 text-center"
				>
					<p class="text-base font-medium">No thermostats connected</p>
					<p class="mt-1 text-sm text-ink-muted">
						Add a thermostat or refresh to check for new devices.
					</p>
				</div>
			{/if}
		</main>
	</div>
</div>

{#if showAddThermostat}
	<ThermostatAdd onClose={() => (showAddThermostat = false)} />
{/if}
