---
title: 常用adb指令
date: '2021-11-05'
author: DreamCat
tags:
  - Android
subtitle: 建议搞成批处理来用
---

<a href="https://www.jb51.net/article/146211.htm" target="_blank">Android中ADB命令用法大结局</a>

# 查询连接的adb设备

```
adb devices
```

# 调用shell
```
adb shell
```

# 获取屏幕触控采样率

[原贴地址](https://tieba.baidu.com/p/6691664804)

```
adb shell getevent -t -r -l
```

# 华为手机隐藏状态栏上不想看到的图标

仅在EMUI上测试，鸿蒙和其它UI不知道效果

[原帖地址](https://cn.ui.vmall.com/thread-21753534-1-1.html)

```
adb shell settings put secure icon_blacklist %d
```

%d替换为:
eyes_protect(护眼模式),  
volte_call(VOLTE)  
估计上面两个是你们最想关的  
Bluetooth(蓝牙),  
nfc(NFC),  
alarm_clock(闹钟),  
location(定位),  
volume(震动)  

# ADB和Fastboot指令

如果在Fastboot模式下执行,把adb换成fastboot

重启

```
adb reboot
```

进入REC

```
adb reboot recovery
```

进入Fastbootd模式

```
fastboot reboot fastboot
```

在Fastboot(d)模式下刷入分区

```
fastboot flash 分区名称 镜像文件名.img
```
例：刷入boot分区 
```
fastboot flash boot boot.img
```

# 抓log

adb logcat -v time > .\logcat.txt

抓log命令执行之后可以等他自动停止也可以手动断开电脑连接停止（一般都是手动停止）

关于开机状态抓log：如果手机一直是开机的状态就把手机重启一下再抓

手机本地抓logcat教程

TWRP刷入抓logcat.zip补丁

补丁下载：https://lixubo0216.lanzous.com/icz4rha

刷入之后重启手机即可，（卡2屏的）自己觉得抓log差不多了重启到TWRP取logcat.txt，adb抓log命令

adb logcat -v time > .\logcat.txt

抓log命令执行之后可以等他自动停止也可以手动断开电脑连接停止（一般都是手动停止）

关于开机状态抓log：如果手机一直是开机的状态就把手机重启一下再抓

手机本地抓logcat教程

TWRP刷入抓logcat.zip补丁

补丁下载：https://lixubo0216.lanzous.com/icz4rha

刷入之后重启手机即可，（卡2屏的）自己觉得抓log差不多了重启到TWRP取logcat.txt，抓好的logcat在根目录/data/logcat.txt

