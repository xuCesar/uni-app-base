import { createApiModule } from '@/api/core/createModule'

export interface ExampleListParams {
  keyword?: string
}

export interface ExampleItem {
  id: string
  name: string
}

export const getExampleListApi = createApiModule<ExampleListParams, ExampleItem[]>({
  url: '/example/list',
  method: 'POST',
})
