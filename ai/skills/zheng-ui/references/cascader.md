# Cascader 级联选择器

点击输入框展开多级选项、逐级选择的下拉组件。全局注册名 `z-cascader`（内部递归使用 `z-cascader-item`）。

## 引入

```js
// 方式一：全局注册（z-cascader-item 已一并注册）
import ZhengUI from 'zheng-ui'
Vue.use(ZhengUI)

// 方式二：按需引入
import { zCascader, zCascaderItem } from 'zheng-ui'
Vue.component('z-cascader', zCascader)
Vue.component('z-cascader-item', zCascaderItem)
```

## 用法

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
| :--- | :--- | :--- | :--- | :--- |
| options | 可选项数据源，每项含 `value` / `label` / `children` / `id` | Array | - | - |
| value / v-model | 绑定值，选中后通过 `input` 事件回传 | String | - | - |

## Events

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| input | 点击任意一级选项时触发，用于 v-model 双向绑定 | 被点击项的 `value`（单个字符串） |

## Slots

无。

## 限制与注意

- 回传的是**最后点击的那一级的 `value`**，不是路径数组；点击有下级的父节点同样会触发 `input`（同时展开子级）。要拿完整路径需自己在回调里处理。
- **外部传入的初始值不会回显**：组件用 data 里的 `selectValue` 渲染输入框，没有声明 `value` prop，v-model 实际是「选中后单向回传」。
- `options` 每项建议都带唯一 `id`：模板用 `:key="item.id"`，缺 `id` 会出现重复 key 警告。
- `options` 必须传（未声明默认值），不传会导致渲染报错。
- 下拉面板是 `position: absolute`，父容器需要有定位上下文（如 `position: relative`），否则会相对页面定位。
- 面板**不会自动收起**：点选后下拉仍然打开，需要再点一次输入框才收起；点击面板外部也不会收起。
- 输入框可直接输入文字，但输入不会过滤选项。
- 选中项高亮靠 `selectValue == model.value` 判断，因此只能高亮最后点击的那一项。

## 常见错误写法

```vue
<!-- 错误：期望回传完整路径数组，实际只回传最后点击那一级的 value -->
<z-cascader :options="options" v-model="path"></z-cascader>

<!-- 错误：库不支持 props 配置字段名，字段固定为 value / label / children -->
<z-cascader
  :options="options"
  :props="{ value: 'id', label: 'name', children: 'list' }"
></z-cascader>

<!-- 错误：库不支持 multiple / filterable / clearable / show-all-levels -->
<z-cascader :options="options" multiple filterable clearable></z-cascader>

<!-- 错误：不传 options，渲染报错 -->
<z-cascader></z-cascader>
```
