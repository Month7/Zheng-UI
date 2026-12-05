---
title: 'Button 按钮'
---
# Button 按钮

用于触发一个操作（提交、取消、删除等）的基础按钮组件。基于 Vue 2，全局注册名为 `z-button`。

## 何时使用

- 需要用户主动触发一个操作：提交表单、确认 / 取消、删除等
- 不建议：页面跳转请用 `<a>` / `<router-link>`；纯展示文本不需要按钮

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-button>`；按需引入：

```js
import { zButton } from 'zheng-ui'
Vue.component('z-button', zButton)
```

## 基础用法

<ClientOnly>
<buttons />
</ClientOnly>

`type` 决定按钮的背景色，共 5 种类型：

```vue
<template>
  <!-- 根元素是 div（块级），多个按钮并排需要外层 flex 容器 -->
  <div class="btn-group">
    <z-button type="primary">主要按钮</z-button>
    <z-button type="success">成功按钮</z-button>
    <z-button type="info">信息按钮</z-button>
    <z-button type="warn">警告按钮</z-button>
    <z-button type="danger">危险按钮</z-button>
  </div>
</template>

<style>
.btn-group {
  display: flex;
  flex-wrap: wrap;
}
</style>
```

## 禁用状态

设置 `disabled` 后按钮半透明、鼠标为禁用态，并且**不会触发 `click` 事件**。

```vue
<z-button type="primary" disabled @click="handleSubmit">主要按钮</z-button>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :---- | :----------------------------------- | :------ | -------------------------------------- | :---- |
| type | 按钮类型，决定背景色 | String | primary / success / info / warn / danger | - |
| disabled | 是否禁用，禁用时不触发 click 事件 | Boolean | - | false |

## Events

| 事件名 | 说明 | 回调参数 |
| :----- | :----------------------------- | :------- |
| click | 点击按钮时触发，禁用状态下不触发 | - |

## Slots

| 名称 | 说明 |
| :------- | :------- |
| default | 按钮内容 |

## 注意事项

- 组件根元素是 `<div>`（块级），不是 `<button>`；多个按钮并排时需要外层 `display: flex` 容器
- `type` 传入非上述 5 个值时不报错，渲染为无背景色的默认样式（白字无背景，基本不可见），请务必传有效值
- 移动端（`max-width: 768px`）按钮内边距自动增大
