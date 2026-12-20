<script lang="ts">
    import { onMount } from 'svelte';
    import Chart from 'chart.js/auto';

    let canvas: HTMLCanvasElement;
    let { data } = $props();
    let times = $derived(
    data.map(reading =>
        new Date(reading.recorded_at).toLocaleTimeString('sl-SI', {
            hour: '2-digit',
            minute: '2-digit'
        })
    )
);
    

    onMount(() => {
        new Chart(canvas, {
            type: 'line',
            data: {
                labels: times,
                datasets: [
                    {
                        label: 'Temperature',
                        data: data.map(reading => reading.temperature),
                    }
                ]
            }
        });
    });
</script>

<article class="rounded-lg bg-card p-4 shadow">
    <header>
        <h2 class="text-xl font-bold">Temperature History</h2>
        <p class="text-gray-500">
            Temperature over time
        </p>
    </header>

    <section class="py-6">
        <canvas bind:this={canvas}></canvas>
    </section>
</article>