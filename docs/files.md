# 文件能力

文件封装在 `src/files`：

- `uploadFile<T>()`
- `downloadFile()`
- `openDocument()`

默认行为：

- 复用 `VITE_APP_API_BASE`。
- 自动携带 `Authorization` token。
- 使用 `VITE_APP_FILE_TIMEOUT`。
- 请求失败时通过统一错误模型和 toast 反馈用户。

上传接口约定响应结构与普通 API 一致：

```ts
{
  success: boolean
  code: string | number
  message: string
  data: T
}
```
