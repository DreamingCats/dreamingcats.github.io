# Canary Blog 本地预览

在 modern 目录使用 Node.js 24，首次运行 npm ci，随后运行 npm run build 和 npm run preview。开发时可运行 npm run dev。新版独立于旧站的 Jekyll 构建，尚未接入线上发布。

文章直接读取 ../_posts/*.md，原图和独立工具从 ../img 和 ../deploy 复制到 public。旧文章按文件名主体匹配 urls.json 中的线上路径，路径同时用于 Disqus 标识，请勿随意调整。新增文章默认使用文件名中的日期和标题。若旧文章改名，请同步调整匹配规则。构建会阻止遗漏旧路径或重复路径。

本地点击文章底部按钮才加载 canaryshare 评论，使用原站正式网址。不要在预览里提交测试评论。正式域名下自动加载。

运行 npm run preview 后可用 node check.mjs 在本机 Edge 上检查搜索、主题切换、所有旧文章网址与评论标识，并输出桌面和手机截图。测试会拦截外部请求。
