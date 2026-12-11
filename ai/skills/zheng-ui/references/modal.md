# Modal 模态框

居中弹出的对话框，带半透明遮罩。通过**命令式 API `this.$modal(option)`** 使用。

## 引入

`Vue.use(ZhengUI)` 会把 `$modal` 挂到 `Vue.prototype` 上，之后在任意组件里用 `this.$modal(...)`：

```js
import Vue from 'vue'
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)
```

`z-modal` 组件本身**没有全局注册**，推荐通过 `$modal` 使用；也可以 `import { zModal } from 'zheng-ui'` 按需引入，但需要自行处理挂载与关闭。

## 用法

```vue
<template>
  <div style="display:flex">
    <z-button type="primary" @click="showModal">点我</z-button>
  </div>
</template>

<script>
export default {
  methods: {
    showModal() {
      this.$modal({
        title: '这是一个 title',
        content: '这是 content'
      })
    }
  }
}
</script>
```

## 选项（`$modal` 的参数）

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| title | 模态框标题 | String | - | 标题 |
| content | 内容文本 | String | - | 内容 |
| enableContentHtml | 是否把 `content` 当 HTML 渲染（`v-html`） | Boolean | - | false |

## Events

无。点击「确认」按钮只会把内部 `visable` 置为 `false`，**不会向外派发事件**，也无法监听用户点了确认。

## Slots

无。

## 限制与注意

- 只有「确认」一个按钮，按钮文字固定为「确认」且不可配置；需要「取消 / 确认」或自定义按钮时本组件不满足。
- 关闭后**不会销毁 DOM**：实例仍挂在 `document.body` 上，只是隐藏；反复调用会不断累积节点。
- 同一个 `option`（`JSON.stringify` 结果相同）会复用上一次的实例；`option` 变了则新建实例，但**旧实例不会被移除**，若旧实例当时还开着会出现两个模态框叠在一起。
- `$modal` 挂载在全局 `Vue.prototype` 上，所以必须先 `Vue.use(ZhengUI)`。
- `enableContentHtml: true` 时 `content` 走 `v-html`，**不要传入用户可控内容**（XSS 风险）。
- 遮罩层是 `position: fixed` 全屏 + `z-index: 99`，弹窗内部元素层级需要高于 99 才不会被盖住。

## 常见错误写法

```vue
<!-- 错误：写成标签，库不提供 visible / v-model 控制 -->
<z-modal :visible="show" title="标题" @ok="onOk" @cancel="onCancel"></z-modal>
```

```js
// 错误：期望监听确认按钮，组件不派发任何事件，onOk 永远不会被调用
this.$modal({ title: 'x', content: 'y', onOk() {} })

// 错误：库不支持 width / footer / showCancel / maskClosable / closable
this.$modal({ title: 'x', content: 'y', width: 600, showCancel: true, maskClosable: true })

// 错误：没先 Vue.use，this.$modal 是 undefined
this.$modal({ title: 'x' })
```
