---
title: 'Backtop 回到顶部'
---
# Backtop 回到顶部

页面滚动到一定高度后出现的「回到顶部」按钮。基于 Vue 2，全局注册名 `z-backtop`。

## 何时使用

- 页面内容很长、需要快速回到顶部
- 不建议：页面很短，或滚动发生在某个容器内部（本组件只监听 `window` 滚动）

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-backtop>`；按需引入：

```js
import { zBacktop } from 'zheng-ui'
Vue.component('z-backtop', zBacktop)
```

## 基础用法

<ClientOnly>
<Backtop/>
</ClientOnly>

把按钮内容放在默认插槽里（通常是文字或图标）：

```vue
<template>
  <div>
    <!-- 页面内容 -->
    <z-backtop>up</z-backtop>
  </div>
</template>
```

自定义位置和出现时机：

```vue
<z-backtop :right="60" :bottom="80" :visibilityHeight="200">↑</z-backtop>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :---------------- | :-------------------------------- | :----- | :----- | :--- |
| right | 距离页面右边距，单位 px | Number | - | 40 |
| bottom | 距离页面底部边距，单位 px | Number | - | 40 |
| visibilityHeight | 页面滚动高度超过该值才出现 | Number | - | 20 |
| target | **未生效**，见注意事项 | - | - | - |

## Events

无。

## Slots

| 名称 | 说明 |
| :------- | :------------------ |
| default | 按钮内容（文字 / 图标） |

## 注意事项

- **`target` prop 是无效的**：源码里虽然用 `document.querySelector(this.target)` 取了元素，但没有使用它，回到顶部始终操作 `document.documentElement` / `document.body` 的 `scrollTop`，所以传不传 `target` 效果都一样
- 只监听 `window` 的滚动事件，**容器内部的滚动不会触发**按钮出现
- `right` / `bottom` 在 `data` 里一次性初始化为内联样式，**运行中修改 props 不会更新位置**（没有 `watch` / `computed`）
- 滚动监听**没有解绑**（`mounted` 里 `addEventListener`，没有 `beforeDestroy` 移除），在路由切换场景下会残留
- 回到顶部是每 30ms 减少 1/5 滚动距离的缓动效果，点击后约 0.3 秒内回到顶部
- 按钮固定 40×40（`.backtop-body`），尺寸需通过 CSS 覆盖
