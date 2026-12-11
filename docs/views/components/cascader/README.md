---
title: 'Cascader 级联选择器'
---
# Cascader 级联选择器

点击输入框展开多级选项、逐级选择的下拉组件。基于 Vue 2，全局注册名 `z-cascader`（内部递归使用 `z-cascader-item`，无需手动引入）。

## 何时使用

- 选项具有明确的层级关系：省 / 市、分类 / 子分类等
- 不建议：只有一层选项时用 Select；需要一次看全所有层级时用 Tree 类组件

## 引入

通过 `Vue.use(zhengUI)` 全局注册后直接使用 `<z-cascader>`（`z-cascader-item` 已一并注册）；按需引入：

```js
import { zCascader, zCascaderItem } from 'zheng-ui'
Vue.component('z-cascader', zCascader)
Vue.component('z-cascader-item', zCascaderItem)
```

## 基础用法

<ClientOnly>
<Cascader/>
</ClientOnly>

`options` 的每一项需要 `value`（选中值）、`label`（显示文本），有下级时放在 `children` 数组里：

```vue
<template>
  <z-cascader :options="options" v-model="selected"></z-cascader>
</template>

<script>
export default {
  data() {
    return {
      selected: null,
      options: [
        {
          id: 1,
          value: '河北',
          label: '河北',
          children: [
            { id: 2, value: '唐山', label: '唐山' },
            { id: 3, value: '石家庄', label: '石家庄' }
          ]
        },
        {
          id: 4,
          value: '陕西',
          label: '陕西',
          children: [{ id: 5, value: '西安', label: '西安' }]
        },
        { id: 6, value: '江苏', label: '江苏' }
      ]
    }
  }
}
</script>
```

## Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :------- | :------------------------------------------ | :----- | :----- | :--- |
| options | 可选项数据源，每项含 `value` / `label` / `children` / `id` | Array | - | - |
| value / v-model | 绑定值，选中后通过 `input` 事件回传 | String | - | - |

## Events

| 事件名 | 说明 | 回调参数 |
| :----- | :------------------------ | :--------------------------- |
| input | 点击任意一级选项时触发，用于 v-model 双向绑定 | 被点击项的 `value`（单个字符串） |

## Slots

无。

## 注意事项

- 回传的是**最后点击的那一级的 `value`**，不是路径数组；点击有下级的父节点同样会触发 `input`（同时展开子级），所以要拿到「省 / 市」完整路径需要自己在回调里处理
- **外部传入的初始值不会回显**：组件内部用 data 里的 `selectValue` 渲染输入框，没有声明 `value` prop，所以 v-model 实际是「选中后单向回传」
- `options` 每项建议都带唯一 `id`：模板用 `:key="item.id"`，缺 `id` 会出现重复 key 警告
- `options` 必须传（未声明默认值），不传会导致渲染报错
- 下拉面板 `.wrapper` 是 `position: absolute`，父容器需要有定位上下文（如 `position: relative`），否则会相对页面定位
- 面板**不会自动收起**：点选后下拉仍然打开，需要再点一次输入框才会收起；点击面板外部也不会收起
- 输入框本身可直接输入文字（`v-model` 绑在 input 上），但输入不会过滤选项
- 选中项高亮靠 `selectValue == model.value` 判断，因此只能高亮最后点击的那一项
