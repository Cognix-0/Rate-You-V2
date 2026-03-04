<script setup>
defineProps({ title: String, type: String })
</script>

<template>
  <div class="rounded-xl2 border border-dashed border-indigo-200 bg-indigo-50/50 p-6 min-h-48 flex flex-col items-center justify-center text-center">
    <p class="text-sm uppercase tracking-wide text-indigo-500 font-semibold">{{ type }} placeholder</p>
    <h3 class="mt-2 text-lg font-semibold text-gray-700">{{ title }}</h3>
    <p class="text-sm text-gray-500 mt-2">Connect chart library later (Chart.js / ECharts).</p>
  </div>
</template>
