<script setup>
import Sidebar from '../components/Sidebar.vue'
import AppCard from '../components/AppCard.vue'
import ChartPlaceholder from '../components/ChartPlaceholder.vue'

const history = [
  { date: '2026-01-15', score: 66 },
  { date: '2026-02-15', score: 71 },
  { date: '2026-03-01', score: 74 },
]
</script>

<template>
  <div class="min-h-screen bg-soft p-4 sm:p-6">
    <div class="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
      <Sidebar />
      <main class="flex-1 space-y-6">
        <AppCard>
          <h1 class="text-2xl font-bold text-gray-900">Profile</h1>
          <div class="mt-4 grid sm:grid-cols-2 gap-4 text-gray-700">
            <p><span class="font-semibold">Name:</span> Alex Student</p>
            <p><span class="font-semibold">Role:</span> University Student</p>
            <p><span class="font-semibold">Email:</span> alex@example.com</p>
            <p><span class="font-semibold">Goal:</span> Better life balance</p>
          </div>
        </AppCard>

        <AppCard>
          <h2 class="text-lg font-semibold text-gray-900 mb-3">Assessment History</h2>
          <div class="space-y-2">
            <div v-for="item in history" :key="item.date" class="rounded-xl bg-soft p-3 flex justify-between">
              <span>{{ item.date }}</span>
              <span class="font-semibold text-primary">{{ item.score }}</span>
            </div>
          </div>
        </AppCard>

        <ChartPlaceholder title="Progress Over Time" type="Line chart" />
      </main>
    </div>
  </div>
</template>
