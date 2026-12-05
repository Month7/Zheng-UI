---
title: 'Rate 评分'
---
# Rate 评分

用星星展示或选择评分。基于 Vue 2，全局注册名 `z-rate`。

## 何时使用

- 需要对内容做 1 ~ N 分的评价：商品评价、满意度等
- 不建议：需要半星、只读展示或移动端选择时，本组件均不支持（见注意事项）

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-rate>`；按需引入：

```js
import { zRate } from 'zheng-ui'
Vue.component('z-rate', zRate)
```

## 基础用法

<ClientOnly>
<Rate/>
</ClientOnly>

必须用 `:value.sync` 绑定（组件内部派发的是 `update:value` 事件）：

```vue
<template>
  <z-rate :value.sync="score" :max="5"></z-rate>
</template>

<script>
export default {
  data() {
    return {
      score: 2
    }
  }
}
</script>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :---- | :------------------------ | :----- | :----- | :--- |
| value | 当前分值，需配合 `.sync` 修饰符 | Number | 0 ~ max | 3 |
| max | 星星总数 | Number | - | 5 |

## Events

| 事件名 | 说明 | 回调参数 |
| :----------- | :------------------------ | :--------------- |
| update:value | 鼠标移入某颗星时触发，用于 `:value.sync` | 新的分值（index + 1） |

## Slots

无。星星是内置的 SVG 图标，不可自定义。

## 注意事项

- **没有 `disabled` prop**，组件不支持只读模式（只能通过 CSS `pointer-events: none` 自行屏蔽交互）
- 交互方式是 **mouseenter（鼠标悬停即选中）**，没有 click 事件，也没有绑定 mouseleave（`scoreLeave` 方法定义了但未使用）；触屏设备上基本无法使用
- 外部修改 `value` **不会更新显示**：组件只在 `mounted` 时用 `value` 初始化一次，没有 `watch`，所以它是「由内向外单向同步」
- `max` 必须大于等于 `value`，否则 `max - value` 为负数，会少渲染星星
- `value` 超过 `max` 时会多渲染星星，超出预期，建议自行约束在 `0 ~ max`
- 星星固定 24×24（内联 SVG，黄色 `#F2CB51` / 灰色 `#8a8a8a`），尺寸和颜色需通过 CSS 覆盖
