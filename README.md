# HelixIQ 文档站

HelixIQ《用户使用手册》。写法对齐 SparkOps Agent 文档站：前言 + 分章手册、侧栏导航、本页目录、按任务路径阅读。

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321/
npm run test:guide
npm run build      # 产物在 dist/（带 /HelixIQDoc 前缀）
npm run preview    # http://localhost:4321/HelixIQDoc/
```

本地 `dev` 走根路径；`base` 只在构建时生效。站点内链接和静态资源都通过 `import.meta.env.BASE_URL` 拼装。

若本机 `4321` 已被其他站点占用，预览时改绑 IPv4 与空闲端口，例如：

```bash
npx astro preview --host 127.0.0.1 --port 4323
```

然后打开 `http://127.0.0.1:4323/HelixIQDoc/`。

## 内容

```
content/guide/NN-*.md     每章一个文件，含 frontmatter
scripts/guide-chapters.mjs 章节元数据
src/pages/index.astro      手册首页
src/pages/guide/[slug].astro 章节页
```

章节正文以当前 HelixIQ 工作树中的界面文案、路由和权限为准。演示页与规划模板会在对应章节标明口径。

当前构建结果为前言加 16 章，共 18 个静态页面。

## 目录结构

```
astro.config.mjs
content/guide/
src/lib/guide.ts
src/lib/render-markdown.ts
src/lib/markdown-toc.ts
src/components/
src/pages/
src/layouts/BaseLayout.astro
```

本地预览会渲染章节中的 mermaid 图。
