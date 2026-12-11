# Magnifying 放大镜（未实现，不要使用）

> ⚠️ **该组件尚未实现**，只是一个占位组件：模板里只有一句「这是放大镜组件」文本，没有任何 props、事件或插槽。**不要在项目中使用它。**

## 引入

`z-magnifying` **没有全局注册**；即使按需引入也只能渲染出一句占位文本：

```js
import { zMagnifying } from 'zheng-ui'
```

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

## Attributes / Events / Slots

无。

## 限制与注意

- 包入口导出了 `zMagnifying`，但组件内容就是上面这段占位文本，**没有任何放大镜功能**。
- 需要图片放大镜效果时，请自行实现（监听鼠标移动计算放大区域 + `background-position` 偏移），或引入第三方库。
- 文档站里该组件的属性表是从 InfiniteScroll 复制过来的（`:loadMore` 等），与本组件无关，不要据此生成代码。

## 常见错误写法

```vue
<!-- 错误：该组件未实现，渲染出来只有一句占位文本 -->
<z-magnifying :src="imgUrl" :scale="2"></z-magnifying>

<!-- 错误：库不提供 loadMore 等属性，那是 InfiniteScroll 的 API -->
<z-magnifying :loadMore="loadMore"></z-magnifying>
```
