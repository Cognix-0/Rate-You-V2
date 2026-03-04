<script setup>
import Sidebar from '../components/Sidebar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'

const coaches = [
  { name: 'Lina Carter', specialty: 'Fitness', rating: 4.8, description: 'Build sustainable routines for energy and confidence.' },
  { name: 'Ryan Cole', specialty: 'Mental', rating: 4.9, description: 'Mindset coaching for calm focus and resilience.' },
  { name: 'Sara Kim', specialty: 'Career', rating: 4.7, description: 'Career strategy for students and early professionals.' },
  { name: 'Maya Brooks', specialty: 'Fitness', rating: 4.6, description: 'Personalized movement plans for busy schedules.' },
]
</script>

<template>
  <div class="min-h-screen bg-soft p-4 sm:p-6">
    <div class="mx-auto max-w-7xl flex flex-col lg:flex-row gap-6">
      <Sidebar />
      <main class="flex-1">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">Coach Marketplace</h1>
        <section class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <AppCard v-for="coach in coaches" :key="coach.name">
            <div class="w-14 h-14 rounded-full bg-indigo-100 mb-4" />
            <h2 class="font-semibold text-gray-900">{{ coach.name }}</h2>
            <p class="inline-block mt-2 text-xs rounded-full bg-indigo-100 text-primary px-3 py-1">{{ coach.specialty }}</p>
            <p class="mt-2 text-sm text-gray-600">⭐ {{ coach.rating }}</p>
            <p class="mt-3 text-gray-600 text-sm">{{ coach.description }}</p>
            <div class="mt-5">
              <AppButton variant="gradient">Book Session</AppButton>
            </div>
          </AppCard>
        </section>
      </main>
    </div>
  </div>
</template>
