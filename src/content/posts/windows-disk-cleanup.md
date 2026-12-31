---
title: 都Win11了,如何拯救发红的C盘？
date: '2021-11-14'
author: DreamCat
tags:
  - 存储
  - Windows
subtitle: 感觉不如重装系统。。。彻底
---

# 简单操作

以下操作不会对系统造成任何影响，放心使用

## 清空回收站、卸载不用的软件、移动C盘的多媒体和游戏等

还用你说？
不过还是在这提醒一下吧，毕竟可能真有几十个G垃圾桶文件的憨批

## 使用垃圾清理软件

### Windows自带清理工具

打开Win10/11自带的设置，依次点击系统->存储->临时文件，全选然后删除即可。

![](/img/ReMoveRubbishFiles/CleanTemp.png)

使用磁盘清理

![](/img/ReMoveRubbishFiles/CleanDisk.png)

### 第三方软件

如火绒、毒瘤360等

## 卸载不用的应用程序

使用<a href="https://geekuninstaller.com/" target="_blank">GeekUninstaller</a>

该软件可以卸载程序，并清理卸载残留，如注册表。

## 更改应用的安装位置

### 常规的exe应用

在安装时可以选择安装到D盘，但是仍有像EA Desktop这种脑瘫玩意只能装进C盘

已经安装的可以剪切过去，或者重新安装

#### 使用mklink

官方文档:<a href="https://docs.microsoft.com/en-us/windows-server/administration/windows-commands/mklink" target="_blank">Microsoft Docs : mklink</a>

移动Visual Studio在C盘中的部分到D盘

首先，正常安装VS，将安装目录选择D盘文件夹，会提示仍有好几个G的内容会被装进C盘

<a href="http://m.blog.sina.com.cn/s/blog_1651aea790102xvxm.html#page=1" target="_blank">关于VisualStudio2017离线安装不占用C盘的方法</a>

### UWP应用

![](/img/ReMoveRubbishFiles/UWP_move.png)

# 进阶操作

## 修改虚拟内存大小和位置

右键我的电脑，点击属性

![](/img/ReMoveRubbishFiles/VirtualMemory.png)

## 使用DriverStoreExplorer清理没用的驱动文件

开源地址：<a href="https://github.com/lostindark/DriverStoreExplorer" target="_blank">DriverStoreExplorer</a>

从右侧的Releases下载

## 关闭休眠选项

<a href="https://jingyan.baidu.com/article/e75aca85229cab142edac6a9.html" target="_blank">hiberfil.sys 可以删吗？【C盘清理】</a>

```
#以管理员运行
#关闭休眠
powercfg -h off
#开启休眠
powercfg -h on
#调整休眠文件大小，其中50表示休眠文件大小为物理内存的50%
powercfg -h -size 50
```

反正我不关，休眠挺好用的

试了一下，这个休眠文件有最小限制（我的内存为16G，最小休眠文件为6.36G）

![](/img/ReMoveRubbishFiles/hiberfil.png)

## ~~移动%APPDATA%~~

<a href="https://www.cnblogs.com/zs0322/p/12289403.html" target="_blank">纯手写！！转移系统用户资料和更改AppData路径的方法 不接受反驳！</a>

会导致系统崩溃，这个还是别折腾了

## 使用SpaceSniffer查看存储分布情况

没找着哪个是官网，放个<a href="https://www.jb51.net/softs/597096.html" target="_blank">汉化版-脚本之家</a>

要以管理员运行

该工具非常直观

![](/img/ReMoveRubbishFiles/SpaceSniffer.png)

## 更改临时文件位置

在环境变量中修改TEMP和TMP

![](/img/ReMoveRubbishFiles/Temp.png)

# 最彻底的操作

## 不要分区,整个硬盘当C盘得了

## 格式化C盘，重装系统

然后再按照上面的方法优化C盘存储。

# 搞完这些D盘红了咋办。。。

你不会数据上云吗？  
不会放移动硬盘/换更大的吗？

