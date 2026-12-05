---
title: 'Steps 步骤条'
---
# Steps 步骤条

展示一个任务的多个步骤及当前进度。基于 Vue 2，由 `z-steps`（容器）和 `z-step`（单个步骤）组合使用。

## 何时使用

- 任务有明确的先后顺序：下单流程、审批流程、向导式表单
- 不建议：内容之间没有顺序关系时用 Tabs

## 引入

`z-steps` 和 `z-step` **都没有全局注册，也没有从包入口导出**，必须手动引入：

```js
import zSteps from 'zheng-ui/src/components/z-steps'
import zStep from 'zheng-ui/src/components/z-step'

export default {
  components: { zSteps, zStep }
}
```

## 基础用法

<ClientOnly>
<Steps/>
</ClientOnly>

`active` 表示「已完成的步骤数」，从 0 开始；通过改变它来推进进度：

```vue
<template>
  <div>
    <z-steps :active="active" :space="250">
      <z-step title="步骤1"></z-step>
      <z-step title="步骤2"></z-step>
      <z-step title="步骤3"></z-step>
    </z-steps>
    <z-button type="primary" @click="nextStep">下一步</z-button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      active: 0
    }
  },
  methods: {
    nextStep() {
      this.active++
    }
  }
}
</script>
```

## z-steps Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :----- | :------------------------------- | :----- | :----- | :--- |
| active | 已完成的步骤数（0 表示还没开始） | Number | - | 0 |
| space | 每个步骤的宽度，即连线长度，单位 px | Number | - | 200 |

## z-step Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :---- | :-------- | :----- | :----- | :------ |
| title | 步骤标题 | String | - | title |

## Events

无。步骤**不可点击**，只能通过修改 `active` 推进。

## Slots

无。`z-steps` 和 `z-step` 都没有插槽，标题只能通过 `title` prop 传。

## 注意事项

- **`active` 的初始值不会生效**：容器只在 `watch` 到 `active` 变化时才把值同步给各个步骤，`mounted` 时没有做一次初始同步，所以页面刚渲染时一定是「全部未激活」，必须改变一次 `active` 才会更新
- `active` 的语义是「已完成的步骤数」：`active = 1` 时第 1 个圆圈变成激活态并显示对勾，`active = 0` 时全部显示序号
- `z-step` 必须是 `z-steps` 的**直接子组件**：它依赖 `this.$parent.$children` 计算自己的序号和「是否最后一个」（用来决定是否画连线），中间多包一层组件会导致序号错乱
- `active` 超过步骤总数时所有步骤都会显示为激活态，组件不做上限校验，需要自行控制
- 只支持横向布局和文字标题，没有描述文字、图标、自定义内容插槽，也没有「进行中 / 失败」等状态
- 样式里 `.active` / `.default` 是 `scoped` 的，但要覆盖颜色需注意作用域
