# uni-app-base

参考 `xuCesar/taro-react-base` 的工程定位整理出的 uni-app Vue 3 基础框架。

## 技术栈

- uni-app Vue 3
- TypeScript 5
- Pinia
- Vue Query
- uni.request 封装请求层
- Typed Cache
- 配置中心
- 多语言基础能力
- 类型安全路由
- 内置 mock 开发数据
- refresh token 基础链路
- 统一错误处理

## 目录设计

```txt
src
├── api            # 请求层与接口定义
│   ├── core       # request、auth、errors、queryKeys 等基础设施
│   └── template   # 推荐的 API 模块模板
├── cache          # typed cache
├── components     # PageWrapper、LoadingState、EmptyState、ErrorState 等页面基础组件
├── config         # 应用配置中心
├── constants      # 常量和路由定义
├── errors         # 错误分类、标准化和用户友好文案
├── feedback       # toast、loading、confirm 等统一反馈 API
├── files          # 文件上传、下载、打开封装
├── hooks          # composables
├── i18n           # 多语言字典与原生文案同步
├── lib            # 第三方库初始化
├── mock           # 开发期 mock 数据
├── pages          # 页面
├── permissions    # 小程序授权检查与引导
├── router         # 类型安全路由
├── stores         # Pinia store
├── theme          # 主题配置
└── utils          # 启动与工具函数
```

## 已内置能力

- `src/config/app.ts`：统一读取 `VITE_APP_*` 环境变量。
- `src/api/core/http.ts`：基于 `uni.request` 的统一请求层，包含 token、错误标准化和 toast 反馈。
- `src/api/core/auth.ts`：token 持久化、清理和 refresh token 串行刷新。
- `src/mock/index.ts`：开发期 mock 登录、刷新 token、当前用户和异常场景。
- `src/components/`：页面包装、空态、加载态、错误态。
- `src/theme/` 与 `src/stores/theme.ts`：light/dark 主题切换与原生导航/tabBar 同步。
- `src/i18n/` 与 `src/stores/i18n.ts`：默认关闭的中英文切换能力。
- `src/files/`：带 token、进度反馈和错误处理的文件上传/下载。
- `src/permissions/`：位置、相册、录音、摄像头授权检查与设置引导。
- `templates/business-module/`：业务模块 API 与 hook 模板。

## 使用方式

```bash
pnpm install
pnpm dev:h5
pnpm dev:mp-weixin
```

复制 `.env.example` 为本地环境文件后，按需配置真实接口地址。

## Mock 场景

未配置 `VITE_APP_API_BASE` 且 `VITE_APP_MOCK_ENABLED` 不为 `false` 时，请求会命中本地 mock。

可通过 `VITE_APP_MOCK_SCENARIO`、请求 query 中的 `mockScenario` 或 `x-mock-scenario` header 切换场景：

- `login-failed`
- `unauthorized`
- `server-error`
- `empty-user`
- `refresh-failed`

## 业务模块规范

新增业务优先按三层组织：

- `src/api/endpoints/<module>.ts`：接口类型和 API 方法。
- `src/hooks/use<Module>.ts` 或模块内 hooks：Vue Query 状态和缓存失效。
- `src/pages/<module>`：页面只消费 hooks 并处理展示状态。

可复制 `templates/business-module` 作为起点。

## 下一步建议

1. 接入真实登录接口，按账号、手机号或微信登录传入 `loginApi`。
2. 补充 `refresh token` 的真实刷新接口。
3. 根据业务补充页面、接口模块和 query key。
4. 如需小程序 tabBar 图标，在 `src/pages.json` 与 `src/theme/index.ts` 同步补充图标路径。
