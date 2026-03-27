<script setup>
const links = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Improvement Plan', path: '/improvement' },
  { label: 'Profile', path: '/profile' },
  { label: 'Coaches', path: '/coaches' },
]
</script>

<template>
  <aside class="w-full lg:w-64 bg-soft border-r border-gray-200 p-5 rounded-xl2">
    <h2 class="text-lg font-bold text-primary mb-6">Rate-YOU</h2>
    <div class="space-y-2">
      <router-link
        v-for="link in links"
        :key="link.path"
        :to="link.path"
        class="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-white hover:text-primary"
        active-class="bg-white text-primary shadow-soft"
      >
        {{ link.label }}
      </router-link>
    </div>
  </aside>
</template>
