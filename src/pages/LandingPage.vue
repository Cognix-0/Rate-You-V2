<script setup>
import Navbar from '../components/Navbar.vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const steps = ['Answer Questions', 'Analyze Scores', 'Get Personalized Guidance']
const features = ['Life Area Scoring', 'Smart Recommendation Engine', 'Progress Tracking', 'Coach Marketplace']
</script>

<template>
  <div>
    <Navbar />
    <main>
      <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900">Rate Yourself. Improve Yourself. Become Better.</h1>
        <p class="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">Analyze your life balance using structured evaluation and smart recommendations.</p>
        <router-link to="/assessment" class="inline-block mt-8"><AppButton variant="gradient">Start Assessment</AppButton></router-link>
      </section>

      <section class="bg-soft py-16">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 class="text-2xl font-bold text-center text-gray-900 mb-10">How It Works</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <AppCard v-for="(step, i) in steps" :key="step">
              <div class="w-10 h-10 rounded-xl bg-indigo-100 text-primary font-bold flex items-center justify-center">{{ i + 1 }}</div>
              <h3 class="mt-4 font-semibold text-gray-800">{{ step }}</h3>
            </AppCard>
          </div>
        </div>
      </section>

      <section class="py-16">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 class="text-2xl font-bold text-center text-gray-900 mb-10">Features</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AppCard v-for="feature in features" :key="feature">
              <h3 class="font-semibold text-gray-800">{{ feature }}</h3>
            </AppCard>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
      About | Contact | Privacy
    </footer>
  </div>
</template>
