import fs from 'node:fs'

const postsPath = new URL('../src/mock/posts.json', import.meta.url)
const usersPath = new URL('../src/mock/users.json', import.meta.url)
const postsBakPath = new URL('../src/mock/posts.json.bak', import.meta.url)
const usersBakPath = new URL('../src/mock/users.json.bak', import.meta.url)

const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'))
const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'))

if (!posts.some((p) => p.author !== undefined)) {
  console.error('posts.json 里已没有 author 字段，脚本可能已经跑过，退出以免破坏数据')
  process.exit(1)
}

const names = new Set()
for (const post of posts) {
  names.add(post.author)
  for (const comment of post.comments ?? []) {
    names.add(comment.author)
  }
}

const nameToId = new Map()
for (const user of users) {
  nameToId.set(user.username, user.id)
  nameToId.set(user.nickname, user.id)
}

let nextId = Math.max(...users.map((u) => u.id)) + 1
const newUsers = []
for (const name of names) {
  if (nameToId.has(name)) continue
  nameToId.set(name, nextId)
  newUsers.push({
    id: nextId,
    username: `user${nextId}`,
    nickname: name,
    avatar: null,
    signature: '没有什么想说的...',
    created_at: '2026-06-01T00:00:00.000Z',
  })
  nextId++
}

let replaced = 0
for (const post of posts) {
  post.userId = nameToId.get(post.author)
  delete post.author
  replaced++
  for (const comment of post.comments ?? []) {
    comment.userId = nameToId.get(comment.author)
    delete comment.author
    replaced++
  }
}

fs.copyFileSync(postsPath, postsBakPath)
fs.copyFileSync(usersPath, usersBakPath)

const merged = [...users, ...newUsers].sort((a, b) => a.id - b.id)
fs.writeFileSync(postsPath, JSON.stringify(posts, null, 2))
fs.writeFileSync(usersPath, JSON.stringify(merged, null, 2))

console.log(`新注册用户：${newUsers.length} 个（原有 ${users.length} 个）`)
console.log(`替换 author 字段：${replaced} 处`)
console.log('名字 -> id 映射表：')
for (const [name, id] of nameToId) {
  console.log(`  ${name} -> ${id}`)
}
