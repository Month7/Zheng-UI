# Button 按钮

用于触发一个操作（提交、取消、删除等）的基础按钮组件。全局注册名 `z-button`，按需引入名 `zButton`。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zButton } from 'zheng-ui'
Vue.component('z-button', zButton)
```

## 用法

`type` 决定背景色，共 5 种类型。组件根元素是 `<div>`（块级），多个按钮并排需要外层 flex 容器：

```vue
<template>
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

禁用状态：

```vue
<z-button type="primary" disabled @click="handleSubmit">主要按钮</z-button>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| type | 按钮类型，决定背景色 | String | primary / success / info / warn / danger | - |
| disabled | 是否禁用，禁用时不触发 click 事件 | Boolean | - | false |

## Events

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| click | 点击按钮时触发，禁用状态下不触发 | - |

## Slots

| 名称 | 说明 |
| :--- | :--- |
| default | 按钮内容 |

## 限制与注意事项

- 根元素是 `<div>`，不是 `<button>`：没有原生按钮语义，不支持 `type="submit"`、`form` 等原生属性。
- `type` 必须传上述 5 个值之一。传入其他值不报错，但会渲染成无背景色的白字样式，基本不可见。
- 移动端（`max-width: 768px`）按钮内边距会自动增大。

## 常见错误写法

```vue
<!-- 错误：没有 type，白字无背景，看不见 -->
<z-button>提交</z-button>

<!-- 错误：库不支持 size / round / loading / icon 等属性 -->
<z-button type="primary" size="small" loading round>提交</z-button>

<!-- 错误：disabled 时 click 不会触发，这里的逻辑永远不会执行 -->
<z-button type="primary" disabled @click="submit">提交</z-button>
```

需要图标、加载态、圆角、尺寸时，在 `<z-button>` 的默认插槽里放自定义内容，并自行用 CSS 实现。
