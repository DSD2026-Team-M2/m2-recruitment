# M2 Team Recruitment

一个基于 Vite + React + TypeScript + Tailwind CSS + i18next 的单页招募网站，用于展示 M2 Clinical Web Dashboard 团队的职责、系统位置、协作方式和加入方式。

## 项目简介

这个项目面向 DSD 课程中的 M2 Team Proposal / Recruitment 场景。页面重点不是做营销式首页，而是用清晰、克制、可维护的方式，把团队信息完整组织出来，并支持中文、英文、葡语三语静态国际化。

## 本地启动

```bash
npm install
npm run dev
```

开发服务器启动后，按终端里显示的本地地址访问即可。

## 构建方法

```bash
npm run build
```

构建产物会输出到 `dist/`。

## GitHub Pages 发布

这个项目已经按 GitHub Pages 的项目仓库形式配置：

- 生产环境 `base` 为 `/m2-recruitment/`
- 推送到 `main` 分支后，会通过 `.github/workflows/deploy.yml` 自动构建并部署

为了确保页面正确显示，请检查以下几点：

1. 仓库中已经存在 `main` 分支，并成功触发 GitHub Actions。
2. 在 GitHub 仓库页面进入 `Settings > Pages`。
3. 将 `Source` 设置为 `GitHub Actions`。
4. 等待工作流执行完成后，访问 GitHub Pages 提供的网址。
5. 如果页面样式或脚本没有加载，优先检查仓库名是否仍为 `m2-recruitment`，因为构建路径依赖这个仓库名。

如果以后仓库名发生变化，需要同步修改 `vite.config.ts` 里的 `base`。

## 三语文案维护方式

文案统一放在 `src/i18n/locales/` 目录下：

- `zh-CN.json`
- `en.json`
- `pt.json`

组件里只通过 `t("...")` 读取文本，不直接硬编码页面文案。

## 新增文案时如何同步三份 JSON

1. 先在 `zh-CN.json` 中添加新键。
2. 在 `en.json` 和 `pt.json` 中补上完全相同的键路径。
3. 保持三个文件的结构一致，避免某个语言缺键。
4. 新组件优先先接 i18n，再写布局，避免后补时遗漏。

## 为什么这个项目故意避免浮夸首页和重动画

这个页面的目标是正式、可信、适合课程协作，不是做作品集封面或 SaaS 营销页。信息架构清晰比视觉冲击更重要，所以这里只保留了轻量的滚动淡入、hover 反馈和 sticky header 状态变化，尽量不让动画干扰阅读。

## 后续如何部署到 VPS

这个项目构建后是纯静态站点，常见方式是：

1. 在本地运行 `npm run build`。
2. 把 `dist/` 上传到 VPS。
3. 用 Nginx 或 Caddy 指向 `dist/` 目录作为静态文件站点。
4. 配置域名和 HTTPS。

如果后续接入 API，也可以继续保留这个前端作为静态部署，再把接口反向代理到后端服务。
