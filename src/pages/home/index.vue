<script setup lang="ts">
import EmptyState from '@/components/EmptyState/index.vue'
import PageWrapper from '@/components/PageWrapper/index.vue'
import { RouteName } from '@/constants/routes'
import { useAuthGuard } from '@/hooks/useAuthGuard'
import { useI18n } from '@/hooks/useI18n'
import { navigateTo } from '@/router'

useAuthGuard()

const { t } = useI18n()
</script>

<template>
  <PageWrapper :title="t('home.title')" :description="t('home.description')">
    <template #actions>
      <button class="app-warn-button home-profile-button" @tap="navigateTo(RouteName.PROFILE)">
        {{ t('home.profileAction') }}
      </button>
    </template>

    <view class="app-card app-card-padding">
      <view class="app-icon-surface">
        <text>⌂</text>
      </view>
      <text class="app-section-title home-section-title">
        {{ t('home.integratedTitle') }}
      </text>
      <text class="app-section-desc">
        {{ t('home.integratedDescription') }}
      </text>
    </view>

    <view class="app-grid">
      <view class="app-soft-card app-feature-card">
        <text class="app-feature-card__icon feature-success">
          ◇
        </text>
        <text class="app-feature-card__label">
          {{ t('home.stateManagement') }}
        </text>
        <text class="app-feature-card__value">
          Pinia
        </text>
      </view>
      <view class="app-soft-card app-feature-card">
        <text class="app-feature-card__icon feature-purple">
          ◈
        </text>
        <text class="app-feature-card__label">
          {{ t('home.serverState') }}
        </text>
        <text class="app-feature-card__value">
          Vue Query
        </text>
      </view>
    </view>

    <EmptyState :title="t('home.emptyTitle')" :description="t('home.emptyDescription')">
      <template #actions>
        <button class="app-button" @tap="navigateTo(RouteName.PROFILE)">
          {{ t('home.goProfile') }}
        </button>
      </template>
    </EmptyState>
  </PageWrapper>
</template>

<style scoped lang="scss">
.home-profile-button {
  min-width: 116rpx;
}

.home-section-title {
  margin-top: 24rpx;
}

.feature-success {
  color: var(--app-success);
}

.feature-purple {
  color: var(--app-purple);
}
</style>
