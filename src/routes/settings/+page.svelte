<script lang="ts">
    import Sidebar from '#lib/components/layout/Sidebar.svelte';
    import Navigation from '#lib/components/layout/Navigation.svelte';
    import ThermostatAdd from '#lib/components/thermostat/ThermostatAdd.svelte';
    let { data } = $props();
    let showAddThermostat = $state(false);
</script>


<div class="flex min-h-screen">
    <Sidebar {data} onAddThermostat={() => showAddThermostat = true} />

    <div class="flex flex-1 flex-col ">
        <Navigation />

        <main class="ml-40 mr-40">
            <header class="py-4">
                <h1 class="text-2xl font-semibold">Settings</h1>
                <p class="text-gray-500">
                    Configure your smart thermostats and application preferences.
                </p>
            </header>

            <div>
        <section class="settings-section">
            <h1>Appearance</h1>
            <p></p>
            <div class="options">
                <div class="option grid grid-cols-2">
                    <div class="title float-right">
                        <h2>Theme</h2>
                        <p>Select theme</p>
                    </div>
                    <div class="select">
                        <label for="light" class="">
                            <input type="radio" name="theme_select" id="light" value="light" checked class="sr-only" onclick={() => document.documentElement.classList.remove('dark')}>
                            <span>Light</span>
                        </label>
                        <label for="dark" class="">
                            <input type="radio" name="theme_select" id="dark" value="dark" class="sr-only" checked onclick={() => document.documentElement.classList.add('dark')}>
                            <span>Dark</span>
                        </label>
                    </div>
                </div>
                <hr class="">
                <div class="option grid grid-cols-2">
                    <div class="title float-right">
                        <h2>Temperature unit</h2>
                        <p>Select temperature unit</p>
                    </div>
                    <div class="select">
                        <label for="celsius">
                            <input type="radio" name="temp_select" id="celsius" value="celsius" checked class="sr-only" onclick={() => document.documentElement.setAttribute('data-temp-unit', 'celsius')}>
                            <span>Celsius</span>
                        </label>
                        <label for="fahrenheit">
                            <input type="radio" name="temp_select" id="fahrenheit" value="fahrenheit" class="sr-only" onclick={() => document.documentElement.setAttribute('data-temp-unit', 'fahrenheit')}>
                            <span>Fahrenheit</span>
                        </label>
                    </div>
                </div>
            </div>
        </section>

        <section class="settings-section">
            <h1>Data</h1>
            <p></p>
            <div class="options">
                <div class="option">
                    <div class="title float-right">
                        <h2>Refresh interval</h2>
                        <p>Select how frequently the data refreshes</p>
                    </div>
                    <div class="select border w-max h-max flex items-center justify-center gap-2 px-4 py-2 rounded-lg">
                        
                        <label for="interval-1">
                            <input type="radio" name="update" id="interval-1" checked class="sr-only">
                            <span>1min</span>
                        </label>
                        
                        <label for="interval-5">
                            <input type="radio" name="update" id="interval-5" class="sr-only">
                            <span>5min</span>
                        </label>
                        
                        <label for="interval-10">
                            <input type="radio" name="update" id="interval-10" class="sr-only">
                            <span>10min</span>
                        </label>
                    </div>
                </div>
            </div>
        </section>

        <section class="settings-section">
            <h1>About Smart Thermostat</h1>
            <p>Made by one dumb dumb.</p>
            <div class="options">
                <div class="option grid grid-cols-2">
                    <div class="title float-right">
                        <h2>Version</h2>
                        <p>Current web UI version</p>
                    </div>
                    <div class="select">
                        <span>v1.0.0</span>
                    </div>
                </div>
            </div>
        </section>
    </div>

            <!-- old shi --><!--
            <section class="grid grid-cols-1 gap-4 pt-5 md:grid-cols-2">
                <article class="rounded-lg bg-white p-4 shadow">
                    <header>
                        <h2 class="text-xl font-bold">Thermostat Settings</h2>
                        <p class="text-gray-500">
                            Configure your thermostat preferences.
                        </p>
                    </header>

                    <section class="py-6">
                        <div class="pb-4">
                            <label class="text-gray-700">
                                Thermostat name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Living Room"
                                class="mt-2 w-full rounded-lg bg-gray-100 px-4 py-2"
                            />
                        </div>

                        <div class="pb-4">
                            <label class="text-gray-700">
                                Temperature unit
                            </label>

                            <select
                                name="unit"
                                class="mt-2 w-full rounded-lg bg-gray-100 px-4 py-2"
                            >
                                <option value="celsius">Celsius</option>
                                <option value="fahrenheit">Fahrenheit</option>
                            </select>
                        </div>

                        <div class="pb-4">
                            <label class="text-gray-700">
                                Mode
                            </label>

                            <select
                                name="mode"
                                class="mt-2 w-full rounded-lg bg-gray-100 px-4 py-2"
                            >
                                <option value="heat">Heat</option>
                                <option value="cool">Cool</option>
                                <option value="auto">Auto</option>
                            </select>
                        </div>

                        <div>
                            <label class="text-gray-700">
                                Set temperature
                            </label>

                            <input
                                type="number"
                                name="temperature"
                                min="10"
                                max="30"
                                step="0.5"
                                class="mt-2 w-full rounded-lg bg-gray-100 px-4 py-2"
                            />
                        </div>
                    </section>

                    <button
                        type="submit"
                        class="rounded-full bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    >
                        Save settings
                    </button>
                </article>

                <article class="rounded-lg bg-white p-4 shadow">
                    <header>
                        <h2 class="text-xl font-bold">Application Settings</h2>
                        <p class="text-gray-500">
                            Configure general application preferences.
                        </p>
                    </header>

                    <section class="py-6">
                        <div class="pb-4">
                            <h3 class="font-bold">Temperature display</h3>
                            <p class="text-gray-500">
                                Temperatures are currently displayed in Celsius.
                            </p>
                        </div>

                        <div class="pb-4">
                            <h3 class="font-bold">Notifications</h3>
                            <p class="text-gray-500">
                                Configure thermostat notifications and alerts.
                            </p>
                        </div>

                        <div>
                            <h3 class="font-bold">Connection</h3>
                            <p class="text-gray-500">
                                Configure how the application communicates with your thermostats.
                            </p>
                        </div>
                    </section>
                    
                </article>
            </section>
            -->
        </main>
    </div>
</div>


{#if showAddThermostat}
    <ThermostatAdd
        onClose={() => showAddThermostat = false}
    />
{/if}