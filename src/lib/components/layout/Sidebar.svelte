<script lang="ts">
	let { data, onAddThermostat } = $props();
</script>
<aside class="hidden sm:block md:block w-64 p-4 min-h-screen md:w-45 lg:w-64">
    <h2 class="p-2">Project Name</h2>
    <ul>
        <li class="sidebar-button"><a href="/dashboard"><span class="material-symbols-outlined">dashboard</span> Dashboard</a></li>
        <li class="sidebar-button"><a href="/settings"><span class="material-symbols-outlined">settings</span> Settings</a></li>
        <li class="sidebar-button m-0"><button type="button" onclick={onAddThermostat}><span class="material-symbols-outlined">add</span> Add thermostat</button></li>
    </ul>
    <h2 class="pt-5 p-2">Thermostats</h2>
    <ul>
        {#each data.thermostats as thermostat (thermostat.id)}
            <li class="sidebar-button"><a href="/thermostat/{thermostat.id}"><span class="material-symbols-outlined">thermometer</span> {thermostat.name}</a></li>
        {/each}
    </ul>
</aside>

