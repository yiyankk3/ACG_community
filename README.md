# ACG Community

面向 ACG 爱好者的垂直社区网站前端，基于 Vue 3 + TypeScript 构建，覆盖作品浏览、现实取景地打卡、图文帖子发布、评论点赞、收藏与关注等完整社区互动。

- 在线演示：https://acg-community-pp5x.vercel.app（境外服务器，访问需代理）
- 演示账号：`sakura` / `123456`（另有 `akari`、`haruka`、`mio`，密码相同）
- 后端仓库：[ACG_Server](https://github.com/yiyankk3/ACG_Server)

## 功能

- **作品浏览**：动漫作品列表与详情、关注 / 取关
- **取景地打卡**：取景地列表与详情、收藏 / 取消收藏
- **用户内容**：图文帖子发布、帖子列表与详情、帖子删除
- **社区互动**：帖子与评论点赞、评论发布
- **账户体系**：注册、登录、个人主页、我的帖子与我的收藏
- **登录态管理**：JWT 持久化，接口 401 自动清除登录态并跳转登录页

## 技术栈

- Vue 3（组合式 API）+ TypeScript
- Vite · Pinia · Element Plus · Vue Router
- Axios（统一请求封装与认证处理）

## 项目结构

```
src/
├── components/   通用组件（导航栏、卡片等）
├── stores/       Pinia 状态（anime / post / interaction）
├── views/        页面（Home、AnimeDetail、SpotDetail、PostDetail、Profile、Login、Register、NotFound）
├── router/       路由配置
├── utils/        Axios 请求封装（request.ts）
├── styles/       全局样式与主题
└── types/        TypeScript 类型定义
```

## 本地开发

要求 Node.js ≥ 22。

```bash
npm install
npm run dev
```

开发服务器默认运行在 http://localhost:5173，需要先启动后端服务（默认 3000 端口）。

开发时 Vite 将 `/api` 前缀的请求代理到 `http://localhost:3000` 并去除 `/api` 前缀，浏览器与前端同源通信，不产生跨域。如需指向其他后端地址，可通过环境变量 `VITE_API_BASE_URL` 覆盖（缺省为 `/api`）。

## 构建与部署

```bash
npm run build      # 类型检查 + 生产构建
npm run preview    # 本地预览构建产物
```

线上部署于 Vercel。`vercel.json` 中 `/api/(.*)` 的 rewrite 规则将接口请求反向代理到 Railway 后端并重写路径前缀，其余路径回退至 SPA 的 `index.html`。
