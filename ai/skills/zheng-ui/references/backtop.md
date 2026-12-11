# Backtop 回到顶部

页面滚动到一定高度后出现的「回到顶部」按钮。全局注册名 `z-backtop`。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zBacktop } from 'zheng-ui'
Vue.component('z-backtop', zBacktop)
```

## 用法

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
| :--- | :--- | :--- | :--- | :--- |
| right | 距离页面右边距，单位 px | Number | - | 40 |
| bottom | 距离页面底部边距，单位 px | Number | - | 40 |
| visibilityHeight | 页面滚动高度超过该值才出现 | Number | - | 20 |
| target | **未生效**，见限制与注意 | - | - | - |

## Events

无。

## Slots

| 名称 | 说明 |
| :--- | :--- |
| default | 按钮内容（文字 / 图标） |

## 限制与注意

- **`target` prop 是无效的**：源码里虽然取了元素但没有使用它，回到顶部始终操作 `document.documentElement` / `document.body` 的 `scrollTop`，传不传 `target` 效果都一样。
- 只监听 `window` 的滚动事件，**容器内部的滚动不会触发**按钮出现。
- `right` / `bottom` 在 `data` 里一次性初始化为内联样式，**运行中修改 props 不会更新位置**（没有 `watch` / `computed`）。
- 滚动监听**没有解绑**，在路由切换场景下会残留。
- 回到顶部是每 30ms 减少 1/5 滚动距离的缓动效果，点击后约 0.3 秒内回到顶部。
- 按钮固定 40×40（`.backtop-body`），尺寸需通过 CSS 覆盖。

## 常见错误写法

```vue
<!-- 错误：以为 target 能指定滚动容器，该 prop 无效 -->
<z-backtop target="#list">↑</z-backtop>

<!-- 错误：滚动发生在容器内部时按钮不会出现（本组件只监听 window） -->
<div class="scroll-box" style="height:300px;overflow:auto">
  <z-backtop>↑</z-backtop>
</div>

<!-- 错误：库不支持 duration / @click 事件等配置 -->
<z-backtop :duration="500" @click="onClick">↑</z-backtop>
```
