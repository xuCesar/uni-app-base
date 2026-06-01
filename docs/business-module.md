# 业务模块规范

新增业务建议保持接口、服务端状态和页面展示分层：

```txt
src/api/endpoints/order.ts
src/hooks/useOrder.ts
src/pages/order/index.vue
```

## 接口层

接口层只放请求参数、响应类型和 API 方法：

```ts
export interface OrderItem {
  id: string
  title: string
}

export const getOrderListApi = createApiModule<void, OrderItem[]>({
  url: '/orders',
  method: 'GET'
})
```

## 状态层

服务端状态交给 Vue Query，页面不要自己维护重复的 loading/error/data 状态：

```ts
export function useOrderList() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => getOrderListApi(undefined)
  })
}
```

## 页面层

页面负责展示加载态、错误态、空态和业务内容。认证页面调用 `useAuthGuard()`。
