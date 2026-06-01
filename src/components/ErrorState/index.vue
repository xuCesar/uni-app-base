<script setup lang="ts">
import { computed } from 'vue'
import { getFriendlyErrorMessage } from '@/errors'

const props = defineProps<{
  title: string
  error?: unknown
}>()

const message = computed(() => getFriendlyErrorMessage(props.error))
</script>

<template>
  <view class="app-error-card app-state">
    <view class="app-danger-icon-surface app-state__icon">
      <text>!</text>
    </view>
    <text class="app-state__title app-text-danger">
      {{ title }}
    </text>
    <text class="app-state__description">
      {{ message }}
    </text>
    <view v-if="$slots.actions" class="app-state__actions">
      <slot name="actions" />
    </view>
  </view>
</template>
