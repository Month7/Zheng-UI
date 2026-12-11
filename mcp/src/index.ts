import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

const SERVER_NAME = 'zheng-ui-mcp'
const SERVER_VERSION = '0.1.0'
// 本 server 适配的 zheng-ui 版本，与 package.json 的 peerDependencies 保持一致
const ADAPTED_VERSION = '0.1.9'

interface DataSource {
  /** zheng-ui 包根目录 */
  root: string
  /** 实际安装的 zheng-ui 版本 */
  version: string
  /** SKILL.md 中声明的适配版本 */
  declaredVersion: string | null
  /** ai/skills/zheng-ui 目录 */
  skillDir: string
  /** references 目录下的组件文档名（不含 .md） */
  components: string[]
}

function readJson(file: string): Record<string, unknown> {
  return JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown>
}

/**
 * 定位数据源：只认用户项目里实际安装的 zheng-ui，不内置任何文档副本，
 * 否则资料会与用户实装版本漂移。按顺序尝试：ZHENG_UI_ROOT → cwd 逐级向上 → server 自身依赖树。
 */
function locate(): DataSource {
  const candidates: string[] = []
  const problems: string[] = []

  if (process.env.ZHENG_UI_ROOT) {
    candidates.push(resolve(process.env.ZHENG_UI_ROOT))
  }

  let dir = process.cwd()
  for (;;) {
    candidates.push(join(dir, 'node_modules', 'zheng-ui'))
    const parent = dirname(dir)
    if (parent === dir) break
    dir = parent
  }

  try {
    const require = createRequire(import.meta.url)
    candidates.push(dirname(require.resolve('zheng-ui/package.json')))
  } catch {
    // server 自身依赖树里没有 zheng-ui，属于正常情况
  }

  for (const root of candidates) {
    const pkgFile = join(root, 'package.json')
    if (!existsSync(pkgFile)) continue

    let pkg: Record<string, unknown>
    try {
      pkg = readJson(pkgFile)
    } catch {
      continue
    }
    if (pkg.name !== 'zheng-ui') continue

    const version = typeof pkg.version === 'string' ? pkg.version : '未知'
    const skillDir = join(root, 'ai', 'skills', 'zheng-ui')
    if (!existsSync(skillDir)) {
      problems.push(`${root}（zheng-ui ${version}）缺少 ai/skills/zheng-ui 目录，该版本未随包发布 AI 资料`)
      continue
    }

    const referencesDir = join(skillDir, 'references')
    const components = existsSync(referencesDir)
      ? readdirSync(referencesDir)
          .filter(name => name.endsWith('.md'))
          .map(name => name.slice(0, -3))
          .sort()
      : []

    const skillFile = join(skillDir, 'SKILL.md')
    const declared = existsSync(skillFile)
      ? readFileSync(skillFile, 'utf8').match(/zheng-ui \d+\.\d+\.\d+/g)
      : null

    return {
      root,
      version,
      declaredVersion: declared ? declared[0].replace('zheng-ui ', '') : null,
      skillDir,
      components
    }
  }

  const detail = problems.length > 0 ? `\n已尝试但不可用：\n- ${problems.join('\n- ')}` : ''
  throw new Error(
    `未找到可用的 zheng-ui 数据源。请在已安装 zheng-ui 的项目目录中启动本服务，` +
      `或用环境变量 ZHENG_UI_ROOT 指向 zheng-ui 包根目录。${detail}`
  )
}

function firstHeading(file: string): string {
  const first = readFileSync(file, 'utf8').split(/\r?\n/).find(line => line.startsWith('# '))
  return first ? first.slice(2).trim() : basename(file, '.md')
}

function text(body: string) {
  return { content: [{ type: 'text' as const, text: body }] }
}

function errorText(message: string) {
  return { content: [{ type: 'text' as const, text: message }], isError: true }
}

function createServer(source: DataSource): McpServer {
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION })

  server.registerTool(
    'list_components',
    {
      title: '列出 zheng-ui 组件',
      description:
        '列出当前已安装的 zheng-ui 提供的全部组件及其参考文档名。生成代码前先调用它确认组件是否存在。'
    },
    async () => {
      if (source.components.length === 0) {
        return errorText(`zheng-ui ${source.version} 的 references 目录为空，没有可用组件文档。`)
      }
      const lines = source.components.map(name => {
        const file = join(source.skillDir, 'references', `${name}.md`)
        return `- ${name} — ${firstHeading(file)}`
      })
      return text(
        `zheng-ui ${source.version} 共 ${source.components.length} 个组件参考文档：\n` +
          `${lines.join('\n')}\n\n` +
          `用 get_component_doc(name) 获取某个组件的完整 API、限制与常见错误写法。`
      )
    }
  )

  server.registerTool(
    'get_component_doc',
    {
      title: '获取组件文档',
      description:
        '返回指定组件的完整参考文档：引入方式、props、events、slots、限制与常见错误写法。' +
        '写组件代码前必须先读这份文档，不要凭同类组件库推测属性。',
      inputSchema: {
        name: z.string().describe('组件参考文档名，取自 list_components，例如 button、select、layout')
      }
    },
    async ({ name }) => {
      if (!source.components.includes(name)) {
        return errorText(
          `未找到组件文档 "${name}"。可用组件：${source.components.join('、')}。`
        )
      }
      const file = join(source.skillDir, 'references', `${name}.md`)
      return text(`<!-- 来自 zheng-ui ${source.version} -->\n\n${readFileSync(file, 'utf8')}`)
    }
  )

  server.registerTool(
    'search_docs',
    {
      title: '搜索文档',
      description: '在 SKILL.md 与全部组件参考文档中按关键字搜索，返回命中的文件、行号与原文。',
      inputSchema: {
        keyword: z.string().min(1).describe('搜索关键字，例如 v-model、disabled、引入')
      }
    },
    async ({ keyword }) => {
      const needle = keyword.toLowerCase()
      const files = [
        join(source.skillDir, 'SKILL.md'),
        ...source.components.map(name => join(source.skillDir, 'references', `${name}.md`))
      ].filter(file => existsSync(file))

      const hits: string[] = []
      let total = 0
      for (const file of files) {
        const lines = readFileSync(file, 'utf8').split(/\r?\n/)
        for (let i = 0; i < lines.length; i++) {
          if (!lines[i].toLowerCase().includes(needle)) continue
          total++
          if (hits.length < 30) {
            hits.push(`${basename(file)}:${i + 1}: ${lines[i].trim()}`)
          }
        }
      }

      if (total === 0) {
        return text(`未找到包含 "${keyword}" 的内容。可先用 list_components 确认组件是否支持该能力。`)
      }
      const truncated = total > hits.length ? `\n\n（共 ${total} 处命中，仅显示前 ${hits.length} 处）` : ''
      return text(`关键字 "${keyword}" 的命中结果：\n\n${hits.join('\n')}${truncated}`)
    }
  )

  server.registerTool(
    'get_version',
    {
      title: '查询版本一致性',
      description: '返回实际安装的 zheng-ui 版本、本服务适配的版本，以及两者是否一致。'
    },
    async () =>
      text(
        JSON.stringify(
          {
            installed: source.version,
            declaredInSkill: source.declaredVersion,
            adaptedByServer: ADAPTED_VERSION,
            matched: source.version === ADAPTED_VERSION,
            dataSource: source.root
          },
          null,
          2
        )
      )
  )

  return server
}

async function main(): Promise<void> {
  const source = locate()

  if (source.version !== ADAPTED_VERSION) {
    console.error(
      `[${SERVER_NAME}] 警告：已安装 zheng-ui ${source.version}，本服务适配 ${ADAPTED_VERSION}，` +
        `文档内容可能与实际 API 不一致，请以 get_version 的结果为准。`
    )
  }

  const server = createServer(source)
  await server.connect(new StdioServerTransport())
  console.error(
    `[${SERVER_NAME}] 已启动，数据源 zheng-ui ${source.version}（${source.components.length} 个组件文档）`
  )
}

main().catch((error: unknown) => {
  // stdout 只能输出 JSON-RPC，所有日志走 stderr
  console.error(`[${SERVER_NAME}] 启动失败：${error instanceof Error ? error.message : String(error)}`)
  process.exit(1)
})
