# Progress 进度条

横向条形进度条，展示当前完成度。全局注册名 `z-progress`。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zProgress } from 'zheng-ui'
Vue.component('z-progress', zProgress)
```

## 用法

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
| :--- | :--- | :--- | :--- | :--- |
| percentage | 当前百分比，超出 0 ~ 100 会被夹到边界 | Number | 0 ~ 100 | 1 |
| strokeWidth | **进度条整体宽度**，单位 px（不是线条粗细） | Number | - | 100 |
| color | 进度条填充颜色 | String | - | #409EFF |

## Events

无。

## Slots

无。百分比文字固定渲染在填充条内部右侧，不可自定义。

## 限制与注意

- `strokeWidth` 控制的是**整体宽度（px）**，名字有误导性；高度由 CSS 固定为 30px，不可配置。
- `percentage` 默认是 `1` 而不是 `0`，不传时进度条几乎是空的但仍显示 `1%`。
- `percentage` 变化会实时更新宽度（`computed`），可以配合定时器做动画进度。
- 百分比文字是白色、绝对定位在填充条右侧（`.percentageTxt`）；进度很小时文字落在浅灰底色上基本看不清，需要时自行覆盖该类名。
- 只有横向条形一种形态：没有环形，没有 `type` / `status`（成功、失败等状态色），也没有 `show-text` / `format`。
- 样式是**非 scoped 全局样式**，且根元素固定带 `container` 类名（`<div class="container">`），会被宿主页面的 `.container` 规则（例如 Bootstrap 的定宽居中）影响；`.progress-outer` / `.progress-inner` / `.percentageTxt` 同样是全局类名。

## 常见错误写法

```vue
<!-- 错误：把 strokeWidth 当成线条粗细，实际它改的是进度条整体宽度 -->
<z-progress :percentage="50" :strokeWidth="6"></z-progress>

<!-- 错误：库不支持 type / status / show-text / format，也没有环形进度 -->
<z-progress :percentage="50" type="circle" status="success" :show-text="true"></z-progress>
```
