# 不急主站

Astro 静态主站，第一阶段只实现基础阅读体验。

## 已完成范围

- 首页 `/`
- 随笔列表 `/writing`
- 随笔详情 `/writing/[slug]`
- 关于页 `/about`
- RSS `/rss.xml`
- Sitemap
- 基础 SEO 与 404
- `blog` 与 `works` Content Collections

## 本阶段不做

- 正式作品页
- 搜索
- Giscus 真接入
- 联系表单真接入
- Newsletter 真接入
- 数据库、用户系统、后台管理

## 开发

```bash
npm install
npm run dev
```

## 验证

```bash
npm run astro check
npm run build
```

`SITE_URL` 未配置时使用 `https://buji.example.com` 作为本地占位。第三方服务环境变量为空时不会加载脚本或发起请求。
