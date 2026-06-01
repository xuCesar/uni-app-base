import type { MaybeRefOrGetter } from 'vue'
import type { TemplateListParams } from './module'
import { useQuery } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import { getTemplateListApi } from './module'

export function useTemplateList(params: MaybeRefOrGetter<TemplateListParams>) {
  return useQuery({
    queryKey: computed(() => ['templateList', toValue(params)]),
    queryFn: () => getTemplateListApi(toValue(params)),
  })
}
