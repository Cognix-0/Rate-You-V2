<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  full: { type: Boolean, default: false },
})
</script>

<template>
  <button
    class="rounded-xl px-5 py-2.5 font-semibold transition"
    :class="[
      full ? 'w-full' : '',
      variant === 'primary'
        ? 'bg-primary text-white hover:bg-accent shadow-soft'
        : variant === 'gradient'
          ? 'bg-gradient-to-r from-primary to-accent text-white shadow-soft hover:opacity-95'
          : 'bg-white border border-gray-200 text-gray-700 hover:border-primary',
    ]"
  >
    <slot />
  </button>
</template>
