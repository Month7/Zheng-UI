---
title: 'DatePicker 日期选择器'
---
# DatePicker 日期选择器

点击输入框弹出日历面板选择日期。基于 Vue 2，全局注册名 `z-datetimepicker`。

## 何时使用

- 需要选择某一天：预约、筛选、报表等
- 不建议：需要选择时间段或精确到时分秒时，本组件只支持到「天」

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-datetimepicker>`；按需引入：

```js
import { zDatetimepicker } from 'zheng-ui'
Vue.component('z-datetimepicker', zDatetimepicker)
```

## 基础用法

<ClientOnly>
<z-datetimepicker/>
</ClientOnly>

```vue
<template>
  <z-datetimepicker v-model="time"></z-datetimepicker>
</template>

<script>
export default {
  data() {
    return {
      time: ''
    }
  }
}
</script>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------------ | :------------------------------------- | :----- | :----- | :--- |
| value / v-model | 绑定值，选中日期后通过 `input` 事件回传 | String | - | - |

## Events

| 事件名 | 说明 | 回调参数 |
| :----- | :------------------------ | :----------------------------------------- |
| input | 选中日期后触发，用于 v-model 双向绑定 | 日期字符串，形如 `2019-5-5`（月、日不补零） |

## Slots

无。

## 注意事项

- v-model 绑定的是 **String**，不是 `Date` 对象
- 回传格式为 `YYYY-M-D`，**月和日不补零**（例如 `2019-5-5`）；需要 `2019-05-05` 这类标准格式请自行格式化
- **外部传入的初始值不会回显**：组件内部用 data 里的 `dateValue`（初始为 `null`）渲染输入框，并没有用 `value` prop 初始化，所以 v-model 实际是「选中后单向回传」
- 面板头部 `<<` / `>>` 切换年份，`<` / `>` 切换月份；月份到 1 月或 12 月时箭头不再生效（不能跨年），跨年请用年份箭头
- 面板固定 6 行 42 格，上月 / 下月的补位日期为灰色但**也能点击**，点击后拼接出的月份可能是 `0` 或 `13`（如 `2019-0-25`），建议只点当前月份的日期
- 组件样式里包含全局 `* { margin: 0; padding: 0 }`（非 scoped），会重置整个页面的默认边距，注意与其他样式冲突
- 点击面板外部的全屏遮罩会收起面板
