<script lang="ts">
    let connectionMethod = $state<'ble' | 'wifi' | 'manual'>('ble');

    let { onClose }: { onClose: () => void } = $props();
</script>

<!-- Modal overlay -->
<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

    <!-- Click outside to close -->
    <button
        type="button"
        class="absolute inset-0 cursor-default"
        onclick={onClose}
        aria-label="Close modal"
    ></button>

    <!-- Modal card -->
    <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        class="relative z-10 border-2 border-line rounded-lg p-4
               w-full max-w-xl max-h-[90vh] overflow-y-auto
               bg-main py-10"
    >
        <button
            type="button"
            onclick={onClose}
            class="absolute top-3 right-4 text-2xl hover:opacity-60"
            aria-label="Close"
        >
            &times;
        </button>

        <h1 id="modal-title" class="text-2xl uppercase">
            Add Thermostat
        </h1>

        <!-- Connection method -->
        <div class="select border-line w-full max-w-lg mx-auto
                    flex items-center justify-center gap-3 sm:gap-6 md:gap-10
                    px-3 sm:px-4 py-2 rounded-lg my-8">

            <label for="ble" class="cursor-pointer">
                <input
                    type="radio"
                    name="connection"
                    value="ble"
                    id="ble"
                    class="sr-only"
                    bind:group={connectionMethod}
                />
                <span>BLE</span>
            </label>

            <label for="wifi" class="cursor-pointer">
                <input
                    type="radio"
                    name="connection"
                    value="wifi"
                    id="wifi"
                    class="sr-only"
                    bind:group={connectionMethod}
                />
                <span>WIFI</span>
            </label>
            <!--
            <label for="manual" class="cursor-pointer">
                <input
                    type="radio"
                    name="connection"
                    value="manual"
                    id="manual"
                    class="sr-only"
                    bind:group={connectionMethod}
                />
                <span>MANUAL</span>
            </label> -->

        </div>

        <!-- Conditional content -->
        {#if connectionMethod === 'ble'}
            <div>
                <div class="text-md border-2 border-line rounded-lg p-4 my-4">
                    <h1>Instruction</h1>
                    <p>Please follow the instructions to connect your thermostat via Bluetooth.</p>
                    <ul>
                        <li>Step 1: Press the RESET button on your thermostat to put it in pairing mode.</li>
                        <li>Step 2: Put your device in Bluetooth pairing mode.</li>
                        <li>Step 3: Select your thermostat from the list of available devices.</li>
                        <li>Step 4: Continue with the setup process.</li>
                    </ul>
                </div>
                <button class="bg-card text-white font-bold py-2 px-4 rounded-2xl mt-8 mx-auto w-1/2 block">
                    Scan for Thermostats
                </button>
            </div>

        {:else if connectionMethod === 'wifi'}
            <div>
                <div class="text-md border-2 border-line rounded-lg p-4 my-4">
                    <h1>Instruction</h1>
                    <p>Please follow the instructions to connect your thermostat via WiFi.</p>
                    <p>Make sure your device is within range of the thermostat's WiFi network.</p>
                    <ul>
                        <li>Step 1: Press the RESET button on your thermostat and hold it for 5 seconds.</li>
                        <li>Step 2: Select ESP32 WiFi network from the list on your device.</li>
                        <li>Step 3: Connect to the network.</li>
                        <li>Step 4: Continue with the setup process.</li>
                    </ul>
                </div>
                <button class="bg-card text-white font-bold py-2 px-4 rounded-2xl mt-8 mx-auto w-1/2 block">
                    Select WiFi Network
                </button>
            </div>

        {:else if connectionMethod === 'manual'}
            <form>
                <label for="serial-number">Thermostat Serial Number:</label>
                <input
                    type="text"
                    id="serial-number"
                    name="serial_number"
                    class="border-2 border-line rounded-lg p-2 my-2 w-full"
                    placeholder="Enter thermostat serial number"
                    required
                />

                <label for="ssid">SSID:</label>
                <input
                    type="text"
                    id="ssid"
                    name="ssid"
                    class="border-2 border-line rounded-lg p-2 my-2 w-full"
                    placeholder="Enter thermostat WiFi network"
                    required
                />

                <label for="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    class="border-2 border-line rounded-lg p-2 my-2 w-full"
                    placeholder="Enter thermostat WiFi password"
                    required
                />

                <button
                    type="submit"
                    class="bg-card text-white font-bold py-2 px-4
                           rounded-2xl mt-8 mx-auto w-1/2 block"
                >
                    Add Thermostat
                </button>
            </form>
        {/if}

    </div>
</div>