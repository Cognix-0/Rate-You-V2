<script setup>
defineProps({
  label: String,
  type: { type: String, default: 'text' },
  modelValue: String,
  placeholder: String,
})
defineEmits(['update:modelValue'])
</script>

<template>
  <label class="block space-y-2">
    <span class="text-sm font-medium text-gray-600">{{ label }}</span>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      class="w-full rounded-xl border border-gray-200 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </label>
</template>
