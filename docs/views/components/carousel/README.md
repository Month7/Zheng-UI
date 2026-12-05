---
title: 'Carousel 轮播图'
---
# Carousel 轮播图

在固定区域内循环展示多张内容的轮播组件。基于 Vue 2，全局注册名 `z-carousel`，子项组件为 `z-carousel-item`。

## 何时使用

- 需要在首屏展示多张图片或卡片，并希望自动轮播
- 不建议：内容之间是并列的切换关系、需要用户精确选择某一项时，用 Tabs 更合适

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-carousel>`；按需引入：

```js
import { zCarousel, zCarouselItem } from 'zheng-ui'
Vue.component('z-carousel', zCarousel)
Vue.component('z-carousel-item', zCarouselItem)
```

## 基础用法

<ClientOnly>
<carousel />
</ClientOnly>

`z-carousel-item` 的 `name` 必须从 `"1"` 开始连续递增，组件靠它决定当前显示哪一项：

```vue
<template>
  <z-carousel>
    <z-carousel-item name="1">
      <div class="box">1</div>
    </z-carousel-item>
    <z-carousel-item name="2">
      <div class="box">2</div>
    </z-carousel-item>
    <z-carousel-item name="3">
      <div class="box">3</div>
    </z-carousel-item>
  </z-carousel>
</template>

<style>
.box {
  height: 200px;
  width: 600px;
  background: #cccccc;
}
</style>
```

## 自动播放

加上 `autoPlay` 后每 2 秒自动切到下一张；鼠标移入时暂停并显示左右箭头，移出后恢复。

```vue
<z-carousel autoPlay>
  <z-carousel-item name="1"><img src="./1.png" /></z-carousel-item>
  <z-carousel-item name="2"><img src="./2.png" /></z-carousel-item>
</z-carousel>
```

## z-carousel Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------- | :------------------------------- | :------ | :----- | :---- |
| autoPlay | 是否自动轮播，间隔 2 秒 | Boolean | - | false |

## z-carousel-item Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :------------------------------------------- | :----- | :----- | :--- |
| name | 当前项的序号，从 `"1"` 开始连续递增，必传 | String | - | - |

## Events

无。组件内部不向外派发事件，当前显示项由组件自己维护。

## Slots

| 组件 | 名称 | 说明 |
| :--------------- | :------- | :----------------------- |
| z-carousel | default | 存放 `z-carousel-item` |
| z-carousel-item | default | 每一项的内容 |

## 注意事项

- `z-carousel-item` 必须是 `z-carousel` 的**直接子组件**：父组件通过 `this.$children` 查找 `name` 为 `z-carousel-item` 的子组件来生成底部指示器并切换显示，中间再包一层组件会导致找不到子项（指示器为空、无法切换）
- `name` 跳号会导致对应项永远不显示：显示条件是 `index + 1 == name`
- 切换规则：点左箭头到第一张后停住（不循环），点右箭头到最后一张后回到第一张
- 定时器在组件销毁时**没有清理**（`beforeDestroy` 里的 `clearInterval` 被注释掉了），在 `v-if` 或路由切换场景下可能残留，建议避免频繁销毁，或自行在销毁前清理
- 切换动画依赖全局的 `.fade-*` 过渡类名（1 秒位移 + 淡入淡出，非 scoped），注意与其他使用同名过渡的组件冲突
