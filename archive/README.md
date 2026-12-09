# Archive 说明

本目录存放 2026-09 架构迁移时归档的旧代码，网站已全面转向 Next.js 静态导出（`app/` + `components/`）。

## express-legacy/
旧 Express 服务器架构（栖屿 Ember 时期）：
- `server.js` - Express 入口
- `src/` - config / middleware / routes
- `ecosystem.config.js` - PM2 配置
- `.eslintrc.js` - 旧 ESLint 配置（仅 Node 规则）

移除原因：与 `package.json` 的 `"type": "module"` 冲突（全 CommonJS），且 Next 静态导出后无需自建服务器。

## legacy-public/
旧静态页面（栖屿 Ember 轰趴馆品牌）：
- `index.html` / `explore.html` / `index_modular.html` / `about.html` - 旧页面
- `components/` `css/` `js/` - 旧页面组件与样式脚本
- `sw.js` - 旧 Service Worker（qiyu-ember-v2.2.0）
- `_redirects` - 旧 SPA 回退规则（与多页静态导出不兼容，会软 404）

移除原因：与 Next.js 静态导出产物同名冲突（`index.html`、`explore.html`），会把首页静默覆盖回旧品牌。

> 如需回滚：将文件移回根目录 / public 目录，恢复 package.json 的 Express 依赖并删除 `"type": "module"` 即可。
