# li5bo5.github.io

Li5Bo5 的个人主页与开源作品展示站（纯静态 HTML / CSS / JS，零外部 CDN 字体或第三方脚本依赖，确保国内秒开，并支持零改动迁移至腾讯云 EdgeOne Pages 或 Cloudflare Pages）。

## 文件结构

- `index.html` — 页面结构
- `css/style.css` — 浅色/深色主题样式与响应式布局
- `js/data.js` — **唯一数据配置文件**（修改简介、项目列表、联系方式都在这里）
- `js/main.js` — 主题切换、仓库筛选、Windows Terminal 交互终端与按需 GitHub 同步
- `assets/avatar.jpg` — 本地化的 GitHub 头像
- `assets/favicon.svg` — 矢量站点图标

## 后续迁移说明

本仓库无构建步骤、无外部框架依赖：
- **GitHub Pages**：直接绑定 `main` 分支根目录即可上线（`https://li5bo5.github.io`）。
- **迁移到 EdgeOne Pages / Cloudflare Pages**：直接关联本仓库，构建命令留空、输出目录填 `.` 即可零改动部署。
