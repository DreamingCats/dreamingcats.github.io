# Canary Blog

[访问博客](https://dreamingcats.github.io/) · [新版开发说明](modern/README.md) · [旧版文档](#历史版本)

DreamCat 的个人博客，记录游戏攻略、技术实践和日常折腾。

`refactor-2026` 分支由 **OpenAI Codex** 使用 [Astro](https://astro.build/) 重构，界面参考 [Fuwari](https://github.com/saicaca/fuwari)。新版已完成本地预览，线上站点仍使用原来的 Jekyll 方案。

## 本地运行

使用 Node.js 24。从仓库根目录进入 [modern](modern/) 安装依赖并启动开发服务器。

```sh
cd modern
npm ci
npm run dev
```

打开终端打印的地址。根目录的 `package.json` 属于旧版 Hux Blog。

要查看静态构建结果，在 `modern/` 下运行以下命令。

```sh
npm run build
npm run preview
```

构建产物位于 `modern/dist/`。预览默认地址为 [http://127.0.0.1:4321/](http://127.0.0.1:4321/)，构建和预览都不会发布到 GitHub Pages。

## 写文章

两代站点共用 [原始文章](_posts/) 和 [图片](img/)。在 `_posts/` 下新建文件，例如 `2026-12-31-年度回顾.md`，按下面的格式填写。

```markdown
---
layout: post
title: 年度回顾
date: 2026-12-31
author: DreamCat
tags:
  - 随笔
---

这里是正文。
```

新文章的默认网址取自文件名，示例对应 `/2026/12/31/年度回顾/`。只修改展示标题时，改文章头部的 `title` 即可。图片放在根目录的 `img/` 下，用 `/img/文件名` 引用。构建时会复制图片和 [独立工具](deploy/)，请直接修改原文件。

## 旧链接与评论

迁移时保留了 38 篇文章的[线上路径清单](modern/urls.json)。部分文章的网址日期与文件名不同，[文章加载逻辑](modern/src/posts.js) 优先使用清单中的旧路径。若出现路径重复或遗漏，构建会停止。

[Disqus 评论组件](modern/src/Comments.astro) 沿用 `canaryshare`，以原始路径作为评论标识，并使用正式域名生成完整网址。本地预览需手动点击“加载 Disqus 评论”。加载后连接的是真实评论区，请勿提交测试留言。

预览服务在 4321 端口运行时，可在另一个终端进入 `modern/`，执行 `node check.mjs`。脚本使用本机 Microsoft Edge 检查旧网址、规范链接、评论标识、搜索和主题切换，并生成桌面与手机截图。它会拦截外部请求，不验证 Disqus 服务器上的评论内容。

## 历史版本

旧站基于 [Hux Blog](https://github.com/Huxpro/huxpro.github.io)，使用 Jekyll 生成页面，使用 Grunt 和 Less 维护主题。旧模板、配置和构建文件仍保留在仓库根目录。重构前的快照为 [dac1390](https://github.com/dreamingcats/dreamingcats.github.io/tree/dac13901d6e9c9b0c25b16cfdc2b4159602ae021)。

- [原仓库 README](_doc/jekyll-legacy/README.md) 保留博客来源和转载声明。
- [原版 Hux Blog 中文说明](_doc/jekyll-legacy/README.zh.md) 保留模板配置、功能演变及旧版使用方法。

如需单独查看旧站，可在仓库根目录运行 `git worktree add --detach ../canary-jekyll dac1390`。这会在相邻目录检出历史快照，当前分支保持不变。

## 内容与署名

仓库的代码许可见 [LICENSE](LICENSE)。以下沿用原博客的内容声明。

本博客内容采用[CC BY 4.0 许可协议](https://creativecommons.org/licenses/by/4.0/)进行许可。对于标名作者为[DreamCat](https://github.com/DreamingCats)的博文，您可以自由分享、修改和用于商业用途，但必须署名。

补充条款：默认授权转载，<font color='red'>**但禁止对本博客内容设置付费查看或下载。**</font>本作品可以自由传播与商业使用，但不得将其用于付费访问的内容平台或其他收费形式。
