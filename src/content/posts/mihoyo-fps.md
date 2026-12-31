---
title: 鸡场（米哈游）解锁帧率教程
date: '2021-11-20'
author: DreamCat
tags:
  - 游戏
  - 搞机
subtitle: 鸡场很难不4000+
---

还没写完。。  
而且现在Perfdog收费了。。

# Android端

本教程基于Android 11

首先，必须root，必须root，必须root  
然后，使用支持root的文件管理器，如[MT管理器](https://www.coolapk.com/apk/bin.mt.plus)  
点左上角的三个横条，选“根目录”，依次找到

## 原神

[原神解锁帧率](https://www.coolapk.com/feed/21910939?shareKey=M2YxMWE3Yjc3YTJkNjA2N2Y2OGY~&shareFrom=com.coolapk.market_11.1.2)

简中服路径

```
/data/data/com.miHoYo.YuanShen/shared_perfs/com.miHoYo.YuanShen.v2.playerperfs.xml
```

如果是羊带人服，则把YuanShen换成GenshinImpact

然后打开它，找到第14行的

```
<string name="GENERAL_DATA">
```
在这行中搜索

实际上这段使用了url编码，
放一个[在线编码解码工具](http://tool.chinaz.com/tools/urlencode.aspx)

解码后是

```
    <string name="GENERAL_DATA">{"deviceUUID":"","userLocalDataVersionId":"0.0.1","deviceLanguageType":2,"deviceVoiceLanguageType":0,"selectedServerName":"cn_gf01","localLevelIndex":0,"deviceID":"","targetUID":"","curAccountName":"","uiSaveData":"{\"currWindowResolutionIndex\":0}","inputData":"{\"mouseSensitivity\":10.0,\"joypadSenseIndex\":2,\"joypadFocusSenseIndex\":2,\"joypadInvertCameraX\":false,\"joypadInvertCameraY\":false,\"joypadInvertFocusCameraX\":false,\"joypadInvertFocusCameraY\":false,\"mouseSenseIndex\":2,\"mouseFocusSenseIndex\":2,\"touchpadSenseIndex\":2,\"touchpadFocusSenseIndex\":2,\"lastJoypadDefaultScale\":1.0,\"lastJoypadFocusScale\":1.0,\"lastPCDefaultScale\":0.75,\"lastPCFocusScale\":1.0,\"lastTouchDefaultScale\":0.8500000238418579,\"lastTouchFcousScale\":0.8500000238418579,\"switchWalkRunByBtn\":false,\"cameraDistanceRatio\":0.0}","graphicsData":"{\"currentVolatielGrade\":-1,\"customVolatileGrades\":[{\"key\":1,\"value\":2},{\"key\":2,\"value\":3},{\"key\":3,\"value\":1},{\"key\":4,\"value\":1},{\"key\":5,\"value\":1},{\"key\":6,\"value\":1},{\"key\":7,\"value\":2},{\"key\":8,\"value\":2},{\"key\":9,\"value\":0},{\"key\":10,\"value\":0},{\"key\":11,\"value\":4},{\"key\":12,\"value\":2},{\"key\":13,\"value\":1},{\"key\":14,\"value\":2}]}","miniMapConfig":1,"enableCameraSlope":true,"enableCameraCombatLock":true,"completionPkg":false,"onlyPlayWithPSPlayer":false,"resinNotification":true,"exploreNotification":true,"volumeGlobal":10,"volumeSFX":10,"volumeMusic":10,"volumeVoice":10,"motionBlur":true,"gyroAiming":false,"_overrideControllerMapKeyList":[],"_overrideControllerMapValueList":[]}</string>
```

## 崩坏3

简中服路径

```
/data/data/com.miHoYo.enterprise.NGHSoD/shared_prefs/com.miHoYo.enterprise.NGHSoD.v2.playerprefs.xml
```

## 风险

原神的检测比崩坏3严格得多，

一定要将Magisk以随机包名重新安装，并使用MagiskHide（或使用其他Xposed模块对原神屏蔽root），以及禁止原神读取应用列表
详情见下图：

否则可能会提示游戏数据异常，会被强制踢出游戏，不过好像不会被封号，介意慎用

# Windows端

<a href="https://b23.tv/9ifrKvo" target="_blank">崩坏3 PC桌面版 自定义任意分辨率 强制极致画质 解除120FPS锁帧 教程</a>

Windows+R，输入regedit打开注册表


