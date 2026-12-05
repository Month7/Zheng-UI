---
title: 'Layout 布局'
---
# Layout 布局

基于 12 列栅格的布局系统，参照 Bootstrap 的响应式设计。基于 Vue 2，由 `z-row`（行）和 `z-col`（列）组合使用。

## 何时使用

- 需要把页面按比例分成若干栏，并要求在不同屏幕宽度下自适应
- 不建议：只需要简单的横向排列时直接用 flex 布局

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-row>` / `<z-col>`；按需引入：

```js
import { zRow, zCol } from 'zheng-ui'

export default {
  components: { 'z-row': zRow, 'z-col': zCol }
}
```

## 基础用法

<ClientOnly>
<Layout/>
</ClientOnly>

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

## 分栏间隔

`gutter` 指定每栏之间的间隔（px），只需设在 `z-row` 上：

```vue
<z-row :gutter="20">
  <z-col :span="4"></z-col>
  <z-col :span="4"></z-col>
</z-row>
```

## 分栏偏移

`offset` 表示左侧空出几列：

```vue
<z-row>
  <z-col :span="4"></z-col>
  <z-col :span="4" :offset="4"></z-col>
</z-row>
```

## 响应式布局

五个断点：`xs`（< 576px）、`sm`（576 ~ 768px）、`md`（768 ~ 992px）、`lg`（992 ~ 1200px）、`xl`（≥ 1200px）。传对象 `{ span, offset }`：

```vue
<z-row>
  <z-col :span="4" :xs="{ span: 1 }" :sm="{ span: 7 }"></z-col>
  <z-col :span="4" :xs="{ span: 1, offset: 2 }" :sm="{ span: 7 }"></z-col>
  <z-col :span="4"></z-col>
</z-row>
```

## z-row Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------ | :------------------------ | :------------ | :----- | :--- |
| gutter | 栅格间隔，单位 px | String / Number | - | 0 |

## z-col Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :----- | :------------------------------------------ | :------------ | :----------------- | :--- |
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
| :----- | :------- | :-------- |
| z-row | default | 存放 `z-col` |
| z-col | default | 该列的内容 |

## 注意事项

- `span` / `offset` 只生成了 **1 ~ 12** 的类（SCSS 循环 `@for $i from 1 through 12`），传 0 或大于 12 的值没有对应样式；`offset: 0` 是默认值，不会生成类
- **响应式的 `offset` 有 bug**：`createClass` 里生成的是 `offset-xs-${span}`（用的是 `span` 的值而不是 `offset`），所以 `:xs="{ span: 1, offset: 2 }"` 实际偏移的是 1 列
- 断点边界有重叠：`xs` 是 `max-width: 576px`、`sm` 是 `min-width: 576px and max-width: 768px`，恰好 576px 时两者同时生效（`sm` 在源码中靠后，会覆盖 `xs`）
- `gutter` 只需在 `z-row` 上设置，父组件会在 `mounted` 时把它写进每个子 `z-col`；`z-col` 自己传的 `gutter` 会被覆盖
- `z-row` 的 `rowStyle` 依赖 `gutter`，不传 `gutter` 时会算出 `margin: 0 -NaNpx`（无效值，不报错但也不生效）
- `z-col` 必须作为 `z-row` 的**直接子组件**，父组件靠 `this.$children` 分发 `gutter`
- `z-col` 的样式是 `lang="scss"` 且非 scoped，列宽类名（`.col-1` ~ `.col-12` 等）是全局的，注意与其他样式冲突
- 行内默认 `display: flex; justify-content: flex-start`，不支持 `justify` / `align` 配置，需要自行覆盖 `.z-row` 样式
