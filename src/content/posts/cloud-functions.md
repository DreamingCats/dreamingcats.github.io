---
title: 一些云函数部署
date: '2021-12-01'
author: DreamCat
tags:
  - 白嫖
  - 云函数
subtitle: 为什么搞这些？因为即使懒也要白嫖！
---

使用云函数的免费额度，以及无服务器的优点

使用鹅云函数，福报云感觉更难弄一点

云函数的地点选择理论上随意，但是建议选和你最近的，哪个区的账号就用哪个地点

访问的ip过多也可能造成签到失败，只能手动或者挂在自己的服务器上了。

# Onemanager

看我之前的帖子吧

OneManager搭建使用（原文已下线）

# 自动签到

不要使用Github Action来签到了，库都被封不少了

## 京东自动签到

## 常见软件自动签到

## Epic自动白嫖

<a href="https://www.coolapk.com/feed/30458312?shareKey=MzI1MmUwZTg4MmYyNjE5ZmI5NTU~&shareFrom=com.coolapk.market_11.4.6" target="_blank">云端自动领取EPIC每周限免，不再遗漏喜加一</a>

<a href="https://github.com/luminoleon/epicgames-claimer" target="_blank">Github地址：luminoleon/epicgames-claimer</a>

我美区的号用硅谷成功入库了

注：这些代码一次全部复制粘贴，如果报错就多来几次，不要动句号

```
pip3 install -r requirements.txt -t .
mv bin/pyppeteer-install .
./pyppeteer-install
cp -r /root/.local/share/pyppeteer/local-chromium/*/chrome-linux .
```

效果见图

![](/img/SCF/Epic/Success.png)

现在Epic每周白嫖的时间由北京时间周四23:00改到周五0:00了，  
为了避免访问人数过多导致白嫖失败，建议把触发器时间往后写一点

Corn表达式：每周五0:30

```
0 30 0 * * FRI *
```

快到圣诞节了，Epic一天送一款，连续两周，记得改下触发器，把FRI改成*就行。

##米游社自动签到

<a href="https://www.yindan.me/tutorial/genshin-impact-helper.html" target="_blank">yindan-原神签到小助手 每日福利不用愁</a>

获取cookie使用以下代码，，你可以新建书签把这个放进去（就像url一样），也可以直接把这个放进书签

Ganyu Cookies Getter:

<a href="javascript:(function(){let domain=document.domain;let cookie=document.cookie;prompt('Cookies: '+domain, cookie)})();" target="_blank"><img src="https://i.loli.net/2021/07/10/1hx68db4muqfWaB.png">把这个拖到你的书签上，页面位于鸡舍时点开这个书签</a>

```
javascript:(function(){let domain=document.domain;let cookie=document.cookie;prompt('Cookies: '+domain, cookie)})();
```

cookie应该长这样(崩坏3的cookie和原神的一样)：

米游社区任务即米游币签到，获取 Cookie 和米游社一样，但米游币需要account_id、cookie_token和login_ticket三个字段，而且必须退出账号无痕模式即时获取，然后立即填入COOKIE_MIYOUBI运行一次。

如果报错：YOUR COOKIE_MIYOUBI: xxxxxx，那么这是正常的，只需要把xxxxxx回填至COOKIE_MIYOUBI就能正常运行了。

如果上面的网站没有login_ticket参数，可以尝试登录这里获取。

看下面GIF的过程：

![](/img/YuanShen/GetCookie.gif)

```
COOKIE_MIHOYOBBS=_MHYUUID=xxxx-xxx...xxx;
ltoken=xxxxxxx;
ltuid=xxxxxxxx;
cookie_token=xxx...xxx;
account_id=xxxxxxxx
```

注意不要把cookie到处乱发，小心账号损失！  
~~不要像本人这样错误示范~~  
有没有能给GIF打码的软件啊

效果见图：

![](/img/YuanShen/AutosignSuccess.png)