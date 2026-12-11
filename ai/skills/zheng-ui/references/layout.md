# Layout 布局

基于 12 列栅格的布局系统，参照 Bootstrap 的响应式设计。由 `z-row`（行）和 `z-col`（列）组合使用。

## 引入

`z-row` / `z-col` 都已全局注册；按需引入：

```js
import { zRow, zCol } from 'zheng-ui'

export default {
  components: { 'z-row': zRow, 'z-col': zCol }
}
```

## 用法

一行 12 列，`span` 表示占几列：

```vue
<template>
  <z-row>
    <z-col :span="4"><div class="demo-col">4</div></z-col>
    <z-col :span="4"><div class="demo-col">4</div></z-col>
    <z-col :span="4"><div class="demo-col">4</div></z-col>
  </z-row>
</template>
```

分栏间隔（`gutter` 只需设在 `z-row` 上）：

```vue
<z-row :gutter="20">
  <z-col :span="4"></z-col>
  <z-col :span="4"></z-col>
</z-row>
```

分栏偏移（`offset` 表示左侧空出几列）：

```vue
<z-row>
  <z-col :span="4"></z-col>
  <z-col :span="4" :offset="4"></z-col>
</z-row>
```

响应式（五个断点：`xs` < 576px、`sm` 576 ~ 768px、`md` 768 ~ 992px、`lg` 992 ~ 1200px、`xl` ≥ 1200px）：

```vue
<z-row>
  <z-col :span="4" :xs="{ span: 1 }" :sm="{ span: 7 }"></z-col>
  <z-col :span="4" :xs="{ span: 1, offset: 2 }" :sm="{ span: 7 }"></z-col>
  <z-col :span="4"></z-col>
</z-row>
```

## Attributes

`z-row`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| gutter | 栅格间隔，单位 px | String / Number | - | 未设置（不传时无间隔） |

`z-col`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| span | 占据的列数 | String / Number | 1 ~ 12 | 12 |
| offset | 左侧偏移的列数 | String / Number | 1 ~ 12 | 0 |
| xs | 小于 576px 时的栅格属性对象 | Object | `{ span, offset }` | - |
| sm | 576 ~ 768px 时的栅格属性对象 | Object | `{ span, offset }` | - |
| md | 768 ~ 992px 时的栅格属性对象 | Object | `{ span, offset }` | - |
| lg | 992 ~ 1200px 时的栅格属性对象 | Object | `{ span, offset }` | - |
| xl | 大于 1200px 时的栅格属性对象 | Object | `{ span, offset }` | - |

## Events

无。

## Slots

| 组件 | 名称 | 说明 |
| :--- | :--- | :--- |
| z-row | default | 存放 `z-col` |
| z-col | default | 该列的内容 |

## 限制与注意

- `span` / `offset` 只生成了 **1 ~ 12** 的类（SCSS 循环 `@for $i from 1 through 12`），传 0 或大于 12 的值没有对应样式；`offset` 默认 0，生成的 `offset-0` 同样没有样式。
- **响应式的 `offset` 有 bug**：`createClass` 里生成的是 `offset-xs-${span}`（用的是 `span` 的值而不是 `offset`），所以 `:xs="{ span: 1, offset: 2 }"` 实际偏移的是 1 列。
- 断点边界有重叠：`xs` 是 `max-width: 576px`、`sm` 是 `min-width: 576px and max-width: 768px`，恰好 576px 时两者同时生效（`sm` 在源码中靠后，会覆盖 `xs`）；768 / 992 / 1200px 同理。
- `gutter` 只需在 `z-row` 上设置，父组件会在 `mounted` 时把它写进每个子 `z-col`；`z-col` 自己传的 `gutter` 会被覆盖，且**运行中修改 `gutter` 不会重新分发**。
- `z-row` 的 `rowStyle` 依赖 `gutter`，不传 `gutter` 时会算出 `margin: 0 -NaNpx`（无效值，不报错但也不生效）。
- `z-col` 必须作为 `z-row` 的**直接子组件**，父组件靠 `this.$children` 分发 `gutter`；中间包一层组件会拿不到 `gutter`。
- `z-col` 的样式是 `lang="scss"` 且**非 scoped**，列宽类名（`.col-1` ~ `.col-12`、`.offset-*`、`.col-xs-*` 等）都是全局的，极易与 Bootstrap 等框架的同名类冲突。
- 行内默认 `display: flex; justify-content: flex-start`，不支持 `justify` / `align` / `type` / `tag` 配置，需要自行覆盖 `.z-row` 样式。

## 常见错误写法

```vue
<!-- 错误：span 超出 1~12，没有对应样式，列宽不生效 -->
<z-col :span="24"></z-col>

<!-- 错误：把 gutter 写在 z-col 上，会被 z-row 在 mounted 时覆盖 -->
<z-row>
  <z-col :span="4" :gutter="20"></z-col>
</z-row>

<!-- 错误：col 被中间组件包住，拿不到 gutter -->
<z-row :gutter="20">
  <my-wrapper>
    <z-col :span="4"></z-col>
  </my-wrapper>
</z-row>

<!-- 错误：库不支持 justify / align / type 等 flex 配置 -->
<z-row type="flex" justify="space-between" align="middle">
  <z-col :span="4"></z-col>
</z-row>

<!-- 错误：以为响应式 offset 会按 offset 值生效，实际用的是 span 的值 -->
<z-col :xs="{ span: 1, offset: 2 }"></z-col>
```
