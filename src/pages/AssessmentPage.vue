<script setup>
import { computed, ref } from 'vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const categories = [
  { name: 'Health & Physical', questions: ['How active are you weekly?', 'How consistent is your sleep?', 'How balanced is your diet?', 'How energetic do you feel?'] },
  { name: 'Mental Health', questions: ['How often do you feel calm?', 'How well do you handle stress?', 'How positive are your thoughts?', 'How often do you rest intentionally?'] },
  { name: 'Education', questions: ['How focused are your studies?', 'How regularly do you review?', 'How engaged are you in learning?', 'How clear are your learning goals?'] },
  { name: 'Work', questions: ['How productive are your days?', 'How confident are you at work?', 'How well do you manage time?', 'How aligned is your work with goals?'] },
  { name: 'Relationships', questions: ['How supported do you feel?', 'How often do you connect deeply?', 'How healthy is your communication?', 'How balanced is your social life?'] },
]

const currentStep = ref(0)
const answers = ref(categories.map((c) => c.questions.map(() => 3)))

const progress = computed(() => ((currentStep.value + 1) / categories.length) * 100)
const canPrevious = computed(() => currentStep.value > 0)
const isLastStep = computed(() => currentStep.value === categories.length - 1)

const nextStep = () => {
  if (!isLastStep.value) currentStep.value += 1
}
const previousStep = () => {
  if (canPrevious.value) currentStep.value -= 1
}

const submitAssessment = () => {
  alert('Assessment submitted! Placeholder scoring logic executed.')
}
</script>

<template>
  <div class="min-h-screen bg-soft">
    <div class="mx-auto max-w-4xl p-4 sm:p-8">
      <AppCard>
        <h1 class="text-2xl font-bold text-gray-900">Life Assessment</h1>
        <div class="mt-5 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full bg-primary" :style="{ width: `${progress}%` }" />
        </div>
        <p class="mt-2 text-sm text-gray-500">Step {{ currentStep + 1 }} of {{ categories.length }}</p>

        <div class="mt-8 space-y-6">
          <h2 class="text-xl font-semibold text-gray-800">{{ categories[currentStep].name }}</h2>
          <div v-for="(question, qIndex) in categories[currentStep].questions" :key="question" class="space-y-2">
            <p class="font-medium text-gray-700">{{ question }}</p>
            <input
              v-model.number="answers[currentStep][qIndex]"
              type="range"
              min="1"
              max="5"
              class="w-full accent-primary"
            />
            <div class="text-sm text-gray-500">Score: {{ answers[currentStep][qIndex] }} / 5</div>
          </div>
        </div>

        <div class="mt-8 flex justify-between">
          <AppButton variant="secondary" @click="previousStep">Previous</AppButton>
          <AppButton v-if="!isLastStep" @click="nextStep">Next</AppButton>
          <AppButton v-else variant="gradient" @click="submitAssessment">Analyze My Life</AppButton>
        </div>
      </AppCard>
    </div>
  </div>
</template>
