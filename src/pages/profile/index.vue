<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { clearAuthState } from '@/api/core/auth'
import ErrorState from '@/components/ErrorState/index.vue'
import LoadingState from '@/components/LoadingState/index.vue'
import PageWrapper from '@/components/PageWrapper/index.vue'
import { RouteName } from '@/constants/routes'
import { useAuthGuard } from '@/hooks/useAuthGuard'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { useI18n } from '@/hooks/useI18n'
import { useTheme } from '@/hooks/useTheme'
import { LOCALE_OPTIONS } from '@/i18n'
import { reLaunch } from '@/router'
import { useUserStore } from '@/stores/user'
import { THEME_OPTIONS } from '@/theme'

useAuthGuard()

const userStore = useUserStore()
const { isLogged } = storeToRefs(userStore)
const { effectiveTheme, themeSwitchEnabled, setTheme, setThemeSwitchEnabled } = useTheme()
const { effectiveLocale, i18nEnabled, setLocale, setI18nEnabled, t } = useI18n()
const currentUserQuery = useCurrentUser(isLogged)

const nickname = computed(() => currentUserQuery.data.value?.nickname || t('profile.unconnectedUser'))

function readSwitchValue(event: Event) {
  return (event as unknown as { detail?: { value?: boolean } }).detail?.value === true
}

function handleThemeSwitchChange(event: Event) {
  setThemeSwitchEnabled(readSwitchValue(event))
}

function handleI18nSwitchChange(event: Event) {
  setI18nEnabled(readSwitchValue(event))
}

function logout() {
  clearAuthState()
  reLaunch(RouteName.LOGIN)
}
</script>

<template>
  <PageWrapper :title="t('profile.title')" :description="t('profile.description')">
    <template #actions>
      <button class="app-warn-button profile-logout-button" @tap="logout">
        {{ t('common.logout') }}
      </button>
    </template>

    <LoadingState
      v-if="currentUserQuery.isLoading.value"
      :title="t('profile.loadingTitle')"
      :description="t('profile.loadingDescription')"
    />

    <ErrorState
      v-else-if="currentUserQuery.isError.value"
      :title="t('profile.errorTitle')"
      :error="currentUserQuery.error.value"
    >
      <template #actions>
        <button class="app-button" @tap="currentUserQuery.refetch()">
          {{ t('common.reload') }}
        </button>
      </template>
    </ErrorState>

    <template v-else>
      <view class="app-card app-card-padding">
        <view class="app-icon-surface">
          <text>人</text>
        </view>
        <text class="app-section-title profile-section-title">
          {{ t('profile.userInfoTitle') }}
        </text>
        <text class="app-section-desc">
          {{ t('profile.currentUser', { nickname }) }}
        </text>
      </view>

      <view class="app-card app-card-padding">
        <text class="app-section-title">
          {{ t('profile.themeTitle') }}
        </text>
        <text class="app-section-desc">
          {{ t('profile.themeDescription') }}
        </text>

        <view class="app-soft-card app-card-padding profile-setting-row">
          <view class="app-row">
            <view class="app-row__main">
              <text class="profile-setting-title">
                {{ t('profile.themeSwitchTitle') }}
              </text>
              <text class="profile-setting-desc">
                {{ t('profile.themeSwitchDescription') }}
              </text>
            </view>
            <switch :checked="themeSwitchEnabled" color="#2563eb" @change="handleThemeSwitchChange" />
          </view>
        </view>

        <view class="app-grid profile-options">
          <button
            v-for="option in THEME_OPTIONS"
            :key="option.value"
            class="app-option" :class="[option.value === effectiveTheme ? 'app-option--active' : '']"
            :disabled="!themeSwitchEnabled"
            @tap="setTheme(option.value)"
          >
            {{ t(`theme.${option.value}`) }}
          </button>
        </view>
      </view>

      <view class="app-card app-card-padding">
        <text class="app-section-title">
          {{ t('profile.i18nTitle') }}
        </text>
        <text class="app-section-desc">
          {{ t('profile.i18nDescription') }}
        </text>

        <view class="app-soft-card app-card-padding profile-setting-row">
          <view class="app-row">
            <view class="app-row__main">
              <text class="profile-setting-title">
                {{ t('profile.i18nSwitchTitle') }}
              </text>
              <text class="profile-setting-desc">
                {{ t('profile.i18nSwitchDescription') }}
              </text>
            </view>
            <switch :checked="i18nEnabled" color="#2563eb" @change="handleI18nSwitchChange" />
          </view>
        </view>

        <view class="app-grid profile-options">
          <button
            v-for="option in LOCALE_OPTIONS"
            :key="option.value"
            class="app-option" :class="[option.value === effectiveLocale ? 'app-option--active' : '']"
            :disabled="!i18nEnabled"
            @tap="setLocale(option.value)"
          >
            {{ option.label }}
          </button>
        </view>
      </view>

      <view class="app-soft-card app-card-padding">
        <text class="app-section-title">
          {{ t('profile.frameworkTitle') }}
        </text>
        <text class="app-section-desc">
          {{ t('profile.frameworkDescription') }}
        </text>
      </view>
    </template>
  </PageWrapper>
</template>

<style scoped lang="scss">
.profile-logout-button {
  min-width: 116rpx;
}

.profile-section-title,
.profile-setting-row,
.profile-options {
  margin-top: 24rpx;
}

.profile-setting-title {
  display: block;
  color: var(--app-text-primary);
  font-size: 28rpx;
  font-weight: 700;
  line-height: 1.45;
}

.profile-setting-desc {
  display: block;
  margin-top: 8rpx;
  color: var(--app-text-muted);
  font-size: 24rpx;
  line-height: 1.55;
}
</style>
