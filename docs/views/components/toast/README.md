---
title: 'Toast 消息'
---
# Toast 消息

从页面顶部滑入的轻量消息提示。基于 Vue 2，通过**命令式 API `this.$toast(option)`** 使用，不要写成 `<z-toast>` 标签。

## 何时使用

- 操作成功 / 失败后的即时反馈，不需要用户确认
- 不建议：需要用户必须处理的信息用 Modal；需要长期展示的内容直接放在页面里

## 引入

`Vue.use(zhengUI)` 会把 `$toast` 挂到 `Vue.prototype` 上，之后在任意组件里用 `this.$toast(...)`：

```js
import Vue from 'vue'
import zhengUI from 'zheng-ui'
Vue.use(zhengUI)
```

`z-toast` 组件本身**没有全局注册**，推荐通过 `$toast` 使用；也可以 `import { zToast } from 'zheng-ui'` 按需引入，但需要自行处理挂载与关闭。

## 基础用法

<ClientOnly>
<Toast/>
</ClientOnly>

```vue
<template>
  <div style="display:flex">
    <z-button type="success" @click="showSuccess">成功</z-button>
    <z-button type="danger" @click="showError">错误</z-button>
  </div>
</template>

<script>
export default {
  methods: {
    showSuccess() {
      this.$toast({
        content: '操作成功',
        type: 'success'
      })
    },
    showError() {
      this.$toast({
        content: '操作失败',
        type: 'danger',
        showClose: true,
        delay: 0,
        onClose() {
          console.log('已关闭')
        }
      })
    }
  }
}
</script>
```

## 选项（`$toast` 的参数）

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :---------------- | :-------------------------------------- | :-------- | :----------------------------- | :--------- |
| content | 消息文本 | String | - | 这是内容 |
| type | 消息类型，决定配色 | String | success / info / warn / danger | success |
| enableContentHtml | 是否把 `content` 当 HTML 渲染（`v-html`） | Boolean | - | false |
| showClose | 是否显示「关闭」按钮 | Boolean | - | **false** |
| delay | 显示时长（毫秒），设为 `0` 则不自动关闭 | Number | - | 2000 |
| onClose | 关闭动画结束后的回调 | Function | - | - |

## Events

无。关闭回调通过 `onClose` 选项传入。

## Slots

无。

## 注意事项

- **`type` 没有 `error`**，错误类型是 `danger`；`type` 的值会被直接当作 class 名使用，传其他值不会报错但没有对应样式
- **`showClose` 默认是 `false`**（不是 `true`），需要手动关闭按钮时必须显式传 `showClose: true`
- `delay: 0` 表示不自动关闭，此时通常要配合 `showClose: true`，否则这条消息无法关掉
- 关闭动画 0.5 秒，`onClose` 在**动画结束后**才触发，回调里的 `this` 指向被关闭的 toast 实例
- 同一时刻只会存在一个 toast：再次调用 `$toast` 会先关闭上一个
- 水平居中**没有真正生效**（源码里写的是无效 CSS `translate: transfromX(-50%)`），toast 实际从页面中线偏左的位置开始；要居中需自行覆盖 `.toast-container` 样式
- `.success` / `.info` / `.warn` / `.danger` 是**全局非 scoped 样式且类名很通用**，会给页面上同名的元素上色，注意命名冲突
- `enableContentHtml: true` 时 `content` 走 `v-html`，**不要传入用户可控内容**（XSS 风险）
