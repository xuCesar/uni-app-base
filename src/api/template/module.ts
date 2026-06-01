import { createApiModule } from '@/api/core/createModule'

export interface TemplateItem {
  id: string
  name: string
}

export interface TemplateListParams {
  keyword?: string
}

export const getTemplateListApi = createApiModule<TemplateListParams, TemplateItem[]>({
  url: '/template/list',
  method: 'POST',
})
