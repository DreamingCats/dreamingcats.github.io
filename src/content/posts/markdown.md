---
title: 简单Markdown语法
date: '2023-10-31'
author: DreamCat
tags:
  - 编程
subtitle: 持续更新，放在这，查着方便
---

参考链接：<a href="https://www.jianshu.com/p/191d1e21f7ed" target="_blank">Markdown基本语法</a>  
<a href="https://markdown.com.cn/" target="_blank">Markdown官方教程</a>

# 标题

```
# 我是一级标题
## 我是二级标题
### 我是三级标题
```

注意#后一定要有空格，否则不生效

# 插入图片

```
![](图片链接)
```

如果使用gayhub图片链接的话，链接中的blob要改成raw,否则不生效。

# 插入网址

##在本标签页打开

```
[你想要的链接文字](链接)
```

效果:[我的博客主页](/)


##在新标签页打开

注：使用鼠标中键打开一样是新标签页

```
<a href="链接" target="_blank">你想要的链接文字</a>
```

效果：<a href="/" target="_blank">我的博客主页</a>

# 更改文字颜色

```
<font color=blue>蓝色字体</font>
```

效果：<font color=blue>我是蓝色字体</font>

# 删除线

```
~~你要删除的文字~~
```

效果：~~才不是老涩批~~

# 加粗

前后各两个星号*

```
**要加粗的文字**
```

效果：**我是重点**

# 斜体

前后各一个星号*

```
*要倾斜的文字*
```

效果：*1984*

斜体加粗则前后各三个星号*

# <span id="jump">页内跳转</span>

<a href="https://www.cnblogs.com/JohnTsai/p/4027229.html#jump" target="_blank">MarkDown技巧：两种方式实现页内跳转</a>

```
<span id="jump">跳转到的地方</span>
[点击跳转](#jump)
```

[点击回到“页内跳转”](#jump)

# 黑幕/剧透

鼠标放到黑框上面查看

<span style="background-color: black; color: black;" onmouseover="this.style.color='white';" onmouseout="this.style.color='black';">这是剧透内容</span>