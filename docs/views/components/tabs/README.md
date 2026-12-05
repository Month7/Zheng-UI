---
title: 'Tabs 标签面板'
---
# Tabs 标签面板

在同一区域切换展示多组内容的标签页组件。基于 Vue 2，由 5 个组件组合使用：`z-tab`、`z-tab-head`、`z-tab-item`、`z-tab-body`、`z-tab-panel`。

## 何时使用

- 内容互斥、需要分组切换：详情页的多个维度、设置页的多个分类
- 不建议：内容需要同时可见时直接平铺；层级关系用 Cascader

## 引入

`Vue.use(zhengUI)` **只全局注册了 `z-tab`**，其余 4 个子组件必须手动引入：

```js
import zTab from 'zheng-ui/src/components/z-tab/z-tab'
import zTabHead from 'zheng-ui/src/components/z-tab/z-tab-head'
import zTabItem from 'zheng-ui/src/components/z-tab/z-tab-item'
import zTabBody from 'zheng-ui/src/components/z-tab/z-tab-body'
import zTabPanel from 'zheng-ui/src/components/z-tab/z-tab-panel'

export default {
  components: { zTab, zTabHead, zTabItem, zTabBody, zTabPanel }
}
```

## 基础用法

<ClientOnly>
<Tabs/>
</ClientOnly>

`z-tab-item`（标签）和 `z-tab-panel`（内容）用**相同的 `name`** 关联：

```vue
<template>
  <z-tab>
    <z-tab-head>
      <z-tab-item name="1">阿里</z-tab-item>
      <z-tab-item name="2">腾讯</z-tab-item>
      <z-tab-item name="3">百度</z-tab-item>
    </z-tab-head>
    <z-tab-body>
      <z-tab-panel name="1">阿里阿里阿里阿里</z-tab-panel>
      <z-tab-panel name="2">腾讯腾讯腾讯腾讯</z-tab-panel>
      <z-tab-panel name="3">百度百度百度百度</z-tab-panel>
    </z-tab-body>
  </z-tab>
</template>
```

## Attributes

| 组件 | 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------------ | :--- | :-------------------- | :----- | :--- | :--- |
| z-tab-item | name | 标签标识，与对应 panel 的 name 一致 | String | - | - |
| z-tab-panel | name | 内容标识，与对应 item 的 name 一致 | String | - | - |

`z-tab`、`z-tab-head`、`z-tab-body` 没有 props。

## Events

无对外事件。切换状态通过组件内部的 `eventBus`（`provide` / `inject`）维护，不向外派发。

## Slots

| 组件 | 名称 | 说明 |
| :----------- | :------- | :-------------------------- |
| z-tab | default | 放 `z-tab-head` 和 `z-tab-body` |
| z-tab-head | default | 放 `z-tab-item` |
| z-tab-item | default | 标签文字 |
| z-tab-body | default | 放 `z-tab-panel` |
| z-tab-panel | default | 该标签下的内容 |

## 注意事项

- **结构顺序是硬性的**：`z-tab` 必须是 `z-tab-head` + `z-tab-body` 两个直接子组件且 head 在前。它在 `mounted` 里用 `this.$children[1].$children[0].name` 取默认激活项，只写 head、顺序颠倒或中间多包一层组件都会报错（`Cannot read property '$children' of undefined`）
- `z-tab-item` 与 `z-tab-panel` 的 `name` 必须一一对应，否则点了标签内容不会切换
- 面板初始 `visible` 都是 `true`，靠 `z-tab` 挂载后派发一次 `changeName` 才收敛为「只显示第一个」，所以 panel 必须放在 `z-tab-body` 里（能 inject 到 eventBus）
- 激活样式类名是 **`z-tac-active`**（源码里就是这个拼写），要覆盖激活态样式请用这个类名
- 想监听切换：`z-tab-item` 没有 `$emit('click')`，必须用原生事件 `@click.native="onTabClick"`
- 不能通过 `v-model` / prop 外部控制当前项，也没有切换回调，完全由内部状态决定
