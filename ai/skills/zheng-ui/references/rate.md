# Rate 评分

用星星展示或选择评分。全局注册名 `z-rate`。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zRate } from 'zheng-ui'
Vue.component('z-rate', zRate)
```

## 用法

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
| :--- | :--- | :--- | :--- | :--- |
| value | 当前分值，需配合 `.sync` 修饰符 | Number | 0 ~ max | 3 |
| max | 星星总数 | Number | - | 5 |

## Events

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| update:value | 鼠标移入某颗星时触发，用于 `:value.sync` | 新的分值（index + 1） |

## Slots

无。星星是内置的 SVG 图标，不可自定义。

## 限制与注意

- **没有 `disabled` prop**，组件不支持只读模式（只能通过 CSS `pointer-events: none` 自行屏蔽交互）。
- 交互方式是 **mouseenter（鼠标悬停即选中）**，没有 click 事件，也没有绑定 mouseleave；触屏设备上基本无法使用。
- 外部修改 `value` **不会更新显示**：组件只在 `mounted` 时用 `value` 初始化一次，没有 `watch`，是「由内向外单向同步」。
- `max` 必须大于等于 `value`，否则 `max - value` 为负数，会少渲染星星；`value` 超过 `max` 时会多渲染星星，建议自行约束在 `0 ~ max`。
- 星星固定 24×24（内联 SVG，黄色 `#F2CB51` / 灰色 `#8a8a8a`），尺寸和颜色需通过 CSS 覆盖。

## 常见错误写法

```vue
<!-- 错误：用 v-model，组件派发的是 update:value，不是 input -->
<z-rate v-model="score"></z-rate>

<!-- 错误：库不支持 disabled / allow-half / show-text / show-score / colors -->
<z-rate :value.sync="score" disabled allow-half show-text show-score></z-rate>

<!-- 错误：期望点击选中，交互方式是鼠标移入即选中 -->
<z-rate :value.sync="score" @click="onPick"></z-rate>

<!-- 错误：期望外部改 value 后星星跟着变（只在 mounted 初始化一次） -->
<z-rate :value.sync="score"></z-rate>
```
