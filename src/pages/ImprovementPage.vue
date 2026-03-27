<script setup>
import Sidebar from '../components/Sidebar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'

const weakestAreas = ['Relationships', 'Mental Health', 'Work']
const actions = [
  'Schedule two focused social check-ins this week.',
  'Add a 15-minute daily mindfulness practice.',
  'Use a time-blocking plan for top 3 daily tasks.',
]
const habits = ['Morning walk 20 min', 'Evening reflection journal', 'Weekly goals review']
</script>

<template>
  <div class="min-h-screen bg-soft p-4 sm:p-6">
    <div class="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
      <Sidebar />
      <main class="flex-1 space-y-6">
        <AppCard>
          <h1 class="text-2xl font-bold text-gray-900">Improvement Plan</h1>
          <p class="mt-3 text-gray-600">Weakest 3 life areas: <span class="font-semibold">{{ weakestAreas.join(', ') }}</span></p>
        </AppCard>

        <AppCard>
          <h2 class="text-lg font-semibold text-gray-900 mb-3">Recommended Actions</h2>
          <ul class="list-disc pl-5 space-y-2 text-gray-700">
            <li v-for="action in actions" :key="action">{{ action }}</li>
          </ul>
        </AppCard>

        <section class="grid md:grid-cols-3 gap-4">
          <AppCard v-for="habit in habits" :key="habit">
            <p class="font-medium text-gray-800">{{ habit }}</p>
          </AppCard>
        </section>

        <AppCard>
          <h2 class="text-lg font-semibold text-gray-900">Improvement Projection</h2>
          <p class="mt-2 text-gray-600">If you follow the plan consistently for 6 weeks, your weakest categories are projected to improve by 12–18%.</p>
          <div class="mt-5">
            <AppButton variant="gradient">Start Tracking</AppButton>
          </div>
        </AppCard>
      </main>
    </div>
  </div>
</template>
