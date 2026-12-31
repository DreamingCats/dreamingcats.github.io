# Canary Blog

[访问博客](https://dreamingcats.github.io/) · [文章目录](src/content/posts/) · [发布工作流](.github/workflows/pages.yml)

DreamCat 的个人博客，记录游戏攻略、技术实践和日常折腾。由 **OpenAI Codex** 使用 [Astro](https://astro.build/) 重构，界面参考 [Fuwari](https://github.com/saicaca/fuwari)。

## 在本地运行

使用 Node.js 24，在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

修改文章时可直接预览。要检查最终静态站点，先运行 `npm run build`，再运行 `npm run preview`。按终端显示的地址访问，默认端口为 4321。

## 写文章

在 [src/content/posts/](src/content/posts/) 下新建 Markdown 文件。文件名使用小写英文、数字与连字符。例如 `year-in-review.md` 的网址为 `/posts/year-in-review/`，修改标题或日期不会改变网址。

```markdown
---
title: 年度回顾
date: '2026-12-31'
author: DreamCat
tags: [随笔]
---

这里是正文。

[查看另一篇文章](/posts/adb/)

![示例截图](/img/SteamPicture/Step1.png)
```

标题和日期必填。作者默认是 DreamCat，可另外填写副标题 `subtitle` 和标签 `tags`。日期也决定排序。图片放在 [public/img/](public/img/)，引用时省略 `public`，并注意文件名大小写。独立网页放在 [public/deploy/](public/deploy/)。

## 旧网址与评论

[legacy.json](src/legacy.json) 把 38 篇历史文章的文件名对应到原网址。旧网址会生成静态跳转页，浏览器启用 JavaScript 时保留查询参数和锚点。另有一条更早的 XGP 教程链接也会跳到新版。

历史文章继续使用原路径作为 Disqus 标识和订阅条目标识。新文章直接使用新路径。发布后请保持文件名稳定。若需要改名，请一并维护旧路径和评论标识。预览中的“加载 Disqus 评论”连接真实评论区。

## 验证与发布

- `npm run build` 生成 `dist/`，随后检查文章内的站点根路径链接、历史跳转页和评论标识。
- 启动静态预览后，另开终端运行 `npm run check`。脚本使用 Microsoft Edge 检查搜索、主题、旧文章跳转和图片解码。其他端口可用 `npm run check -- 4322`。
- 向 `main` 提交合并请求会触发构建检查。合并或推送到 `main` 后，GitHub Actions 将根目录的 `dist/` 发布到 GitHub Pages。手动部署时须选择 `main`。

## 历史版本

- [原 Jekyll 站点](https://github.com/DreamingCats/dreamingcats.github.io/tree/dac13901d6e9c9b0c25b16cfdc2b4159602ae021) 基于 [Hux Blog](https://github.com/Huxpro/huxpro.github.io)，使用 Grunt 和 Less 维护主题。保留了[原仓库说明](_doc/jekyll-legacy/README.md)和[原模板中文说明](_doc/jekyll-legacy/README.zh.md)。
- [首版 Astro 重构](https://github.com/DreamingCats/dreamingcats.github.io/tree/12c217e37025f2ed09ef53764b50909faabac294) 曾在 `modern/` 下构建并读取 Jekyll 文章。本版改用根目录项目和 Astro 内容集合。

## 内容与署名

仓库的代码许可见 [LICENSE](LICENSE)。以下沿用原博客的内容声明。

本博客内容采用[CC BY 4.0 许可协议](https://creativecommons.org/licenses/by/4.0/)进行许可。对于标名作者为[DreamCat](https://github.com/DreamingCats)的博文，您可以自由分享、修改和用于商业用途，但必须署名。

补充条款：默认授权转载，<font color='red'>**但禁止对本博客内容设置付费查看或下载。**</font>本作品可以自由传播与商业使用，但不得将其用于付费访问的内容平台或其他收费形式。
