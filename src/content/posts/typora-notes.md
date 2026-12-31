---
title: Typora官方版本直接修改文件破解
date: '2024-11-13'
author: DreamCat
tags:
  - 破解
  - Markdown
subtitle: 都不用改dll,应该是官方为了抢占市场故意留的后门
---

~~前面忘了,后面忘了,总之仅供学习交流使用~~

转载小红书用户阿祥的朋友圈<a href="http://xhslink.com/a/KEEbNig17WDZ" target="_blank">最新版typora手动破解非常简单</a>的帖子,因为他没放图所以我补个详细点的

去<a href="https://typoraio.cn/" target="_blank">Typora官网</a>下载最新安装包(2024-11-13是v1.9.5)并安装


打开安装路径
```
C:\Program Files\Typora\resources\page-dist\static\js
```
找到一个以`LicenseIndex`开头的js文件,打开它,我这里是
```
LicenseIndex.180dd4c7.4da8909c.chunk.js
```

Ctrl+F搜索
```
e.hasActivated="true"==e.hasActivated
```

将后面的`e.hasActivated`改为`"true"`,即
```
e.hasActivated="true"=="true"
```

![](/img/Markdown/e.hasActivated.png)

改完保存,再重启Typora就激活了.

![](/img/Markdown/Typora激活.png)


~~反正我是绝对不相信Typora开发者会犯这种低级错误的,应该是官方留的后门~~