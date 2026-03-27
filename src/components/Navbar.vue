<script setup>
import AppButton from './AppButton.vue'
</script>

<template>
  <header class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100">
    <nav class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <router-link to="/" class="text-xl font-bold text-primary">Rate-YOU</router-link>
      <div class="flex items-center gap-3">
        <router-link to="/login" class="text-sm font-medium text-gray-600 hover:text-primary">Login</router-link>
        <router-link to="/register"><AppButton>Get Started</AppButton></router-link>
      </div>
    </nav>
  </header>
</template>
