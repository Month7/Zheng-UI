import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { resolve } from 'node:path'

// 默认把数据源指向仓库根（工作区的 zheng-ui），也可用 ZHENG_UI_ROOT 覆盖
const root = resolve(process.env.ZHENG_UI_ROOT ?? '..')

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [resolve('dist/index.js')],
  env: { ...process.env, ZHENG_UI_ROOT: root }
})

const client = new Client({ name: 'zheng-ui-mcp-smoke', version: '0.0.0' })
await client.connect(transport)

const { tools } = await client.listTools()
console.log('tools:', tools.map(tool => tool.name).join(', '))

const list = await client.callTool({ name: 'list_components', arguments: {} })
console.log('\n--- list_components ---')
console.log(list.content[0].text)

const doc = await client.callTool({ name: 'get_component_doc', arguments: { name: 'button' } })
console.log('\n--- get_component_doc(button) 前 5 行 ---')
console.log(doc.content[0].text.split('\n').slice(0, 5).join('\n'))

const bad = await client.callTool({ name: 'get_component_doc', arguments: { name: '../package' } })
console.log('\n--- 非法组件名（应被拒绝）---')
console.log('isError:', bad.isError, '|', bad.content[0].text)

const search = await client.callTool({ name: 'search_docs', arguments: { keyword: 'v-model' } })
console.log('\n--- search_docs(v-model) 前 6 行 ---')
console.log(search.content[0].text.split('\n').slice(0, 6).join('\n'))

const version = await client.callTool({ name: 'get_version', arguments: {} })
console.log('\n--- get_version ---')
console.log(version.content[0].text)

await client.close()
