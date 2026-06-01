<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <view class="app-state app-soft-card">
    <view class="app-spinner" />
    <text class="app-state__title">
      {{ title }}
    </text>
    <text v-if="description" class="app-state__description">
      {{ description }}
    </text>
  </view>
</template>
