<script lang="ts">
	import type { TimeDifference } from '#lib/time.ts';

	interface Thermostat {
		id: string | number;
		name: string;
		is_online: boolean;
		target_temp: number | null; // null if no thermostat_config row exists
		temperature_readings: { temperature: number }[];
	}

	let {
		thermostat,
		last_seen
	}: {
		thermostat: Thermostat;
		last_seen: TimeDifference | null;
	} = $props();

	const time = $derived.by(() => {
		if (!last_seen) return 'Unknown';
		if (last_seen.days > 0) return `${last_seen.days}d ${last_seen.hours}h ago`;
		if (last_seen.hours > 0) return `${last_seen.hours}h ${last_seen.minutes}m ago`;
		if (last_seen.minutes > 0) return `${last_seen.minutes}m ago`;
		return `${last_seen.seconds}s ago`;
	});

	let targetTemp = $state(thermostat.target_temp ?? 20);

	// Keep in sync if thermostat.target_temp changes from outside
	$effect(() => {
		if (thermostat.target_temp !== null) {
			targetTemp = thermostat.target_temp;
		}
	});

	function stepTemp(delta: number) {
		const current = targetTemp ?? 20;
		targetTemp = Math.min(30, Math.max(10, current + delta));

		const params = new URLSearchParams({
			device_id: String(thermostat.id),
			target_temperature: String(targetTemp)
			//mode: 'auto', // mode needs to be implemented in the future, for now we just set it to auto
		});

		fetch(`http://localhost:8000/devices/thermostat?${params.toString()}`, {
			method: 'POST'
		});
	}
</script>

<article class="rounded-xl border border-line bg-card p-5 shadow-sm transition hover:shadow-md">
	<header class="flex items-start justify-between">
		<div>
			<h2 class="text-xl font-bold">{thermostat.name}</h2>
			<p class="text-sm text-ink-muted">Living Room</p>
		</div>

		{#if thermostat.is_online}
			<p class="rounded-full bg-green-500/10 px-2.5 py-0.5 text-sm font-medium text-green-500">
				· Online
			</p>
		{:else}
			<p class="rounded-full bg-red-500/10 px-2.5 py-0.5 text-sm font-medium text-red-500">
				· Offline
			</p>
		{/if}
	</header>

	<section>
		<p class="pt-6 text-6xl font-semibold tabular-nums">
			{thermostat.temperature_readings[0]?.temperature ?? '--'}°C
		</p>
		<p class="mt-1 text-ink-muted">
			Target: <span class="font-semibold text-ink">{thermostat.target_temp}°C</span>
		</p>
	</section>

	<section class="flex items-center gap-4 py-8">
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

	<hr class="border-line" />

	<footer class="flex items-center justify-between pt-4">
		<p class="text-sm text-ink-muted">{time}</p>
		<a
			href="/thermostat/{thermostat.id}"
			class="rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
			>Open →</a
		>
	</footer>
</article>
