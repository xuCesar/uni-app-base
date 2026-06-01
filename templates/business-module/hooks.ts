import type { MaybeRefOrGetter } from 'vue'
import type { ExampleListParams } from './module'
import { useQuery } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import { getExampleListApi } from './module'

export function useExampleList(params: MaybeRefOrGetter<ExampleListParams>) {
  return useQuery({
    queryKey: computed(() => ['exampleList', toValue(params)]),
    queryFn: () => getExampleListApi(toValue(params)),
  })
}
