# Carousel 轮播图

在固定区域内循环展示多张内容的轮播组件。由 `z-carousel`（容器）和 `z-carousel-item`（子项）组合使用。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zCarousel, zCarouselItem } from 'zheng-ui'
Vue.component('z-carousel', zCarousel)
Vue.component('z-carousel-item', zCarouselItem)
```

## 用法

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

加上 `autoPlay` 后每 2 秒自动切到下一张；鼠标移入时暂停并显示左右箭头，移出后恢复：

```vue
<z-carousel autoPlay>
  <z-carousel-item name="1"><img src="./1.png" /></z-carousel-item>
  <z-carousel-item name="2"><img src="./2.png" /></z-carousel-item>
</z-carousel>
```

## Attributes

`z-carousel`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| autoPlay | 是否自动轮播，间隔 2 秒 | Boolean | - | false |

`z-carousel-item`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| name | 当前项的序号，从 `"1"` 开始连续递增，必传 | String | - | - |

## Events

无。组件内部不向外派发事件，当前显示项由组件自己维护。

## Slots

| 组件 | 名称 | 说明 |
| :--- | :--- | :--- |
| z-carousel | default | 存放 `z-carousel-item` |
| z-carousel-item | default | 每一项的内容 |

## 限制与注意

- `z-carousel-item` 必须是 `z-carousel` 的**直接子组件**：父组件通过 `this.$children` 查找子项来生成底部指示器并切换显示，中间再包一层组件会导致指示器为空、无法切换。
- `name` 跳号会导致对应项永远不显示（显示条件是 `index + 1 == name`）。
- 切换规则：点左箭头到第一张后停住（不循环），点右箭头到最后一张后回到第一张。
- 定时器在组件销毁时**没有清理**，在 `v-if` 或路由切换场景下可能残留。
- 切换动画依赖全局的 `.fade-*` 过渡类名（非 scoped），注意与其他使用同名过渡的组件冲突。

## 常见错误写法

```vue
<!-- 错误：name 跳号，第 3 项永远不会显示 -->
<z-carousel>
  <z-carousel-item name="1">1</z-carousel-item>
  <z-carousel-item name="3">3</z-carousel-item>
</z-carousel>

<!-- 错误：库不支持 interval / height / indicator-position / v-model -->
<z-carousel :interval="3000" height="300" indicator-position="outside" v-model="index">
  <z-carousel-item name="1">1</z-carousel-item>
</z-carousel>

<!-- 错误：item 被中间组件包住，父组件找不到子项 -->
<z-carousel>
  <my-wrapper>
    <z-carousel-item name="1">1</z-carousel-item>
  </my-wrapper>
</z-carousel>
```
