<script lang="ts">
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import Navigation from '#lib/components/layout/Navigation.svelte';
	import TemperatureGraph from '#lib/components/thermostat/TemperatureGraph.svelte';
	import { getTimeDifferenceFromNow, type TimeDifference } from '#lib/time.ts';
	import ThermostatAdd from '#lib/components/thermostat/ThermostatAdd.svelte';
	import ThermostatAutomation from '#lib/components/thermostat/ThermostatAutomation.svelte';

	interface TemperatureReading {
		temperature: number;
		recorded_at: string;
	}

	interface Thermostat {
		id: string | number;
		name: string;
		room: string;
		is_online: boolean;
		target_temp: number | null;
		mode: 'heat' | 'auto' | 'cool' | 'off';
		last_seen_at: string;
		temperature_readings?: TemperatureReading[];
	}

	let { data }: { data: { thermostat?: Thermostat[] } } = $props();
	//console.log('Thermostat page data:', data);
	const thermostat = $derived(data.thermostat?.at(-1) ?? null);
	const last_seen: TimeDifference | null = $derived(
		thermostat?.last_seen_at ? getTimeDifferenceFromNow(thermostat.last_seen_at) : null
	);

	type ThermostatMode = 'heat' | 'auto' | 'cool' | 'off';
	const modes: ThermostatMode[] = ['heat', 'auto', 'cool', 'off'];

	let selectedMode = $state<ThermostatMode>('off');

	$effect(() => {
		if (thermostat?.mode) {
			selectedMode = thermostat.mode;
		}
	});

	const time = $derived.by(() => {
		if (!last_seen) return 'Unknown';
		if (last_seen.days > 0) return `${last_seen.days}d ${last_seen.hours}h ago`;
		if (last_seen.hours > 0) return `${last_seen.hours}h ${last_seen.minutes}m ago`;
		if (last_seen.minutes > 0) return `${last_seen.minutes}m ago`;
		return `${last_seen.seconds}s ago`;
	});

	const latestTemp = $derived(thermostat?.temperature_readings?.[0]?.temperature ?? '--');
	let targetTemp = $derived(thermostat?.target_temp ?? null);

	function stepTemp(delta: number) {
		if (!thermostat) return;
		const current = targetTemp ?? 20;
		targetTemp = Math.min(30, Math.max(10, current + delta));
		document.getElementById('heating-info')!.textContent = `Heating to ${targetTemp}°C`;
		document.getElementById('target-temp')!.textContent = `Target: ${targetTemp}°C`;
		const params = new SvelteURLSearchParams({
			device_id: String(thermostat.id),
			target_temperature: String(targetTemp)
			//mode: selectedMode.toLowerCase(),
		});

		fetch(`http://localhost:8000/devices/thermostat?${params.toString()}`, {
			method: 'POST'
		});
	}

	function saveSettings() {
		if (!thermostat) return;

		const nameInput = document.getElementById('name') as HTMLInputElement;
		const roomInput = document.getElementById('room') as HTMLInputElement;

		const params = new SvelteURLSearchParams({
			device_id: String(thermostat.id)
		});

		if (nameInput.value.trim() !== '' && nameInput.value.trim() !== thermostat.name) {
			params.append('name', nameInput.value.trim());
		}

		if (roomInput.value.trim() !== '' && roomInput.value.trim() !== thermostat.room) {
			params.append('room', roomInput.value.trim());
		}

		fetch(`http://localhost:8000/devices/thermostat?${params.toString()}`, {
			method: 'POST'
		});
	}

	async function updateMode(mode: ThermostatMode) {
		selectedMode = mode;

		if (!thermostat) return;

		const params = new SvelteURLSearchParams({
			device_id: String(thermostat.id),
			//target_temperature: String(targetTemp ?? 20),
			mode: selectedMode
		});

		try {
			const response = await fetch(
				`http://localhost:8000/devices/thermostat?${params.toString()}`,
				{ method: 'POST' }
			);

			if (!response.ok) {
				throw new Error(`Failed to update mode: ${response.status}`);
			}
		} catch (error) {
			console.error('Error updating thermostat mode:', error);
		}
	}

	let showAddThermostat = $state(false);
</script>

<div class="flex min-h-screen">
	<Sidebar {data} onAddThermostat={() => (showAddThermostat = true)} />

	<div class="flex flex-1 flex-col">
		<Navigation />

		<main class="ml-40 mr-40">
			{#if thermostat}
				<!-- Page header -->
				<header class="flex items-center justify-between py-4">
					<div>
						<h1 class="text-2xl font-bold">{thermostat.name}</h1>
						<p class="text-ink-muted">{thermostat.room}</p>
					</div>
					{#if thermostat.is_online}
						<p class="rounded-3xl bg-green-500 px-4 py-1 text-white">· Online</p>
					{:else}
						<p class="rounded-3xl bg-red-500 px-4 py-1 text-white">· Offline</p>
					{/if}
				</header>

				<!-- Main thermostat information -->
				<section class="grid grid-cols-1 gap-4 pt-5 md:grid-cols-2">
					<!-- Temperature control -->
					<article class="rounded-lg bg-card p-4 shadow">
						<header>
							<h2 class="text-xl font-bold">Temperature</h2>
							<p class="text-gray-500">Current temperature</p>
						</header>

						<section>
							<p class="pt-6 text-6xl font-bold">{latestTemp ?? '--'}°C</p>
							<p class="text-gray-500" id="target-temp">
								Target: {thermostat?.target_temp ?? '--'}°C
							</p>
						</section>

						<section class="flex items-start gap-4 py-10">
							<button
								type="button"
								onclick={() => stepTemp(-0.5)}
								class="rounded-full bg-gray-200 px-4 py-2 font-semibold text-gray-700 transition hover:bg-gray-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
								>-</button
							>
							<p class="flex-1 text-center text-lg font-medium tabular-nums">{targetTemp}°C</p>
							<button
								type="button"
								onclick={() => stepTemp(0.5)}
								class="rounded-full bg-gray-200 px-4 py-2 font-semibold text-gray-700 transition hover:bg-gray-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
								>+</button
							>
						</section>
					</article>

					<!-- Thermostat status -->
					<article class="rounded-lg bg-card p-4 shadow">
						<header>
							<h2 class="text-xl font-bold">Status</h2>
							<p class="text-gray-500">Current thermostat state</p>
						</header>

						<section class="pt-6">
							<p class="text-2xl font-bold">Heating</p>
							<p class="pt-2 text-gray-500" id="heating-info">
								Heating to {thermostat.target_temp}°C
							</p>
						</section>

						<section class="pt-6">
							<p>Last seen {time}</p>
						</section>
					</article>
				</section>

				<!-- Mode -->
				<!-- Mode needs to be implemented -->
				<section class="grid grid-cols-1 gap-4 pt-5 md:grid-cols-3">
					<article class="rounded-lg bg-card p-4 shadow">
						<header>
							<h2 class="text-xl font-bold">Mode</h2>
							<p class="text-gray-500">Select thermostat operating mode</p>
						</header>

						<section class="grid grid-cols-2 gap-4 py-6">
							{#each modes as mode (mode)}
								<button
									type="button"
									onclick={() => updateMode(mode)}
									disabled={selectedMode.toLowerCase() === mode}
									class={[
										'rounded-full px-4 py-2 font-medium transition',
										selectedMode.toLowerCase() == mode
											? 'bg-orange-500 text-white cursor-default'
											: 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'
									]}
								>
									{mode}
								</button>
							{/each}
						</section>
					</article>
					<!-- Temperature Graph --><!-- Height of this element needs to be fixed -->
					<div class="md:col-span-2">
						<TemperatureGraph data={thermostat.temperature_readings ?? []} />
					</div>
				</section>

				<section class="grid grid-cols-12 gap-4 pt-5">
					<div class="col-span-12">
						<ThermostatAutomation />
					</div>
				</section>
				<!-- Additional information -->
				<section class="grid grid-cols-1 gap-4 py-5 md:grid-cols-2">
					<article class="rounded-lg bg-card p-4 shadow">
						<header>
							<h2 class="text-xl font-bold">Device Settings</h2>
							<p>Configure thermostat settings and view device information</p>
						</header>

						<section class="pt-5">
							<label class="block pb-2 font-semibold" for="name">Device Name</label>
							<input
								type="text"
								class="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
								value={thermostat.name}
								id="name"
							/>
							<!-- rooms needs to be implemented -->
							<label class="block pt-4 pb-2 font-semibold" for="room">Room</label>
							<input
								type="text"
								class="w-full rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
								value={thermostat.room}
								id="room"
							/>
							<hr />
							<button
								type="button"
								class="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
								onclick={() => saveSettings()}
							>
								Save Settings
							</button>
						</section>
					</article>

					<article class="rounded-lg bg-card p-4 shadow">
						<header>
							<h2 class="text-xl font-bold">Device Information</h2>
						</header>

						<section class="pt-5">
							<p>Last temperature: {latestTemp !== undefined ? `${latestTemp}°C` : '--'}</p>
							<p>Last target: {thermostat.target_temp}°C</p>
							<p>Last seen: {time}</p>
						</section>
					</article>
				</section>
			{:else}
				<p class="py-10 text-ink-muted">No thermostat data available.</p>
			{/if}
		</main>
	</div>
</div>

{#if showAddThermostat}
	<ThermostatAdd onClose={() => (showAddThermostat = false)} />
{/if}
