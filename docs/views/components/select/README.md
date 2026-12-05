---
title: 'Select 选择框'
---
# Select 选择框

从下拉列表中选择一项或多项。基于 Vue 2，由 `z-select`（选择框）和 `z-option`（选项）组合使用。

## 何时使用

- 选项少于 20 条、需要从固定列表中选择
- 不建议：选项有层级关系用 Cascader；选项极多需要搜索时本组件不支持过滤

## 引入

`Vue.use(zhengUI)` **只全局注册了 `z-select-option`，没有注册 `z-select`**（虽然包入口导出了 `zSelect`），所以两者都要手动注册：

```js
import { zSelect, zSelectOption } from 'zheng-ui'

export default {
  components: { 'z-select': zSelect, 'z-select-option': zSelectOption }
}
```

## 基础用法

<ClientOnly>
<Select/>
</ClientOnly>

```vue
<template>
  <z-select v-model="value">
    <z-option
      v-for="item in options"
      :key="item.value"
      :value="item.value"
      :label="item.label"
    ></z-option>
  </z-select>
</template>

<script>
export default {
  data() {
    return {
      value: null,
      options: [
        { value: '选项1', label: '黄金糕' },
        { value: '选项2', label: '双皮奶' },
        { value: '选项3', label: '蚵仔煎' }
      ]
    }
  }
}
</script>
```

## 禁用选项

给 `z-option` 加 `disabled` 即可禁用该项：

```vue
<z-option :value="'选项2'" :label="'双皮奶'" :disabled="true"></z-option>
```

## 多选

加 `multiple` 后 `v-model` 绑定**必须是数组**，再次点击已选项会取消选中，下拉框保持展开：

```vue
<template>
  <z-select v-model="values" multiple>
    <z-option v-for="item in options" :key="item.value" :value="item.value" :label="item.label"></z-option>
  </z-select>
</template>

<script>
export default {
  data() {
    return {
      values: [],
      options: [
        { value: '多选1', label: '吃饭' },
        { value: '多选2', label: '睡觉' }
      ]
    }
  }
}
</script>
```

## z-select Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------- | :----------------------------------------------- | :------ | :----- | :---- |
| value | 绑定值，单选为选中项的 `value`，多选必须为数组 | Any | - | - |
| multiple | 是否多选 | Boolean | - | false |

## z-option Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :-------- | :------------------------ | :------ | :----- | :---- |
| value | 选项的值 | Any | - | - |
| label | 选项显示的文本 | String | - | - |
| disabled | 是否禁用该项 | Boolean | - | false |

## Events

| 事件名 | 说明 | 回调参数 |
| :----- | :------------------------ | :---------------------------------- |
| input | 选中 / 取消选中时触发，用于 v-model | 单选：选中项的 `value`；多选：当前所有选中 `value` 的数组 |

## Slots

| 组件 | 名称 | 说明 |
| :-------- | :------- | :--------------- |
| z-select | default | 存放 `z-option` |
| z-option | 无 | 选项文本由 `label` prop 决定 |

## 注意事项

- **`z-select` 没有全局注册**，只写 `Vue.use(zhengUI)` 就用 `<z-select>` 会报「未注册组件」
- 多选模式下 `v-model` **必须初始化为数组**：组件内部会做 `[...this.value]`，传 `null` / 字符串会直接报错
- `z-option` 必须是 `z-select` 的**直接子组件**：它通过 `this.$parent` 把事件归属到对应的 select 实例，包一层组件会导致选中无效
- 选中态高亮由 `z-option` 自己的 `data.selected` 维护，外部修改 `v-model` **不会同步高亮**（没有 `watch`）
- 单选模式下初始高亮判断用的是字符串 `indexOf`（子串匹配），`value` 互为子串时可能误判高亮
- 下拉面板宽度固定 240px（`.z_input_dropdown`），选项过多时不会滚动，需要自行加 `max-height` / `overflow`
- `z-select` 和 `z-option` 的样式里都带有**全局 `* { padding: 0; margin: 0 }`**，会重置整个页面的默认边距
- 关闭下拉时会给 `document.body` 追加 `click` 监听且**不移除**，反复开关会累积监听器
