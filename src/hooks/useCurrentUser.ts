import type { MaybeRefOrGetter } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import { queryKeys } from '@/api/core/queryKeys'
import { getCurrentUserApi } from '@/api/endpoints/user'

export function useCurrentUser(enabled: MaybeRefOrGetter<boolean>) {
  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: () => getCurrentUserApi(undefined),
    enabled: computed(() => toValue(enabled)),
  })
}
