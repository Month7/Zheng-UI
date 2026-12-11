# Steps 步骤条

展示一个任务的多个步骤及当前进度。由 `z-steps`（容器）和 `z-step`（单个步骤）组合使用。

## 引入

`z-steps` 和 `z-step` **都没有全局注册**，需要按需引入并手动注册：

```js
import { zSteps, zStep } from 'zheng-ui'

export default {
  components: { zSteps, zStep }
}
```

## 用法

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

## Attributes

`z-steps`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| active | 已完成的步骤数（0 表示还没开始） | Number | - | 0 |
| space | 每个步骤的宽度，即连线长度，单位 px | Number | - | 200 |

`z-step`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| title | 步骤标题 | String | - | title |

## Events

无。步骤**不可点击**，只能通过修改 `active` 推进。

## Slots

无。`z-steps` 和 `z-step` 都没有插槽，标题只能通过 `title` prop 传。

## 限制与注意

- **`active` 的初始值不会生效**：容器只在 `watch` 到 `active` 变化时才把值同步给各个步骤，`mounted` 时没有做初始同步，所以页面刚渲染时一定是「全部未激活」，必须改变一次 `active` 才会更新。
- `active` 的语义是「已完成的步骤数」：`active = 1` 时第 1 个圆圈变成激活态并显示对勾，`active = 0` 时全部显示序号。
- `z-step` 必须是 `z-steps` 的**直接子组件**：它依赖 `this.$parent.$children` 计算自己的序号和「是否最后一个」，中间多包一层组件会导致序号错乱。
- `active` 超过步骤总数时所有步骤都会显示为激活态，组件不做上限校验，需要自行控制。
- 只支持横向布局和文字标题，没有描述文字、图标、自定义内容插槽，也没有「进行中 / 失败」等状态。

## 常见错误写法

```vue
<!-- 错误：期望 active 初始值生效，页面刚渲染时仍是全部未激活 -->
<z-steps :active="2">
  <z-step title="步骤1"></z-step>
  <z-step title="步骤2"></z-step>
</z-steps>

<!-- 错误：step 被中间组件包住，序号错乱 -->
<z-steps>
  <my-wrapper>
    <z-step title="步骤1"></z-step>
  </my-wrapper>
</z-steps>

<!-- 错误：库不支持 direction / status / description / icon，步骤也不可点击 -->
<z-steps direction="vertical" @click="onStepClick">
  <z-step title="步骤1" description="描述" status="process" icon="el-icon"></z-step>
</z-steps>
```
