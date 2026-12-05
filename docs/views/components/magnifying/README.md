---
title: 'Magnifying 放大镜'
---
# Magnifying 放大镜

> ⚠️ **该组件尚未实现**，目前只是一个占位组件：模板里只有一句「这是放大镜组件」文本，没有任何 props、事件或插槽。**不要在项目中使用它**。

<ClientOnly>
<Magnifying/>
</ClientOnly>

## 当前实现

```vue
<template>
  <div class="">
    这是放大镜组件
  </div>
</template>

<script>
export default {
  name: 'z-magnifying'
}
</script>
```

## 引入

`z-magnifying` **没有全局注册，也没有从包入口导出**；即使手动引入也只能渲染出一句占位文本：

```js
import zMagnifying from 'zheng-ui/src/components/z-magnifying'
```

## Attributes / Events / Slots

无。

## 注意事项

- 原文档里的 `:loadMore` 属性表是从 InfiniteScroll 复制过来的，与本组件无关
- 需要图片放大镜效果时，请自行实现（监听鼠标移动计算放大区域 + `background-position` 偏移），或引入第三方库
- 文档站 demo 组件 `Magnifying.vue` 里也混入了 InfiniteScroll 的示例代码，同样是遗留问题
