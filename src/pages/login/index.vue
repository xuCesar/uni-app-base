<script setup lang="ts">
import { ref } from 'vue'
import { saveAuthPayload } from '@/api/core/auth'
import { loginApi } from '@/api/endpoints/auth'
import PageWrapper from '@/components/PageWrapper/index.vue'
import { toastError, toastSuccess } from '@/feedback'
import { useI18n } from '@/hooks/useI18n'
import { redirectAfterLogin } from '@/router/auth'

const { t } = useI18n()
const account = ref('demo')
const password = ref('123456')
const submitting = ref(false)

async function submit() {
  if (!account.value || !password.value) {
    toastError(new Error('请输入账号和密码'))
    return
  }

  submitting.value = true
  try {
    const payload = await loginApi({
      loginType: 'account',
      account: account.value,
      password: password.value,
    }, {
      showErrorToast: false,
    })

    saveAuthPayload(payload)
    toastSuccess('登录成功')
    redirectAfterLogin()
  }
  catch (error) {
    toastError(error)
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <PageWrapper :title="t('login.appTitle')" :description="t('login.description')">
    <view class="app-card app-card-padding">
      <view class="app-icon-surface">
        <text>U</text>
      </view>
      <text class="app-section-title login-title">
        {{ t('login.entryTitle') }}
      </text>
      <text class="app-section-desc">
        {{ t('login.entryDescription') }}
      </text>

      <view class="login-form">
        <input
          v-model="account"
          class="app-input"
          :placeholder="t('login.accountPlaceholder')"
          placeholder-class="app-input-placeholder"
        >
        <input
          v-model="password"
          class="app-input"
          password
          :placeholder="t('login.passwordPlaceholder')"
          placeholder-class="app-input-placeholder"
        >
        <button class="app-button" :loading="submitting" :disabled="submitting" @tap="submit">
          {{ t('login.submit') }}
        </button>
      </view>
    </view>
  </PageWrapper>
</template>

<style scoped lang="scss">
.login-title {
  margin-top: 24rpx;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-top: 32rpx;
}
</style>
