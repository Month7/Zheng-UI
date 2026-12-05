---
title: 'Progress 进度条'
---
# Progress 进度条

用一条横向进度条展示当前完成度。基于 Vue 2，全局注册名 `z-progress`。

## 何时使用

- 展示一个可以量化的进度：上传、下载、任务完成度等
- 不建议：不确定时长的等待用 loading；环形进度本组件不支持

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-progress>`；按需引入：

```js
import { zProgress } from 'zheng-ui'
Vue.component('z-progress', zProgress)
```

## 基础用法

<ClientOnly>
<Progress/>
</ClientOnly>

```vue
<template>
  <z-progress :percentage="percentage" :strokeWidth="220"></z-progress>
</template>

<script>
export default {
  data() {
    return {
      percentage: 30
    }
  }
}
</script>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :----------- | :----------------------------------- | :----- | :------- | :-------- |
| percentage | 当前百分比 | Number | 0 ~ 100 | 1 |
| strokeWidth | 进度条整体宽度，单位 px（不是线条粗细） | Number | - | 100 |
| color | 进度条填充颜色 | String | - | #409EFF |

## Events

无。

## Slots

无。百分比文字固定渲染在进度条内部右侧，不可自定义。

## 注意事项

- `strokeWidth` 控制的是**进度条整体宽度（px）**，不是高度；高度由 CSS 固定为 30px，不可配置
- `percentage` 超出 0 ~ 100 会被夹到边界（小于 0 按 0，大于 100 按 100），不会溢出
- 百分比文字是白色、固定贴在填充条右侧；进度很小时文字会落在浅灰底色上，基本看不清，需要的话自行覆盖 `.percentageTxt` 样式
- 只有横向条形一种形态，没有环形 / 步骤条，也没有状态色（成功 / 失败）概念
- `percentage` 变化会实时更新宽度（`computed`），可以配合定时器做动画进度
