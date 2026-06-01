# Mock 场景

未配置 `VITE_APP_API_BASE` 且 `VITE_APP_MOCK_ENABLED` 不为 `false` 时，本地 mock 生效。

可用场景：

| 场景 | 说明 |
| --- | --- |
| `login-failed` | 登录失败 |
| `unauthorized` | 401 未登录 |
| `server-error` | 500 服务异常 |
| `empty-user` | 当前用户为空 |
| `refresh-failed` | refresh token 失败 |

切换方式：

- `.env` 中设置 `VITE_APP_MOCK_SCENARIO`
- URL query 添加 `mockScenario`
- 请求 header 添加 `x-mock-scenario`
