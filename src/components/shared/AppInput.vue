<template>
  <div>
    <label v-if="label" class="mb-1.5 block text-sm font-semibold text-slate-700">{{ label }}</label>
    <div class="relative">
      <input
        :value="modelValue"
        :type="resolvedType"
        :placeholder="placeholder"
        :class="showPasswordToggle ? 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 pr-11 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100' : 'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'"
        @input="$emit('update:modelValue', $event.target.value)"
      >
      <button
        v-if="showPasswordToggle && type === 'password'"
        type="button"
        class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        @click="visible = !visible"
      >
        {{ visible ? 'Hide' : 'Show' }}
      </button>
    </div>
    <p v-if="error" class="mt-1.5 text-xs font-medium text-rose-600">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
  showPasswordToggle: { type: Boolean, default: false }
})

defineEmits(['update:modelValue'])

const visible = ref(false)
const resolvedType = computed(() => (props.showPasswordToggle && props.type === 'password' && visible.value ? 'text' : props.type))
</script>
