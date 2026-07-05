# 《不急》Agent 落地与验收总标准

> 版本：v0.1  
> 日期：2026-07-04  
> 读者：后续执行开发、检查、修复任务的 Agent  
> 状态：审查后新增

---

## 1. 文档目标

本文定义所有后续开发 Agent 必须遵守的通用执行标准、编码标准、验收命令和禁止事项。任何具体模块方案与本文冲突时，以本文的范围控制和验收要求为准，再回到具体方案细化实现。

---

## 2. 工作区落地边界

当前工作区是：

```text
C:\Users\Administrator\Desktop\buji
```

第一阶段主站开发不得直接污染根目录。应在当前工作区下新建：

```text
C:\Users\Administrator\Desktop\buji\buji-main
```

未来 Codex 文档站开发时，应在当前工作区下新建：

```text
C:\Users\Administrator\Desktop\buji\buji-docs
```

根目录保留为规划、方案、参考资料工作区。

---

## 3. 第一阶段范围硬约束

第一阶段只落地主站基础阅读体验：

- `/`
- `/writing`
- `/writing/[slug]`
- `/about`
- `/rss.xml`
- 基础 SEO
- 内容模型
- 全局视觉样式

第一阶段不做：

- `/works`
- `/works/[slug]`
- Codex 文档站
- Giscus 真接入
- 联系表单真接入
- Newsletter 真接入
- 搜索
- 用户系统
- 数据库
- 后台管理

说明：`works` 内容模型可以先定义，但作品页面放到第二阶段。

---

## 4. 项目初始化标准

主站初始化默认选择：

| 项目 | 标准 |
|------|------|
| 运行时 | Node.js LTS |
| 包管理器 | npm |
| 框架 | Astro 最新稳定版 |
| 语言 | TypeScript |
| TypeScript | strict |
| 内容 | Astro Content Collections |
| MDX | 第一阶段不启用，除非文章确实需要组件 |
| 样式 | Tailwind CSS + 自定义 CSS 变量 |
| RSS | `@astrojs/rss` |
| Sitemap | 第一阶段安装并启用 `@astrojs/sitemap` |

如果本地环境已有不同约束，开发 Agent 必须先说明原因，再调整。

---

## 5. 编码标准

- 所有 `.md`、`.mdx`、`.astro`、`.ts`、`.css` 文件必须使用 UTF-8。
- 在 Windows PowerShell 中读取中文文档时，必须显式使用 UTF-8。
- 不得从 Gemini 参考项目复制乱码中文正文。
- 可以借鉴 Gemini 参考项目的视觉规则，但不能直接迁移其 React SPA 结构。
- 中文展示内容应来自新写 Markdown 或规划文档，不来自乱码源码。

---

## 6. 第三方服务未配置行为

当以下环境变量为空时，页面必须正常构建和显示：

- `GISCUS_REPO`
- `GISCUS_REPO_ID`
- `GISCUS_CATEGORY`
- `GISCUS_CATEGORY_ID`
- `FORMSPREE_ENDPOINT`
- `BUTTONDOWN_USERNAME`

未配置时：

- 不加载第三方脚本。
- 不提交第三方请求。
- 显示安静的预留文案或普通联系链接。
- 构建必须通过。

---

## 7. 必须执行的验收命令

每个开发阶段完成后，至少执行：

```text
npm run build
npm run astro check
```

如果项目定义了以下命令，也必须执行：

```text
npm run lint
npm run format:check
```

如果尚未定义 lint 或 format 命令，不要求临时引入，但应在最终说明中写明“未配置”。

---

## 8. 页面验收标准

第一阶段完成时必须人工或自动检查：

- `/` 可访问。
- `/writing` 可访问。
- 至少 3 篇 `/writing/[slug]` 可访问。
- `/about` 可访问。
- `/rss.xml` 可访问。
- 不存在 `/works` 正式页面，除非用户明确提前做第二阶段。
- 375px 宽度下无横向滚动。
- 桌面端主内容宽度不超过 `680px`。
- 中文无乱码。
- 草稿不出现在列表、RSS、sitemap。

---

## 9. 可访问性验收标准

至少满足：

- 页面有语义化 `header`、`main`、`footer`。
- 每页只有一个主 `h1`。
- 键盘可以访问所有链接和按钮。
- 焦点状态可见。
- 颜色对比不低于 WCAG AA 的基本可读要求。
- 动效尊重 `prefers-reduced-motion`。
- 图片必须有 `alt`，装饰图可用空 `alt`。
- 表单控件必须有 label，第一阶段如无真实表单则不适用。

---

## 10. SEO 验收标准

第一阶段至少包含：

- 每页有唯一 `<title>`。
- 每页有 `description`。
- 站点有 canonical 基础配置。
- `/rss.xml` 可访问。
- `/sitemap-index.xml` 或 sitemap 输出可访问。
- 有基础 404 页面。
- 域名未定时，`SITE_URL` 使用集中配置，不在多处硬编码。

---

## 11. 性能验收标准

- 不引入 React/Vue 作为整站运行时。
- 第一阶段不引入大型动画库。
- 字体加载失败时 fallback 可读。
- 图片如存在，应设置合理尺寸和懒加载。
- 首屏不依赖第三方脚本。
- Lighthouse 性能目标建议不低于 90，若未跑 Lighthouse，应说明未执行。

---

## 12. 安全与隐私验收标准

- 不提交 `.env`。
- 不硬编码 API key、token、secret。
- 外链使用 `target="_blank"` 时必须加 `rel="noopener noreferrer"`。
- 第三方脚本未配置时不加载。
- 表单上线前必须有反垃圾策略。
- Giscus 上线前应说明评论依赖 GitHub 账号。

---

## 13. 完成说明模板

后续开发 Agent 完成任务时，应按以下格式汇报：

```text
已完成：
- ...

验证：
- npm run build：通过
- npm run astro check：通过
- 移动端 375px：已检查 / 未检查，原因

未做：
- ...

待确认：
- ...
```

