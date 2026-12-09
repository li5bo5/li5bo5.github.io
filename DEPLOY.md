# 零成本个人主页部署方案（GitHub + DigitalPlat + EdgeOne Pages）

本文档记录本站（`https://www.li5bo5.dpdns.org`）实际跑通并验证生效的 **0 元、免备案、国内可用、自动 HTTPS、Git 自动部署** 方案及避坑要点，便于后续维护或复刻到其他静态项目。

---

## 1. 整体架构

```text
本地编辑 (js/data.js)
   │  git push origin main
   ▼
GitHub 仓库 (li5bo5/li5bo5.github.io)
   │  Webhook 自动触发（约 14 秒完成）
   ▼
腾讯云国际站 EdgeOne Pages (Free / Global MLC excluded)
   │  自动签发与续期 TrustAsia DV TLS 免费证书 + Force HTTPS
   ▼
DigitalPlat DNS (li5bo5.dpdns.org)
   │  CNAME: www -> www.li5bo5.dpdns.org.pages.dnsoe7.com.
   ▼
访问地址：https://www.li5bo5.dpdns.org
```

---

## 2. 选型决策与核心配置

### 2.1 前端站点（零外链优化）
- **技术栈**：纯原生 HTML / CSS / Vanilla JS，无打包框架。
- **国内提速原则**：零 Google Fonts、零第三方 CDN 脚本、头像本地化（`assets/avatar.jpg`），整站未压缩约 93 KB。
- **内容维护**：所有个人简介、作品列表、语言统计、终端命令数据均集中在 `js/data.js`。

### 2.2 免费域名与 DNS（DigitalPlat One）
- **注册后缀**：选择免费名额可用的 **`.dpdns.org`**（如 `li5bo5.dpdns.org`；注意 `.qzz.io` 需付费名额）。
- **委派模式**：使用 **`DigitalPlat DNS`**（`dns1.digitalplat.org` / `dns2.digitalplat.org`），直接在 DigitalPlat 面板管理 `TXT` 与 `CNAME`。
- **关键 DNS 记录**：
  - `TXT` 记录：`edgeonereclaim` → EdgeOne 分配的域名所有权校验值（**验证通过后保留即可，不影响访问**）。
  - `CNAME` 记录：`www` → `www.li5bo5.dpdns.org.pages.dnsoe7.com.`（**末尾必须带英文句号 `.`**）。

### 2.3 静态托管与 HTTPS（腾讯云国际站 EdgeOne Pages）
- **入口**：`console.tencentcloud.com/edgeone`（使用免费额度，零付费项）。
- **仓库关联**：GitHub OAuth 授权连接 `li5bo5/li5bo5.github.io` 的 `main` 分支。
- **构建参数**：
  - Preset framework：`Other`
  - Root directory：`./`
  - Build command：留空
  - Build output directory：留空
- **加速区域（免备案关键）**：必须选择 **`Global (MLC excluded)`**（全球可用区，不含中国大陆）。
- **HTTPS 证书**：
  - 域名状态变为 `Effective` 后，进入 `HTTPS configuration` → `Edge HTTPS certificate` → 选择 **`Apply for a free certificate`** + **`Automatic verification`**（自动签发与续期）。
  - 开启 **`Force HTTPS`**（HTTP 自动跳转 HTTPS）。

---

## 3. 实战踩坑与避坑记录

1. **阿里云中国站云解析不适配 `.dpdns.org`**
   - 原因：阿里云未将 `.dpdns.org` 视为独立公共后缀（PSL），添加 `li5bo5.dpdns.org` 时会截断为 `dpdns.org` 并索要 `alidnscheck.dpdns.org` 的 TXT 记录，普通用户无法验证。
   - 解决：直接使用 DigitalPlat 自带 DNS，或改用完整支持 PSL 的 Cloudflare DNS。

2. **DigitalPlat DNS 不支持根域名 `@` 设置 `CNAME`**
   - 报错：`CNAME cannot be used at the domain root.`
   - 解决（二选一）：
     - **已采用（最省事）**：绑定子域名 `www.li5bo5.dpdns.org`（不受 `@` 根域限制）。
     - **备选（如需裸域 `li5bo5.dpdns.org`）**：将 DigitalPlat 委派改为 Cloudflare 免费 DNS（支持 CNAME Flattening 拉平），添加 `@` 的 CNAME 并**关闭橙色代理云朵（仅 DNS / 灰云）**。

3. **DigitalPlat 填写 CNAME 值必须以英文句号 `.` 结尾**
   - 现象：未加末尾 `.` 时，DigitalPlat 会将其当作相对主机名，自动拼接成 `xxx.pages.dnsoe7.com.li5bo5.dpdns.org.`，导致解析错误。
   - 解决：CNAME 目标值末尾务必加上 `.`（例如 `www.li5bo5.dpdns.org.pages.dnsoe7.com.`）。

4. **CNAME 刚生效时浏览器报 `ERR_CERT_COMMON_NAME_INVALID`**
   - 原因：CNAME 已指向 EdgeOne，但自定义域名尚未开启 `Edge HTTPS certificate`，节点返回了默认兜底证书 `*.cdn.myqcloud.com`。
   - 解决：在 EdgeOne 域名列表中点 `HTTPS configuration -> Configuration`，申请免费自动证书并等待 1～3 分钟下发完成。

---

## 4. 日常更新与长期维护

- **更新主页内容**：修改本地 `js/data.js` → `git add .` → `git commit` → `git push origin main`，EdgeOne Pages 约十几秒自动重新部署。
- **免费域名续期（重要）**：DigitalPlat `.dpdns.org` 免费域名有效期 1 年，需在**到期前 180 天内**登录 `dash.domain.digitalplat.org` 手动点击一次免费 **Renew**（建议设置半年期日历提醒）。
- **SSL 证书续期**：EdgeOne 自动管理，无需手动操作。
