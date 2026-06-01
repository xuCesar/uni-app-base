<script setup lang="ts">
import { computed } from 'vue'
import { useSyncNativeI18n } from '@/hooks/useI18n'
import { useSyncNativeTheme, useTheme } from '@/hooks/useTheme'

const props = defineProps<{
  title: string
  description?: string
  contentClass?: string
}>()

const { themeClass } = useTheme()
const pageClass = computed(() => `app-page ${themeClass.value}`)

useSyncNativeTheme()
useSyncNativeI18n(() => props.title)
</script>

<template>
  <view :class="pageClass">
    <view class="app-page__inner">
      <view class="app-header">
        <view class="app-header__body">
          <view class="app-header__main">
            <text class="app-header__title">
              {{ title }}
            </text>
            <text v-if="description" class="app-header__description">
              {{ description }}
            </text>
          </view>
          <view v-if="$slots.actions" class="app-header__actions">
            <slot name="actions" />
          </view>
        </view>
      </view>
      <view class="app-content" :class="[contentClass]">
        <slot />
      </view>
    </view>
  </view>
</template>
