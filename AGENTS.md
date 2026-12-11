# AGENTS.md

本文件面向在本仓库工作的 AI 编码代理，说明项目约定与改动边界。

面向**外部使用者**的 AI 资料在 `ai/skills/zheng-ui/`（随 npm 包发布），与本文件职责不同：那份教 AI 如何在业务项目里正确使用本组件库，本文件教 AI 如何在本仓库里正确改动代码。

## 项目

- `zheng-ui`：基于 Vue 2（2.6.14）的组件库，组件标签统一使用 `z-` 前缀。
- 包管理器 pnpm；Node >= 18（CI 用 `node:20`）。
- 构建链是 Vue CLI 3 + webpack 4 + vuepress 0.14，所有脚本通过 `cross-env` 注入 `NODE_OPTIONS=--openssl-legacy-provider`。**不要移除该参数，也不要改回 Node 14**（Node 16 及以下会直接拒绝该参数）。

## 常用命令

```bash
pnpm install                        # 安装依赖
pnpm run serve                      # 启动示例应用
pnpm run build-z                    # 构建库产物到 dist/
pnpm run docs:dev                   # 本地预览文档站
pnpm run docs:build                 # 构建文档站静态文件
pnpm run lint                       # eslint（存在历史错误，见「已知问题」）
node scripts/check-ai-version.js    # 校验 AI 资料版本声明
```

## 目录

| 路径 | 说明 |
| :--- | :--- |
| `src/components/index.js` | 包入口：全局注册表 + 命名导出 + 默认导出 |
| `src/components/` | 组件源码（`layout/`、`z-select/`、`z-tab/` 为子目录） |
| `docs/` | vuepress 文档站源码，**不随包发布** |
| `ai/skills/zheng-ui/` | 随包发布的对外 AI 资料：`SKILL.md` + `references/<组件>.md` |
| `scripts/check-ai-version.js` | 发布前版本一致性校验 |
| `mcp/` | 独立的 `zheng-ui-mcp` 包（MCP server），数据源为已安装 zheng-ui 的 `ai/` 目录 |
| `README.md` | 面向使用者，会随 npm 包发布 |
| `DEVELOPMENT.md` | 面向维护者，不随包发布 |

## 改动时必须遵守

1. **Vue 2 语法**：options API / class 装饰器，不要生成 `setup()`、`defineProps` 等 Vue 3 写法。
2. **包入口的三种导出要一起维护**（`src/components/index.js`）：
   - 全局注册表 `Components` 决定 `Vue.use(ZhengUI)` 后可直接用的标签；
   - 命名导出 `export { install, zButton, ... }` 供按需引入，**`install` 必须保留在命名导出里**，否则 UMD 全局对象顶层没有 `install`，`Vue.use(window.ZhengUI)` 会静默失效；
   - 默认导出对象保持原样，兼容既有 `import ZhengUI from 'zheng-ui'`。
3. **组件 API 变更要三处同步**：源码、`docs/views/components/<组件>/README.md`、`ai/skills/zheng-ui/references/<组件>.md`。对外资料以源码为准，不凭 Element UI / antd 的同名组件推测 props。
4. **改 `package.json` 的 `version` 时必须同步 `ai/skills/zheng-ui/SKILL.md` 中的 3 处版本声明**（frontmatter 的 `description`、正文首段、工作流程第 1 步），否则 `prepublishOnly` 会阻断发布。
5. **文档分工**：使用者看的内容写 `README.md`；开发、构建、发布流程写 `DEVELOPMENT.md`，不要把内部流程或内部地址写进 README。
6. **不要发布**：未经用户明确要求，不执行 `npm publish`、不改 `version`、不改 `files`。
7. **不要把在线文档 URL 写进 `ai/` 资料**：文档站暂无固定生产域名，资料必须自包含。
8. **不要提交凭证**：项目 `.npmrc` 只含 `registry` 与 `shamefully-hoist`，token 属于用户级配置。
9. **MCP 不内置文档副本**：`mcp/` 只在运行时读取已安装 `zheng-ui` 的 `ai/skills/zheng-ui/`，找不到就启动失败。改 `ai/` 资料不需要重新构建 mcp；改 `mcp/src` 后必须 `cd mcp && pnpm run build`。

## 验证

- 改过入口导出后必须执行 `pnpm run build-z`，并核对 `dist/zheng-ui.common.js` 与 `dist/zheng-ui.umd.js` 顶层同时存在 `install`、各命名组件与 `default`。
- 改过 `ai/` 资料后执行 `node scripts/check-ai-version.js`。
- 改动涉及样式时注意：多个组件的样式是**非 scoped 全局样式**，类名可能与宿主页面冲突。

## 已知问题（不要误判为本次改动引入的回归）

- `vue` 声明在 `peerDependencies`，本地开发用的版本在 `devDependencies`；`vue-server-renderer` 由 overrides 固定为 2.6.14（`pnpm-workspace.yaml` 与 `package.json` 各一份），改 `vue` 版本时两处必须同步，改完要跑 `pnpm run docs:build` 验证。
- `.gitlab-ci.yml` 的 `artifacts.paths` 指向 `public`，而 `docs:build` 实际输出 `docs/.vuepress/dist`，路径不匹配。
- `$toast` / `$modal` 挂在模块级 `Vue.prototype` 上，宿主存在两份 Vue 时会挂错实例。
- `z-magnifying` 只是占位组件（模板里一句文本），仍被导出，靠文档与 AI 资料标注不可用；`z-messagebox.vue` 是空文件，未导出。
