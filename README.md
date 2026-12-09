# li5bo5.github.io

Li5Bo5 的个人主页与开源作品展示站（纯静态 HTML / CSS / JS，零外部 CDN 字体或第三方脚本依赖，确保国内秒开）。

- **在线访问（EdgeOne Pages 免备案）**：https://www.li5bo5.dpdns.org
- **部署架构与配置记录**：见 [DEPLOY.md](./DEPLOY.md)

## 文件结构

- `index.html` — 页面结构与防闪烁主题初始化
- `css/style.css` — 浅色/深色主题样式与响应式布局
- `js/data.js` — **唯一数据配置文件**（修改简介、项目列表、联系方式都在这里）
- `js/main.js` — 主题切换、仓库筛选、Windows Terminal 交互终端与按需 GitHub 同步
- `assets/avatar.jpg` — 本地化的 GitHub 头像
- `assets/favicon.svg` — 矢量站点图标
- `DEPLOY.md` — GitHub + DigitalPlat + EdgeOne Pages 零成本部署与避坑记录

## 日常更新

修改 `js/data.js` 后推送到 `main` 分支，EdgeOne Pages 会自动拉取并重新部署（无需构建步骤，构建命令与输出目录均留空）。
