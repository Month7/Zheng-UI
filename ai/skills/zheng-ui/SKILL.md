---
name: zheng-ui
description: 为 Zheng-UI（基于 Vue 2 的组件库，适配 zheng-ui 0.1.9）生成正确、可运行的组件代码，覆盖引入方式、组件选择、props/events/slots 与已知限制。当用户在项目中使用 zheng-ui、z-button 等 z- 前缀组件，或要求用 Zheng-UI 实现界面时使用。
---

# Zheng-UI

Zheng-UI 是基于 Vue 2 的组件库，组件标签统一使用 `z-` 前缀。本 Skill 适配 **zheng-ui 0.1.9**，与组件库同版本发布。

## 工作流程

1. 确认用户项目已安装 `zheng-ui`，读取其 `node_modules/zheng-ui/package.json` 的 `version` 与本 Skill 的适配版本 0.1.9 比对；不一致时先说明差异，不要直接按本 Skill 生成代码。
2. 选择组件，读取 `references/<组件名>.md` 获取该组件的真实 API。**不要凭记忆或按 Element UI / antd 的同名组件推测 props、事件、插槽。**
3. 生成代码，引入方式二选一：
   - 全局注册：`import ZhengUI from 'zheng-ui'` + `Vue.use(ZhengUI)`，之后直接写 `<z-button>` 等标签。
   - 按需引入：`import { zButton } from 'zheng-ui'` + `Vue.component('z-button', zButton)`。
4. 按文末自检清单核对后再输出。

## 通用硬规则

- 目标框架是 **Vue 2**：使用 options API 或 class 装饰器写法，不要生成 `setup()`、`defineProps` 等 Vue 3 语法。
- 只使用 `references/` 中列出的组件与属性。**未列出的属性一律视为不存在**，需要时改用原生 HTML/CSS 实现。
- 组合组件的子组件必须是父组件的**直接子组件**，中间不能再包其他组件。
- **未全局注册的组件必须按需引入并手动注册**：`z-select`、`z-steps` / `z-step`、`z-tab-head` / `z-tab-body` / `z-tab-item` / `z-tab-panel`、`z-magnifying`、`z-card`。`z-toast` / `z-modal` 推荐用 `this.$toast(...)` / `this.$modal(...)`，见对应参考文档。
- `z-magnifying` 尚未实现，不要使用。
- 样式：部分组件的样式是**非 scoped 全局样式**（含通用类名），可能与宿主页面样式冲突；出现冲突时优先用宿主页面更高优先级的选择器覆盖。

## 组件索引

| 组件 | 用途 | 参考文档 |
| :--- | :--- | :--- |
| `z-button` | 触发操作的按钮 | [references/button.md](references/button.md) |
| `z-backtop` | 回到顶部按钮 | [references/backtop.md](references/backtop.md) |
| `z-carousel` + `z-carousel-item` | 轮播图 | [references/carousel.md](references/carousel.md) |
| `z-cascader` + `z-cascader-item` | 级联选择器 | [references/cascader.md](references/cascader.md) |
| `z-datetimepicker` | 日期时间选择器 | [references/datetimepicker.md](references/datetimepicker.md) |
| `z-infinitescroll` | 滚动到底部加载更多 | [references/infinitescroll.md](references/infinitescroll.md) |
| `z-row` + `z-col` | 12 列栅格布局 | [references/layout.md](references/layout.md) |
| `z-modal` | 模态框，用 `this.$modal(option)` | [references/modal.md](references/modal.md) |
| `z-progress` | 横向进度条 | [references/progress.md](references/progress.md) |
| `z-rate` | 评分 | [references/rate.md](references/rate.md) |
| `z-select` + `z-option` | 下拉选择框（单选 / 多选） | [references/select.md](references/select.md) |
| `z-steps` + `z-step` | 步骤条 | [references/steps.md](references/steps.md) |
| `z-tab` + `z-tab-head` / `z-tab-item` / `z-tab-body` / `z-tab-panel` | 标签页 | [references/tabs.md](references/tabs.md) |
| `z-toast` | 轻提示，用 `this.$toast(option)` | [references/toast.md](references/toast.md) |
| `z-magnifying` | **未实现（占位组件），不要使用** | [references/magnifying.md](references/magnifying.md) |

`z-card` 虽在包入口导出，但它没有全局注册、没有文档，实际是文档站展示代码用的容器（只有默认插槽 + `code` 插槽和「显示代码 / 隐藏代码」切换），不要当作通用卡片组件使用。

## 自检清单

- [ ] 引入方式与用户项目一致（全局注册或按需引入），且没有混用
- [ ] 用到的 props 都在对应组件的 Attributes 表中，可选值合法
- [ ] 事件名与 Events 表一致，且绑定方式正确（`.sync` / `.native` 等）
- [ ] 组合组件的子组件结构符合要求
- [ ] 没有生成未实现的组件或属性
