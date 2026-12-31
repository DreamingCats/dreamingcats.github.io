---
title: Kali新手教程
date: '2021-11-19'
author: 渣渣辉
tags:
  - Linux
  - 系统
subtitle: Hello Jail!
---

俗话说：“Kali玩得好，局子进的早”。今天渣渣辉教大家面向监狱编程。

这篇文章就是用Kali写的

# 安装Kali

## 下载iso镜像

<a href="https://www.kali.org/get-kali/" target="_blank">官方源下载地址</a>  
直连速度还可以，不行就用国内镜像源下

装在真机选"Bare Metal"，装在虚拟机选"Virtual Machines"

![](/img/Kali/Download_Version.png)

## 制作启动盘

主要有两种方法，推荐后者，因为一劳永逸。  
但无论哪种方式，都要格式化U盘，注意备份数据。

### 传统方法制作启动盘（不推荐）

使用<a href="https://cn.ultraiso.net/xiazai.html" target="_blank">软碟通（UltraISO）</a>，一个U盘只能制作一个启动盘。

### 使用Ventory制作启动盘（推荐）

<a href="https://www.ventoy.net/cn/index.html" target="_blank">Ventory官网</a>

制作后，直接把ISO镜像丢进去就行，可以同时存放多个备选镜像，更换时不用再格式化U盘了。    
也可以放其他文件。

## 备份你的Windows数据

别忘了C盘里的数据，如游戏存档。~~这个憨批有一次重装系统把2077存档搞丢了~~

## 真机安装Kali

### 进入BIOS，选择U盘启动

联想BIOS是开机猛戳F2

### 按步骤安装

网上的教程大部分都是在VMWare安装，好像没看见过真机安装教程。

按步骤来就行，不想写了。

格式化磁盘时想想Windows的数据是否备份完了

### 登录

注意你的用户名是小写开头。~~这个憨批输了几次大写，提示密码错误~~

如果忘了密码，<a href="https://www.cnblogs.com/lhpking/p/15063039.html" target="_blank">重置方法</a>

# 自带功能

## 截图

点击左上角Kali图标->全部应用程序->截图  
png格式，可以自选保存位置

## 浏览器

自带火狐浏览器（Firefox）

## 压缩包

经测试7z，rar可以打开

## 文本

PDF可以打开

其他的就用WPS吧，功能比较全

# 设置

命令行操作一律以su（root）运行

这玩意每次都得输密码，不能保存，麻烦死了。

## 更改亮度

在右上角，点击电池（从右往左倒数第三个）

## 切换下载源

国内默认的好像是大连东软信息学院（neusoft），这个源好像关了，  
清华源实测能用，别的没试

<a href="https://www.136.la/nginx/show-144891.html" target="_blank">换源教程</a>

```
#清华源
deb http://mirrors.tuna.tsinghua.edu.cn/kali kali-rolling main contrib non-free 
deb-src https://mirrors.tuna.tsinghua.edu.cn/kali kali-rolling main contrib non-free
```

## 切换中文输入法

<a href="https://blog.csdn.net/lxy123_com/article/details/113392431" target="_blank">Kali配置并使用中文输入法</a>

## USB

自带安卓驱动

![](/img/Kali/Android.png)

## 安装N卡驱动

<a href="https://www.jianshu.com/p/7cf20d871c5e" target="_blank">kali linux安装NVIDIA驱动</a>

没试，不过没N卡玩游戏很卡

# 应用安装

下载deb版本的,因为Kali基于<a href="https://www.debian.org/download" target="_blank">Debian</a>

```
sudo dpkg -i xxx.deb
```
要在安装包的文件夹目录中打开终端，  
文件名太长就先重命名再输入命令，  
如果安装出现错误，有提示命令就输一遍回车运行。

## Crossover

一个可以在Linux和MacOS上运行Windows程序的软件。

### 下载

没试破解版行不行，正版能免费试用14天，下正版吧

<a href="https://www.crossoverchina.com/xiazai.html" target="_blank">官网下载</a>

### 安装Windows程序

工具->安装软件  
Windows安装包不用自己下好，在Crossover中自带下载地址.

请确保你的Kali源可以正常下载插件！

如果弹出购买提示，选“暂时试用”

### 安装字体

需要安装思源楷体和微软雅黑这两个中文字体，否则中文会显示为口（方框）

<a href="https://www.crossoverchina.com/faq/rq-azzt.html" target="_blank">官方安装教程</a>

## Wine游戏助手

先安装Wine游戏助手：  
<a href="https://www.winegame.net/downloads/" target="_blank">下载地址</a>

<a href="https://www.ywnz.com/linuxyx/8406.html" target="_blank">在Deepin 20.1 Linux系统下用Wine游戏助手来运行原神</a>

![](/img/Kali/Wine_Install.png)

哈人，下了26个G结果点开始游戏就闪退。。。

![](/img/Kali/Wine_YuanShen.png)

## 部分软件Linux版下载

### QQ

<a href="https://im.qq.com/linuxqq/download.html" target="_blank">官方的Linux版本</a>过于古老，还是用Crossover吧

![](/img/Kali/Crossover_QQ.png)

### WPS

<a href="https://linux.wps.cn/" target="_blank">WPS Linux版</a>

### Steam

官网都说了多少遍了是<a href="https://store.steampowered.com/" target="_blnk">store.steampowered.com</a>

不过没啥游戏

多边形造桥打不开。

![](/img/Kali/Steam_Linux.png)

使用Crossover可以打开游戏，不过初始化时间较长。

![](/img/Kali/Steam_Crossover1.png)

植物大战僵尸 正常  
戴森球计划 会卡在“正在重启宇宙”很长时间，而且游戏很卡，功耗约75W  
Steam版鸡3无法启动  
多边形造桥很卡

### GitHub Desktop

第三方程序，开源

<a href="https://github.com/shiftkey/desktop" target="_blank">下载地址</a>

![](/img/Kali/Github_Linux.png)

登不上去记得赛博出国 ~~你知道我要说什么吧~~  
不知道Linux怎么配置代理，还是手机开VPN热点方便（需要root，Flyme9自带）。

### ToDesk远程控制

<a href="https://www.todesk.com/download.html" target="_blank">Todesk Linux版</a>

![](/img/Kali/ToDesk_Linux.png)

### OneDrive

第三方程序，开源

<a href="https://github.com/skilion/onedrive" target="_blank">skilion/onedrive</a>

<a href="https://blog.csdn.net/paladinzh/article/details/88601769" target="_blank">Ubuntu安装OneDrive教程</a>

先将该项目下载下来（Kali自带git），在“下载”目录下打开终端（因为好找）

```
$ git clone https://github.com/xybu92/onedrive-d.git
$ cd onedrive-d
$ ./install.sh
```

下载后点进该文件夹（onedrive-d），找到install.sh，打开它。  
在第38-40行中，在第40行的raspbian后面加上|kali,否则会报错。  
该解决方法来自<a href="https://blog.csdn.net/qq_28491207/article/details/106140299" target="_blank">这里</a>

```
case $DISTRIB_ID in
	# Debian/Ubuntu family
	elementaryos|debian|ubuntu|linuxmint|raspbian|kali)
```

然后按照最上面的教程，一路Y+回车进行就可以了，直到安装完成。

由于该程序没有GUI，因此还得在命令行继续搞。

输入onedrive-pref后，会弹出一个链接，右键在浏览器后打开，完成登录，然后将此时浏览器的链接粘贴回去。

### 其它

搜吧，基本上百度xxx Linux都有

# 杂谈

我这台电脑上比Windows省电，平均功率在30W左右

# Kali功能

<a href="https://www.bilibili.com/video/BV1Kt411u73T" target="_blank">B站播放量最高教程</a>

# 刷回Windows

事先备好Windows启动盘。

不知道用镜像启动盘行不行，上次我Deepin回Windows用了sudo rm -rf /* ,无法用启动盘重装，只能PE。  
上边那个命令谨慎尝试，翻车别怪我。