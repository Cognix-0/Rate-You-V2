<script setup>
import { reactive } from 'vue'
import FormInput from '../components/FormInput.vue'
import AppButton from '../components/AppButton.vue'

const form = reactive({ email: '', password: '' })
</script>

<template>
  <div class="min-h-screen bg-soft flex items-center justify-center p-4">
    <div class="w-full max-w-md rounded-xl2 bg-white p-8 shadow-soft border border-gray-100 space-y-5">
      <h1 class="text-2xl font-bold text-gray-900 text-center">Welcome back</h1>
      <FormInput v-model="form.email" type="email" label="Email" placeholder="you@example.com" />
      <FormInput v-model="form.password" type="password" label="Password" placeholder="••••••••" />
      <AppButton variant="gradient" full>Login</AppButton>
    </div>
  </div>
</template>
