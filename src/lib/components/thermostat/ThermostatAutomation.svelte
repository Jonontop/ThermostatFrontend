<script>
    let {
        automationRules = [],
        onAdd,
        onToggle,
        onEdit,
        onDelete,
    } = $props();
 
    // Create / Edit modal state
    let showModal = $state(false);
    let editingId = $state(null);
    let openMenuId = $state(null);

    let form = $state({
        name: '',
        schedule: 'Every day at 8:00 AM',
        trigger: 'At 8:00 AM',
        action: 'Turn on thermostat',
        active: true,
    });

    // Local fallback list if parent doesn't pass callbacks
    let localRules = $state(null);
    let rules = $derived(localRules ?? automationRules);

    function syncLocalRules() {
        if (localRules === null) {
            localRules = structuredClone(automationRules);
        }
    }

    function openAddModal() {
        editingId = null;
        openMenuId = null;
        form = {
            name: '',
            schedule: 'Every day at 8:00 AM',
            trigger: 'At 8:00 AM',
            action: 'Turn on thermostat',
            active: true,
        };
        showModal = true;
    }

    function openEditModal(rule) {
        editingId = rule.id;
        openMenuId = null;
        form = {
            name: rule.name,
            schedule: rule.schedule,
            trigger: rule.trigger,
            action: rule.action,
            active: rule.active,
        };
        showModal = true;
    }

    function closeModal() {
        showModal = false;
        editingId = null;
    }

    function handleSave(event) {
        event.preventDefault();
        const payload = {
            id: editingId ?? crypto.randomUUID(),
            name: form.name.trim() || 'Untitled Automation',
            schedule: form.schedule.trim() || 'Custom schedule',
            trigger: form.trigger.trim() || 'Scheduled time',
            action: form.action.trim() || 'Adjust thermostat',
            active: form.active,
        };

        if (editingId) {
            if (onEdit) {
                onEdit(payload);
            } else {
                syncLocalRules();
                localRules = localRules.map((r) => (r.id === editingId ? payload : r));
            }
        } else {
            if (onAdd) {
                onAdd(payload);
            } else {
                syncLocalRules();
                localRules = [...localRules, payload];
            }
        }

        closeModal();
    }

    function handleToggle(rule) {
        const nextActive = !rule.active;
        if (onToggle) {
            onToggle(rule.id, nextActive);
        } else {
            syncLocalRules();
            localRules = localRules.map((r) =>
                r.id === rule.id ? { ...r, active: nextActive } : r
            );
        }
    }

    function handleDelete(rule) {
        openMenuId = null;
        if (onDelete) {
            onDelete(rule.id);
        } else {
            syncLocalRules();
            localRules = localRules.filter((r) => r.id !== rule.id);
        }
    }

    function toggleMenu(id) {
        openMenuId = openMenuId === id ? null : id;
    }
</script>

<article class="rounded-lg bg-card p-4 shadow">
    <header class="flex items-center justify-between">
        <div>
            <h2 class="text-xl font-bold">Automation</h2>
            <p class="text-gray-500">Configure thermostat automation rules</p>
        </div>
        <button
            type="button"
            onclick={openAddModal}
            class="rounded-sm bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
            Add Automation
        </button>
    </header>

    <hr class="my-4 border-line" />

    <section class="pt-2">
        {#if rules.length > 0}
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {#each rules as rule (rule.id)}
                    <div class="relative flex flex-col rounded-2xl border border-line bg-card/50 p-6">
                        <div class="flex items-start justify-between gap-4">
                            <div class="mb-4">
                                <h3 class="text-lg font-semibold">{rule.name}</h3>
                                <p class="text-sm text-gray-500">{rule.schedule}</p>
                            </div>

                            <div class="flex items-center gap-2 shrink-0">
                                <span
                                    class="rounded-2xl border px-3 py-0.5 text-sm font-medium transition-colors
                                        {rule.active
                                            ? 'border-green-800 bg-green-100 text-green-800'
                                            : 'border-gray-300 bg-gray-100 text-gray-600'}"
                                >
                                    {rule.active ? 'Active' : 'Inactive'}
                                </span>

                                <label class="inline-flex cursor-pointer items-center select-none">
                                    <input
                                        type="checkbox"
                                        checked={rule.active}
                                        onchange={() => handleToggle(rule)}
                                        class="sr-only peer"
                                        aria-label={`Toggle ${rule.name}`}
                                    />
                                    <span
                                        class="relative h-7 w-12 rounded-full bg-slate-300 transition-colors duration-200
                                            peer-checked:bg-[#141c27]
                                            peer-focus-visible:ring-2 peer-focus-visible:ring-slate-500 peer-focus-visible:ring-offset-2
                                            after:absolute after:top-0.5 after:left-0.5 after:h-6 after:w-6 after:rounded-full
                                            after:bg-white after:shadow-sm after:transition-transform after:duration-200
                                            after:content-[''] peer-checked:after:translate-x-5"
                                    ></span>
                                </label>

                                <div class="relative">
                                    <button
                                        type="button"
                                        onclick={() => toggleMenu(rule.id)}
                                        class="ml-1 rounded-sm bg-gray-200 px-3 py-1.5 text-gray-700 hover:bg-gray-300"
                                        aria-expanded={openMenuId === rule.id}
                                        aria-label={`Actions for ${rule.name}`}
                                    >
                                        ...
                                    </button>

                                    {#if openMenuId === rule.id}
                                        <div
                                            class="absolute right-0 z-20 mt-1 w-32 rounded-lg border border-line bg-card py-1 shadow-lg"
                                        >
                                            <button
                                                type="button"
                                                onclick={() => openEditModal(rule)}
                                                class="block w-full px-3 py-1.5 text-left text-sm hover:bg-gray-100"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onclick={() => handleDelete(rule)}
                                                class="block w-full px-3 py-1.5 text-left text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    {/if}
                                </div>
                            </div>
                        </div>

                        <hr class="border-line" />

                        <div class="flex justify-between pt-4 text-sm">
                            <p>{rule.trigger}</p>
                            <p class="font-medium">{rule.action}</p>
                        </div>
                    </div>
                {/each}
            </div>
        {:else}
            <p>No automation rules found.</p>
        {/if}
    </section>
</article>

{#if showModal}
    <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="automation-modal-title"
    >
        <div class="w-full max-w-md rounded-xl border border-line bg-card p-6 shadow-xl">
            <h3 id="automation-modal-title" class="text-lg font-bold">
                {editingId ? 'Edit Automation' : 'Add Automation'}
            </h3>

            <form onsubmit={handleSave} class="mt-4 space-y-4">
                <div>
                    <label class="block text-sm font-medium" for="rule-name">Name</label>
                    <input
                        id="rule-name"
                        type="text"
                        required
                        bind:value={form.name}
                        placeholder="Morning Warmup"
                        class="mt-1 w-full rounded-md border border-line bg-transparent px-3 py-2"
                    />
                </div>

                <div>
                    <label class="block text-sm font-medium" for="rule-schedule">Schedule</label>
                    <input
                        id="rule-schedule"
                        type="text"
                        bind:value={form.schedule}
                        placeholder="Every day at 8:00 AM"
                        class="mt-1 w-full rounded-md border border-line bg-transparent px-3 py-2"
                    />
                </div>

                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label class="block text-sm font-medium" for="rule-trigger">Trigger</label>
                        <input
                            id="rule-trigger"
                            type="text"
                            bind:value={form.trigger}
                            placeholder="At 8:00 AM"
                            class="mt-1 w-full rounded-md border border-line bg-transparent px-3 py-2"
                        />
                    </div>

                    <div>
                        <label class="block text-sm font-medium" for="rule-action">Action</label>
                        <input
                            id="rule-action"
                            type="text"
                            bind:value={form.action}
                            placeholder="Set to 21°C"
                            class="mt-1 w-full rounded-md border border-line bg-transparent px-3 py-2"
                        />
                    </div>
                </div>

                <label class="flex items-center gap-2 text-sm">
                    <input type="checkbox" bind:checked={form.active} />
                    Active immediately
                </label>

                <div class="flex justify-end gap-2 pt-2">
                    <button
                        type="button"
                        onclick={closeModal}
                        class="rounded-sm bg-gray-200 px-4 py-2 text-gray-700 hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        class="rounded-sm bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    </div>
{/if}