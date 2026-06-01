<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <view class="app-empty app-soft-card">
    <view class="app-empty__icon">
      <text>--</text>
    </view>
    <text class="app-empty__title">
      {{ title }}
    </text>
    <text v-if="description" class="app-empty__description">
      {{ description }}
    </text>
    <view v-if="$slots.actions" class="app-empty__actions">
      <slot name="actions" />
    </view>
  </view>
</template>
