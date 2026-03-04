<script setup>
import Sidebar from '../components/Sidebar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import ChartPlaceholder from '../components/ChartPlaceholder.vue'

const scores = [
  { name: 'Health Score', value: 72 },
  { name: 'Mental Score', value: 63 },
  { name: 'Education Score', value: 81 },
  { name: 'Work Score', value: 68 },
  { name: 'Relationships Score', value: 59 },
]

const weakest = scores.reduce((min, current) => (current.value < min.value ? current : min), scores[0])
</script>

<template>
  <div class="min-h-screen bg-soft p-4 sm:p-6">
    <div class="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
      <Sidebar />
      <main class="flex-1 space-y-6">
        <section class="grid md:grid-cols-2 gap-6">
          <ChartPlaceholder title="Life Balance Radar" type="Radar chart" />
          <ChartPlaceholder title="Category Score Distribution" type="Bar chart" />
        </section>

        <section class="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
          <AppCard v-for="score in scores" :key="score.name">
            <p class="text-sm text-gray-500">{{ score.name }}</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ score.value }}</p>
          </AppCard>
        </section>

        <AppCard>
          <div class="rounded-xl bg-red-50 border border-red-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p class="text-sm text-red-500 font-semibold">Needs attention</p>
              <p class="text-gray-800 font-medium">Your weakest area is <span class="text-red-600">{{ weakest.name }}</span>.</p>
            </div>
            <router-link to="/improvement"><AppButton variant="gradient">Get Improvement Plan</AppButton></router-link>
          </div>
        </AppCard>
      </main>
    </div>
  </div>
</template>
