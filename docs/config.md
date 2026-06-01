# 配置中心

应用配置统一收口在 `src/config/app.ts`。业务代码优先通过 `appConfig` 和 `buildApiUrl` 读取配置，不直接散落读取 `import.meta.env`。

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `VITE_APP_API_BASE` | 空 | API base URL。为空时可使用本地 mock。 |
| `VITE_APP_REQUEST_TIMEOUT` | `15000` | 普通请求超时时间。 |
| `VITE_APP_FILE_TIMEOUT` | `30000` | 上传、下载文件超时时间。 |
| `VITE_APP_THEME_SWITCH_ENABLED` | `false` | 是否默认启用主题切换。 |
| `VITE_APP_I18N_ENABLED` | `false` | 是否默认启用多语言。 |
| `VITE_APP_DEFAULT_LOCALE` | `zh-CN` | 默认语言。 |
| `VITE_APP_MOCK_ENABLED` | `true` | 是否启用本地 mock。 |
| `VITE_APP_MOCK_SCENARIO` | 空 | mock 场景。 |
