# 代码审查报告 · 绛洢Jin_ 官网（魅魔的网站）

> 审查日期：2026-09-22　|　修复完成：2026-10-30
> 审查范围：`server.js`、`src/**`（Express 旧架构）、`app/**`、`components/**`（Next.js 新架构）、`next.config.mjs`、`ecosystem.config.js`、`package.json`、`tsconfig.json`、`.eslintrc.js`、`public/` 抽查、`dist/` 构建产物抽查

---

## 总体判断（已修复）

项目此前处于**品牌迁移（栖屿 Ember 轰趴馆 → 绛洢Jin_ 虚拟主播官网）+ 架构迁移（Express SSR → Next.js 16 静态导出）双重过渡期**，且迁移做了一半：旧服务无法启动、新站构建不出正确结果、`dist/` 里躺的是改版前的旧品牌产物。

**当前状态：已全面转 Next.js 16 静态导出，`pnpm build` 与 `pnpm lint` 均零错误通过。**

---

## 修复清单

### P0 · 阻塞性问题（全部已修复）

| 问题 | 修复方案 |
|------|---------|
| `"type": "module"` 与全 CommonJS 旧服务冲突 | 删除 `"type": "module"`；旧 Express 套件整体归档至 `archive/express-legacy/` |
| `globals.css` 引用未安装的 Tailwind | 删除 `@tailwind base/components/utilities` 三行（项目实际用手写 CSS 变量体系） |
| `public/` 旧页面与 Next 导出产物同名冲突（首页静默回滚） | 旧页面整体归档至 `archive/legacy-public/`，`public/` 仅保留 `images/`、`fonts/`、`danganlib/`、`robots.txt`、`sitemap.xml` |

### P1 · 功能/可见 Bug（全部已修复）

| 问题 | 修复方案 |
|------|---------|
| `dist/` 是改版前陈旧构建产物 | 重新构建，产物 title 已为绛洢版本，全 dist 扫描无旧品牌残留 |
| 导航 `/about.html` 指向旧品牌页 | 新建 `app/about/page.tsx` 绛洢版关于页，导航与 Footer 均改指 `/about` |
| 站内导航用 `<a>` 而非 `next/link` | Header / Footer / FloatingButton 站内链接全部改为 `next/link`（外链保留 `<a target="_blank">`） |
| `fa-bilibili` 图标 FA Free 不存在 | 新建 `components/BilibiliIcon.tsx` 内联 SVG，替换 Hero / Footer 全部引用 |
| 旧 Express 死代码 bug | 随套件归档；`http2Push` 路径错误、`ENABLE_HSTS` 未接线、WebP 缺 `Vary: Accept` 一并消除 |

### P2 · 工程质量（全部已处理）

| 问题 | 修复方案 |
|------|---------|
| `next lint` 在 Next 16 已移除 + 无 React/TS 规则 | 升级 ESLint 9，新增 `eslint.config.mjs`（flat config，直接引入 `eslint-config-next@16` 的 `core-web-vitals` + `typescript`），脚本改为 `eslint .` |
| `package-lock.json` 与 `pnpm-lock.yaml` 双锁文件 | 删除 `package-lock.json`，统一 pnpm |
| 无状态纯展示组件标 `"use client"` | `Hero` / `Honor` / `Footer` / explore 页移除；仅 `Header` / `FloatingButton` 保留 |
| `.kilo/worktrees/` 未 gitignore | `.gitignore` 增加 `.kilo/`（同时加入 ESLint ignore） |
| 无障碍：菜单按钮、modal | `.menu-toggle` 改为 `<button>` + `aria-label` / `aria-expanded` / `aria-controls`；modal 补 `role="dialog"` / `aria-modal` / 关闭按钮 `aria-label` |
| 旧 Service Worker 缓存劫持 | 旧 `sw.js` 已归档，新站不再注册 SW |
| Google Fonts 海外 CDN 加载慢 | 改用 `next/font` 自托管 Playfair Display（latin）；中文改走系统字体栈（Noto Serif SC / PingFang SC / 微软雅黑）。**字体体积从 10.22 MB / 210 文件降至 180 KB / 8 文件，dist 总量 19.28 MB → 8.61 MB** |

### P3 · 细节（全部已处理）

- URL 常量抽到 `lib/constants.ts`（B站 / 抖音 / 档案馆 / 粉丝群），消除三处重复定义
- `FloatingButton` 拼写 `power by` → `powered by`
- `Hero.tsx` CSS 变量类型断言改为标准 `as React.CSSProperties`
- `Header.tsx` 的 `.bar` 从 `div` 改 `span` 后补 `display: block`
- 删除空目录 `website_nodejs_meimo/`
- `tsconfig.json` 清理 `.next/types` 残留 include
- `next.config.mjs` 补 `reactStrictMode: true`
- `.env` / `.env.example` 清理旧 Express 配置项

### 额外新增

- `app/not-found.tsx` —— 自定义 404 页（站内有风格的"这簇星火还没被点燃"）
- `app/explore/page.tsx` 与 `app/about/page.tsx` 各自补 `metadata`（SEO）
- `public/robots.txt`、`public/sitemap.xml`
- `app/layout.tsx` 补 favicon / apple-touch-icon
- `archive/README.md` —— 归档说明与回滚指引

---

## 构建与校验结果

```
pnpm exec next build   → exit 0（6 workers，5 页静态生成，TypeScript 通过）
pnpm exec eslint .     → exit 0（0 error / 0 warning）
```

产物结构（`dist/`）：

```
index.html          首页          title: 绛洢Jin_ | 于尘世灰烬中，欢愉是唯一不灭的星火
explore.html        走进绛洢       title: 走进绛洢 | 绛洢Jin_ 官方网站
about.html          关于绛洢       title: 关于绛洢 | 绛洢Jin_ 官方网站
404.html / _not-found.html        title: 页面未找到 | 绛洢Jin_ 官方网站
danganlib/danganlib.html          角色设定档案（自包含页面，保留）
robots.txt / sitemap.xml
_next/static/        8 个自托管 woff2（180 KB）
```

---

## 遗留说明

1. **`public/danganlib/danganlib.html` 中的"栖屿 Ember"字样已保留**——该页是绛洢的**角色设定档案**，「栖屿」是她故事里的身份设定（轰趴馆馆主），属于世界观内容而非旧站点品牌。已顺手将其 Google Fonts 改为非阻塞加载并补 preconnect。
2. **`DOUYIN_URL` 仍是 `#` 占位符**——抖音主页链接需要话梅糖提供真实地址后填入 `lib/constants.ts`。
3. **旧 SW 注销建议**——若线上仍有老访客浏览器缓存着旧 `sw.js`，首次访问新站后建议手动清一次缓存（或等 SW 自然过期）。
4. **`package.json` 的 `start` 脚本** 仍为 `next start`，但 `output: 'export'` 模式下 `next start` 不适用，线上应直接部署 `dist/` 静态产物。

---

## 保留的良好实践

- 组件拆分合理，explore 数据驱动渲染写法干净
- CSS 变量主题系统统一，`clamp()` 响应式字号、`prefers-reduced-motion` 降级均已实现
- 所有外链正确带 `rel="noopener noreferrer"`
- `danganlib.html` 完全自包含，无本地资源依赖，字体非阻塞加载
