// 校验 ai/skills/zheng-ui/SKILL.md 中声明的适配版本与 package.json 的 version 一致。
// 不一致时以非零退出码结束，阻断 npm publish。
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const { version } = require(path.join(root, 'package.json'))
const file = path.join(root, 'ai', 'skills', 'zheng-ui', 'SKILL.md')
const content = fs.readFileSync(file, 'utf8')

const declared = content.match(/zheng-ui \d+\.\d+\.\d+/g) || []
if (declared.length === 0) {
  console.error('SKILL.md 中未找到形如 "zheng-ui x.y.z" 的版本声明')
  process.exit(1)
}

const expected = `zheng-ui ${version}`
const mismatch = declared.filter(item => item !== expected)
if (mismatch.length > 0) {
  console.error(`SKILL.md 版本声明与 package.json（${expected}）不一致：${mismatch.join('、')}`)
  process.exit(1)
}

console.log(`SKILL.md 版本声明与 package.json 一致：${version}`)
