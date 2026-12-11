# zheng-ui-mcp

zheng-ui 的 MCP server（stdio 传输）。它**不内置任何文档副本**，只读取当前项目里已安装的 zheng-ui 自带的 `ai/skills/zheng-ui/` 资料，保证 AI 拿到的组件 API 与实装版本一致。

## 配置

MCP 客户端（Qoder / Claude Desktop / Cursor / VS Code）配置：

```json
{
  "mcpServers": {
    "zheng-ui": {
      "command": "npx",
      "args": ["-y", "zheng-ui-mcp"]
    }
  }
}
```

Windows 上如果客户端报「找不到 npx」，改用：

```json
{
  "mcpServers": {
    "zheng-ui": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "zheng-ui-mcp"]
    }
  }
}
```

## 数据源定位

按顺序查找，找到第一个可用的即停止：

1. 环境变量 `ZHENG_UI_ROOT`（指向 zheng-ui 包根目录，开发调试用）
2. 从进程 `cwd` 逐级向上找 `node_modules/zheng-ui`
3. server 自身依赖树里的 `zheng-ui`

找不到、或该版本包内没有 `ai/skills/zheng-ui/` 目录时，服务启动失败并在 stderr 说明原因，**不会退回内置副本**。

## 工具

| 工具 | 参数 | 说明 |
| :--- | :--- | :--- |
| `list_components` | - | 列出全部组件参考文档名与标题 |
| `get_component_doc` | `name` | 返回该组件的完整文档（引入、props、events、slots、限制、常见错误写法）；`name` 走白名单校验 |
| `search_docs` | `keyword` | 在 `SKILL.md` 与全部组件文档中搜索，返回文件、行号与原文 |
| `get_version` | - | 返回已安装版本、`SKILL.md` 声明版本、本服务适配版本及是否一致 |

实际安装版本与本服务适配版本不一致时，启动时会在 stderr 输出警告，`get_version` 也会如实返回 `matched: false`。

## 本地开发

```bash
cd mcp
pnpm install --ignore-workspace
pnpm run build          # tsup 打包到 dist/index.js
pnpm run test           # stdio 端到端 smoke test，数据源默认为仓库根目录
```

可视化调试：

```bash
npx @modelcontextprotocol/inspector node mcp/dist/index.js
```

`pnpm install` 需要 `--ignore-workspace`：本目录是独立包，不属于根 workspace；依赖与配置见 `mcp/pnpm-workspace.yaml`（`autoInstallPeers: false`、`allowBuilds.esbuild: true`）。
