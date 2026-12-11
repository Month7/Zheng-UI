# 开发说明

面向本仓库维护者的开发与发布说明。README.md 面向使用者（会随 npm 包发布），本文档不会发布。

## 环境要求

- **Node >= 18**（`package.json` 的 `engines`），CI 使用 `node:20`。
- **pnpm**（`packageManager: pnpm@12.23.0`），通过 `corepack enable` 启用。
- 项目 `.npmrc` 设了 `shamefully-hoist=true`：vuepress 0.14 与 webpack 4 这套老工具链依赖扁平的 `node_modules`，需要把依赖提升到顶层。
- 所有构建脚本都通过 `cross-env` 注入 `NODE_OPTIONS=--openssl-legacy-provider`（webpack 4 的 MD4 哈希在 Node 17+ 被禁用）。该参数在 Node 16 及以下会被 node 拒绝，所以**不能再切回 Node 14 运行**。

## 安装依赖

```bash
pnpm install
```

## 目录结构

| 路径 | 说明 |
| :--- | :--- |
| `src/components/index.js` | 包入口：全局注册表 + 命名导出 + 默认导出 |
| `src/components/*.vue` | 单文件组件 |
| `src/components/layout/` | `z-row` / `z-col` |
| `src/components/z-select/` | `z-select` / `z-option` / `eventBus.js` |
| `src/components/z-tab/` | `z-tab` / `z-tab-head` / `z-tab-item` / `z-tab-body` / `z-tab-panel` |
| `ai/skills/zheng-ui/` | 随包发布的 AI 资料：`SKILL.md` + `references/<组件>.md` |
| `docs/` | vuepress 文档站源码（**不随包发布**） |
| `scripts/check-ai-version.js` | 发布前版本一致性校验 |
| `src/App.vue`、`src/main.ts`、`public/` | 示例应用 |
| `mcp/` | 独立的 `zheng-ui-mcp` 包（MCP server），不属于根 workspace |

## 常用脚本

| 命令 | 说明 |
| :--- | :--- |
| `pnpm run serve` | 启动示例应用（vue-cli-service serve） |
| `pnpm run build-z` | 构建组件库产物（`--target lib`，输出到 `dist/`） |
| `pnpm run docs:dev` / `pnpm run start` | 本地预览文档站 |
| `pnpm run docs:build` | 构建文档站静态文件 |
| `pnpm run lint` | eslint 检查 |

## 组件入口约定

`src/components/index.js` 同时提供三种能力，改动时注意保持：

1. **全局注册表** `Components`：决定 `Vue.use(ZhengUI)` 后哪些标签可直接用。当前已注册 14 个，未注册 `z-select`、`z-steps` / `z-step`、`z-tab-head` / `z-tab-body` / `z-tab-item` / `z-tab-panel`、`z-magnifying`、`z-card`。
2. **命名导出**：`export { install, zButton, ... }`，供 `import { zButton } from 'zheng-ui'` 按需引入。`install` 必须一并导出，否则 UMD 全局对象顶层没有 `install`，`Vue.use(window.ZhengUI)` 会静默失效。
3. **默认导出对象**：保留原样，兼容既有 `import ZhengUI from 'zheng-ui'` 写法。

新增组件时：补 `import` → 加入命名导出 → 需要全局注册时再加入 `Components` → 同步 `docs/` 与 `ai/skills/zheng-ui/references/`。`z-messagebox.vue` 是空文件，未导出。

## AI 资料维护

- `ai/skills/zheng-ui/SKILL.md`：跨组件硬规则、工作流程、组件索引、自检清单。
- `ai/skills/zheng-ui/references/<组件>.md`：单组件真实 API、限制与常见错误写法；以源码为准，不引用在线文档 URL。
- `SKILL.md` 中有 **3 处版本声明**（形如 `zheng-ui x.y.z`）：frontmatter 的 `description`、正文首段、工作流程第 1 步。改 `package.json` 的 `version` 时必须同步这 3 处。
- 单独校验：

```bash
node scripts/check-ai-version.js
```

## MCP 服务（`mcp/`）

`mcp/` 是独立的 npm 包 `zheng-ui-mcp`（stdio 传输）。它**不内置文档副本**，运行时读取用户项目里已安装的 `zheng-ui` 的 `ai/skills/zheng-ui/` 作为数据源。

- 依赖与配置在 `mcp/package.json` 与 `mcp/pnpm-workspace.yaml`：`autoInstallPeers: false`（避免把 zheng-ui 整棵依赖树拖进来）、`allowBuilds.esbuild: true`（tsup 需要）。
- 安装必须加 `--ignore-workspace`，否则会读到根 workspace 的配置。
- 开发：`cd mcp && pnpm install --ignore-workspace && pnpm run build`；`pnpm run test` 跑 stdio 端到端 smoke test（数据源默认指向仓库根）。
- 工具集：`list_components` / `get_component_doc` / `search_docs` / `get_version`。
- 数据源定位顺序：`ZHENG_UI_ROOT` → 从 `cwd` 逐级向上找 `node_modules/zheng-ui` → server 自身依赖树；找不到或该版本包内无 `ai/` 目录时启动失败，不做内置兜底。
- 发布：`mcp/package.json` 的 `prepublishOnly` 会执行 `pnpm run build`，`dist/index.js` 是 bin 入口。

## 发布流程

1. 修改组件源码与 `docs/` 文档，需要新增或调整 AI 资料时同步改 `ai/skills/zheng-ui/`。
2. 修改 `package.json` 的 `version`。
3. 同步修改 `ai/skills/zheng-ui/SKILL.md` 中的 3 处版本声明。
4. 构建库产物（**必须手动执行**，发布脚本不会自动构建）：
   ```bash
   pnpm run build-z
   ```
5. 核对产物：`dist/zheng-ui.common.js` 与 `dist/zheng-ui.umd.js` 顶层应同时存在命名导出与默认导出（`exports.zButton`、`exports.install`、`exports.default`），确认 `Vue.use` 与按需引入两条路径都成立。
6. 发布：
   ```bash
   npm publish
   ```
   `prepublishOnly` 会自动执行 `node scripts/check-ai-version.js`：`SKILL.md` 中找不到版本声明或与 `package.json` 不一致时以非零退出码结束，阻断发布。
7. 需要更新文档站时再执行 `pnpm run docs:build`（或 `sh deploy.sh` 推送到 GitHub Pages 仓库）。

## 发布包内容

`package.json` 的 `files` 字段决定发布内容：`dist/*`、`src/*`、`ai/*`、`public/*`，以及根目录的 `*.json` / `*.js` / `*.css`。

此外 npm 无论如何都会包含 `package.json`、README、`LICENSE` / `LICENCE` 以及 `main` 指向的文件（`./dist/zheng-ui.common.js`）。`docs/` 与本文档不随包发布。

## 文档站

- 本地预览：`pnpm run docs:dev`（等价于 `pnpm run start`）。
- 构建：`pnpm run docs:build`，输出到 `docs/.vuepress/dist`。
- 部署：`sh deploy.sh`，把 `docs/.vuepress/dist` 强推到 GitHub Pages 仓库的 `master` 分支。

## CI

`.gitlab-ci.yml`：`node:20` 镜像 → `corepack enable` → `pnpm install --frozen-lockfile` → `pnpm run docs:build`，仅 `master` 分支触发。

已知问题：`artifacts.paths` 仍指向 `public`，而 `docs:build` 实际输出到 `docs/.vuepress/dist`，产物路径不匹配，尚未修正。

## 已知问题与注意事项

- `vue` 声明在 `peerDependencies`（`^2.6.0`），本地开发用的 `vue` / `vue-template-compiler` 2.6.14 及其余构建期工具都放在 `devDependencies`，`dependencies` 为空。`$toast` / `$modal` 在 `install` 里挂在**模块级 Vue** 的 `Vue.prototype` 上（不是入参 `vue`），宿主项目若存在两份 Vue 实例仍会挂错。
- `vue-server-renderer` 通过 overrides 固定为 2.6.14（`pnpm-workspace.yaml` 与 `package.json` 各一份，分别对 pnpm 和 npm 生效）。改动 `vue` 版本时必须同步修改，否则 `docs:build` 会报 Vue 版本不一致。验证文档链路要跑 `docs:build`，只跑 `docs:dev` 发现不了这个问题。
- 多个组件的样式是**非 scoped 全局样式**，含 `.container`、`.col-*` 等通用类名以及 `* { margin: 0; padding: 0 }`，与宿主页面或其他框架同名类冲突。
- `z-magnifying` 只是占位组件（模板里一句文本），仍被导出，靠文档与 AI 资料标注不可用。
- npm 上的 `zheng-ui@0.1.9` 已发布，但包内**没有 `ai/` 目录**，因此 MCP 在真实用户环境暂时取不到数据源；需要发布包含 `ai/*` 的新版本后才可用，本地验证用 `ZHENG_UI_ROOT` 指向工作区。
