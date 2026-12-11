# InfiniteScroll 无限滚动

监听容器滚动、内容超出时回调加载更多数据的容器组件。全局注册名 `z-infinitescroll`。

## 引入

```js
// 方式一：全局注册
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zInfinitescroll } from 'zheng-ui'
Vue.component('z-infinitescroll', zInfinitescroll)
```

## 用法

把列表放在默认插槽里，并把加载函数用 `:loadMore="loadMore"` 传给组件：

```vue
<template>
  <z-infinitescroll :loadMore="loadMore">
    <li v-for="i in count" :key="i" class="infinite-list-item">{{ i }}</li>
  </z-infinitescroll>
</template>

<script>
export default {
  data() {
    return {
      count: 5
    }
  },
  methods: {
    loadMore() {
      this.count++
    }
  }
}
</script>

<style>
.infinite-list-item {
  height: 50px;
  margin: 10px;
  background: #e8f3fe;
}
</style>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| loadMore | 触发加载时调用的函数，必传 | Function | - | - |

## Events

无。加载回调通过 `loadMore` prop 传入，不是事件。

## Slots

| 名称 | 说明 |
| :--- | :--- |
| default | 列表内容 |

## 限制与注意

- `loadMore` 必须传，且要写函数引用 `:loadMore="loadMore"`，不要写成 `:loadMore="loadMore()"`；不传会在滚动时抛 `loadMore is not a function`。
- 容器高度写死为 **250px**（`.scorll-container`，全局非 scoped 样式）且自带 `overflow-y: scroll`；要其他高度需自行覆盖该类。
- 触发条件是「最后一个子元素的底部超出容器高度」，**不是「滚动到底部」**：内容一旦超过容器高度，滚动时就会持续触发 `loadMore`，没有更多数据时需要在回调里自行停止追加。
- 连续触发有 250ms 节流。
- 只监听容器自身的滚动，不监听 `window`；页面级无限滚动需要自己监听 `window`。
- 组件销毁时没有解绑滚动事件，在 `v-if` / 路由切换场景下可能残留。

## 常见错误写法

```vue
<!-- 错误：写成调用，滚动时抛 loadMore is not a function -->
<z-infinitescroll :loadMore="loadMore()">
  <li>1</li>
</z-infinitescroll>

<!-- 错误：库不支持 distance / immediate-check / disabled 等属性 -->
<z-infinitescroll :loadMore="loadMore" :distance="100" :immediate-check="true">
  <li>1</li>
</z-infinitescroll>

<!-- 错误：期望页面级（window）滚动触发，本组件只监听自身容器 -->
<z-infinitescroll :loadMore="loadMore" style="height: auto">
  <li>1</li>
</z-infinitescroll>
```
