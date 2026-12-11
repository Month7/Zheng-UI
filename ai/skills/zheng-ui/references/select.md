# Select 选择框

从下拉列表中选择一项或多项。由 `z-select`（选择框）和 `z-option`（选项）组合使用。

## 引入

`Vue.use(ZhengUI)` **只全局注册了 `z-select-option`，没有注册 `z-select`**，所以两者都要手动注册；注册名自定，但模板标签必须与注册名一致（组件自身 `name` 是 `z-option`，推荐注册成 `z-option`）：

```js
import { zSelect, zSelectOption } from 'zheng-ui'

export default {
  components: { 'z-select': zSelect, 'z-option': zSelectOption }
}
```

## 用法

单选：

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

多选（`v-model` **必须是数组**）：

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

禁用某个选项：

```vue
<z-option :value="'选项2'" :label="'双皮奶'" :disabled="true"></z-option>
```

## Attributes

`z-select`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| value | 绑定值，单选为选中项的 `value`，多选必须为数组 | Any | - | - |
| multiple | 是否多选 | Boolean | - | false |

`z-option`：

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| :--- | :--- | :--- | :--- | :--- |
| value | 选项的值 | Any | - | - |
| label | 选项显示的文本 | String | - | - |
| disabled | 是否禁用该项 | Boolean | - | false |

## Events

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| input | 选中 / 取消选中时触发，用于 v-model | 单选：选中项的 `value`；多选：当前所有选中 `value` 的数组 |

## Slots

| 组件 | 名称 | 说明 |
| :--- | :--- | :--- |
| z-select | default | 存放 `z-option` |
| z-option | 无 | 选项文本由 `label` prop 决定，不能用默认插槽写内容 |

## 限制与注意

- **`z-select` 没有全局注册**，只写 `Vue.use(ZhengUI)` 就用 `<z-select>` 会报「未注册组件」；而 `z-option` 的全局注册名是 **`z-select-option`**，不是 `z-option`。
- 多选模式下 `v-model` **必须初始化为数组**：组件内部会做 `[...this.value]`，传 `null` / `undefined` 会直接报错，传字符串会被展开成字符数组。
- `z-option` 必须是 `z-select` 的**直接子组件**：它通过 `this.$parent` 与 select 实例比对来归属事件，包一层组件会导致选中无效；并且它 `inject` 了 `select`，脱离 `z-select` 单独使用会直接报错。
- 选中态高亮由 `z-option` 自己的 `data.selected` 维护，外部修改 `v-model` **不会同步高亮**（没有 `watch`），也不会更新输入框里显示的文本（`z-select` 的 `label` 只在点击选项时赋值）。
- 单选模式下初始高亮判断用的是字符串 `indexOf`（子串匹配），`value` 互为子串时可能误判高亮。
- 单选选中后下拉自动收起，多选保持展开；再次点击已选项会取消选中。
- **每次展开下拉都会给 `document.body` 追加一个 click 监听且不移除**，反复展开会累积监听器。
- 多个 `z-select` 共用同一个模块级 eventBus，靠实例比对区分；监听在 `mounted` 里注册且不解绑，组件销毁后回调仍会触发。
- 不支持 `filterable` / `clearable` / `disabled` / `placeholder`（placeholder 硬编码为「请选择」），也没有 `change` 事件。
- 输入框与下拉面板宽度固定 240px（`.z_input_inner` / `.z_input_dropdown`），选项过多时不会滚动，需要自行加 `max-height` / `overflow`。
- `z-select` 和 `z-option` 的样式里都带有**全局 `* { padding: 0; margin: 0 }`**，会重置整个页面的默认边距。

## 常见错误写法

```vue
<!-- 错误：只做了 Vue.use(ZhengUI)，z-select 没有全局注册 -->
<z-select v-model="value">
  <z-option :value="1" :label="'一'"></z-option>
</z-select>

<!-- 错误：按需引入时注册成 z-select-option，模板却写 z-option，标签与注册名不一致 -->
<z-option :value="1" :label="'一'"></z-option>

<!-- 错误：多选但 v-model 不是数组 -->
<z-select v-model="value" multiple>
  <z-option :value="1" :label="'一'"></z-option>
</z-select>

<!-- 错误：option 被中间组件包住，事件归属不到 select，点击无效 -->
<z-select v-model="value">
  <my-wrapper>
    <z-option :value="1" :label="'一'"></z-option>
  </my-wrapper>
</z-select>

<!-- 错误：库不支持 filterable / clearable / placeholder / change -->
<z-select v-model="value" filterable clearable placeholder="请选择城市" @change="onChange"></z-select>
```
