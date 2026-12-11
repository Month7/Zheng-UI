# zheng-ui

多年前的个人项目，技术栈也比较老了，仅供交流~请勿在生产环境下使用

文档站：https://zheng-ui-git-master-month7.vercel.app/

## 安装与引入

面向 Vue 2 项目。

```bash
npm i zheng-ui --save
```

全局注册：

```js
import Vue from 'vue'
import ZhengUI from 'zheng-ui'

Vue.use(ZhengUI)
```

按需引入（入口同时提供默认导出与命名导出）：

```js
import { zButton, zSelect, zSelectOption } from 'zheng-ui'

export default {
  components: { 'z-button': zButton, 'z-select': zSelect, 'z-option': zSelectOption }
}
```

只有部分组件做了全局注册：`z-button`、`z-carousel`、`z-carousel-item`、`z-datetimepicker`、`z-infinitescroll`、`z-rate`、`z-tab`、`z-backtop`、`z-progress`、`z-cascader`、`z-cascader-item`、`z-select-option`、`z-row`、`z-col`。

其余组件**必须按需引入并手动注册**：`z-select`、`z-steps` / `z-step`、`z-tab-head` / `z-tab-body` / `z-tab-item` / `z-tab-panel`、`z-magnifying`、`z-card`；注册名自定，但模板标签必须与注册名一致。

`this.$toast(...)` 与 `this.$modal(...)` 挂在 `Vue.prototype` 上，必须先 `Vue.use(ZhengUI)` 才能使用。

## 组件一览

| 组件 | 说明 |
| :--- | :--- |
| `z-button` | 按钮 |
| `z-backtop` | 回到顶部 |
| `z-carousel` + `z-carousel-item` | 轮播图 |
| `z-cascader` + `z-cascader-item` | 级联选择器 |
| `z-datetimepicker` | 日期时间选择器 |
| `z-infinitescroll` | 滚动加载更多 |
| `z-row` + `z-col` | 12 列栅格布局 |
| `z-modal` | 模态框，用 `this.$modal(option)` |
| `z-progress` | 横向进度条 |
| `z-rate` | 评分 |
| `z-select` + `z-option` | 下拉选择框（单选 / 多选） |
| `z-steps` + `z-step` | 步骤条 |
| `z-tab` + `z-tab-head` / `z-tab-item` / `z-tab-body` / `z-tab-panel` | 标签页 |
| `z-toast` | 轻提示，用 `this.$toast(option)` |
| `z-magnifying` | 未实现（占位组件），不要使用 |

各组件的 props / events / slots 与已知限制见包内 `ai/skills/zheng-ui/references/<组件>.md`（`docs/` 目录不随包发布）。

## AI 资料（随包发布）

包内 `ai/skills/zheng-ui/` 目录供 AI 编码助手使用，让它按本库的真实 API 生成代码：

```
ai/skills/zheng-ui/
├── SKILL.md                 # 跨组件硬规则、工作流程、组件索引、自检清单
└── references/<组件>.md     # 单个组件的真实 API、限制与常见错误写法
```
