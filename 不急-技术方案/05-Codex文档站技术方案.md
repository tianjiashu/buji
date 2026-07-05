# 《不急》Codex 文档站技术方案

> 版本：v0.1  
> 日期：2026-07-04  
> 读者：后续负责 Codex 中文文档站落地的 Agent  
> 状态：已审查修订

---

## 1. 文档目标

本文定义 Codex 中文文档站的技术边界、内容迁移、Starlight 配置、视觉覆盖、互链和验收标准。

---

## 2. 站点定位

Codex 文档站是独立站点，不是主站的一个页面。

推荐域名：

```text
docs.yourdomain.com
```

主要用途：

- 展示 Codex 中文文档
- 提供结构化侧边栏
- 提供文档搜索
- 链回《不急》主站

---

## 3. 技术选型

| 项目 | 选择 |
|------|------|
| 框架 | Astro |
| 文档主题 | Starlight |
| 搜索 | Starlight 内置 |
| 内容 | Markdown |
| 部署 | Vercel 或 Cloudflare Pages |

---

## 4. 项目结构

```text
buji-docs/
├── astro.config.mjs
├── package.json
├── src/
│   ├── content/docs/
│   │   └── codex/
│   │       ├── 入门/
│   │       ├── 使用Codex/
│   │       ├── 配置/
│   │       ├── 管理/
│   │       └── 自动化/
│   └── styles/
│       └── custom.css
└── public/
```

---

## 5. 内容迁移策略

真实源 Markdown 目录尚未确认。规划文档中出现的 `/Users/huafang/Documents/tianjiashu/codex-developers` 是旧环境路径，当前 Windows 工作区不能直接使用。

开发 Agent 不得凭旧路径复制或移动文件。开始文档站迁移前，必须先向用户确认真实源目录，或在当前工作区内找到明确的文档源。

第一阶段：

- 将现有 Markdown 复制到 Starlight 内容目录。
- 不使用 submodule。
- 保留官方来源链接。
- 统一 frontmatter。

第二阶段：

- 翻译完成度高后，再评估 submodule 或同步脚本。

---

## 6. 侧边栏

侧边栏应根据现有导航映射配置。

推荐章节：

- 入门
- 使用 Codex
- 配置
- 管理
- 自动化

侧边栏不要自动完全按文件名展开，避免排序混乱。优先显式配置或由导航映射生成。

---

## 7. 视觉覆盖

Starlight 默认视觉偏科技蓝，需要覆盖为《不急》的纸质感。

建议：

```css
:root {
  --sl-color-bg: #F5F0EB;
  --sl-color-bg-sidebar: #F0EBE3;
  --sl-color-text: #2C2C2C;
  --sl-color-accent: #B55A3C;
  --sl-font-system: "Source Serif 4", "Noto Serif SC", serif;
}
```

注意：文档站可以比主站更工具化，但仍要保持色彩和字体关联。

---

## 8. 主站互链

文档站需要：

- 顶部导航回主站
- 主站作品页链接到文档站
- Footer 标明属于《不急》相关项目

---

## 9. Agent 落地注意事项

- 不要在主站项目里硬塞 Starlight。
- 不要第一阶段建立 submodule。
- 不要破坏现有 Markdown 内容编码。
- 中文路径需要构建和部署验证。
- 主站第一阶段使用英文 slug；文档站允许中文路径，但必须单独验证。
- 视觉覆盖要克制，不要把文档站改到影响 Starlight 可用性。
- 保留搜索和侧边栏的文档工具属性。
- 必须遵守 `07-Agent落地与验收总标准.md` 中的编码和验收要求。

---

## 10. 验收标准

文档站完成时应满足：

- Astro + Starlight 项目可构建。
- 至少一个章节的 Markdown 可访问。
- 侧边栏显示入门、使用 Codex、配置、管理、自动化等章节。
- 搜索可用。
- 页面背景和强调色与《不急》主站一致。
- 顶部或 Footer 可返回主站。
- Markdown 中的中文正常显示，无乱码。
- 构建通过。
- 真实源目录已记录在文档或完成说明中。

---

## 11. 待确认问题

- 源 Markdown 的实际路径。
- 导航映射文件的实际位置。
- 文档站域名。
- 是否需要保留中英文对照。
