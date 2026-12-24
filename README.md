# 我们的家 · 四层住宅

**[进入 VR 全景](https://yawnz2zn.github.io/zhuangxiu/visit.html)**　·　**[打开四层设计手册](https://yawnz2zn.github.io/zhuangxiu/book/)**　·　**[浏览全屋影集](https://yawnz2zn.github.io/zhuangxiu/book/Tour.html)**

## 复制哪个网址？

| 用途 | 可直接复制的网址 |
|---|---|
| 发给家人，进入全景或看视频 | https://yawnz2zn.github.io/zhuangxiu/visit.html |
| 网站首页，同样进入 VR | https://yawnz2zn.github.io/zhuangxiu/ |
| V45 四层设计手册，查看尺寸与家具布置 | https://yawnz2zn.github.io/zhuangxiu/book/ |
| 手册的 V45 文件入口 | https://yawnz2zn.github.io/zhuangxiu/book/V45.html |
| 全屋影集，按楼层看图 | https://yawnz2zn.github.io/zhuangxiu/book/Tour.html |
| 前庭和后院详图 | https://yawnz2zn.github.io/zhuangxiu/book/Courts.html |
| 分区参考案例，部分图片来自外部网站 | https://yawnz2zn.github.io/zhuangxiu/book/ideas.html |
| 旧版交互手册，仅供对照 | https://yawnz2zn.github.io/zhuangxiu/book/Maison45-legacy.html |
| 旧版反向围坐方案 | https://yawnz2zn.github.io/zhuangxiu/book/Maison45-legacy.html#B2 |
| 客厅三图对照 | https://yawnz2zn.github.io/zhuangxiu/book/Plan-Compare.webp |
| 二楼拆改图 | https://yawnz2zn.github.io/zhuangxiu/book/Plan-2F-changes.webp |
| 手机轻量视频，540p，约 26 MB | https://yawnz2zn.github.io/zhuangxiu/mobile.mp4 |
| 高清视频，1080p，约 87 MB | https://yawnz2zn.github.io/zhuangxiu/tour-open.mp4 |

网址区分大小写。所有入口共用一个公开站点，路径不能限制访问。分享前请留意户型、尺寸和室内布局的公开范围。仓库只保存网页发布文件，不包含 Blender 和 UE 工程备份。

## 页面怎么跳转？

- **手册 → 影集 / VR**　点顶部「全屋影集」或「实景 VR」。在「更多资料」里可以打开庭院详图、对照图、旧版手册和参考案例。
- **手册 → 楼层 → 家具布置 / 原俯视图 / 渲染图**　可选一楼、二楼、三楼、负一楼和钢琴夹层。影集左上角可以返回手册。
- **VR → 户型 → 房间**　默认打开所在楼层。点顶部标签切换楼层或前后院，点图中区域或下方房间名进入全景。
- **VR → 换房间**　拖动画面环顾，轻点门洞、家具附近或底部房间名移动。钢琴夹层楼梯口可选上一楼、下负一楼或去影音室。
- **VR → 夜景 / 白天**　保留当前视角。点清晰度按钮依次切换流畅、4K、8K。开启感应后跨场景保持，手动关闭即可。
- **VR → 视频 → 章节**　共 37 章，约 5 分 38 秒。默认轻量版，可切到 1080p。直接打开 MP4 由浏览器播放，网页章节菜单只在 VR 内提供。

## 手机打开慢怎么办？

1. 只想看视频时直接用上面的轻量视频链接，或在下载页选「直接看视频」。
2. 想先逛房间就选「先进入，继续下载」，保持流畅模式。完整昼夜素材和两版视频约 411 MB，建议用 Wi-Fi。
3. 在「楼层 → 查看下载进度」检查本机缓存。显示 277/277 和「可离线浏览」后，可在同一设备同一浏览器中重开 VR。手册和外部参考图不在这项离线缓存内。
4. 换浏览器、使用隐私模式或清理站点数据后可能需要重新下载。旧链接 start.html 和 home.html 仍可使用，收藏建议统一用 visit.html。

## 如何在 GitHub 更新？

- [打开仓库](https://github.com/Yawnz2Zn/zhuangxiu) → 切到 main → 打开要改的文件 → 点铅笔 → 修改并提交。只改说明就编辑 README.md。
- [Pages 设置](https://github.com/Yawnz2Zn/zhuangxiu/settings/pages)使用 main 分支根目录发布。提交后在 [Actions](https://github.com/Yawnz2Zn/zhuangxiu/actions) 查看部署结果。发布后先用新的浏览器窗口核对入口，再用原手机复查缓存更新。
- **更新手册**时同步 book/index.html 与 book/V45.html。影集页面是 book/Tour.html，图片放在 book/Whole/，文件名大小写要与引用一致。
- **更新全景**时保持 scenes.js 的点位编号，白天用 panos/，夜景用 night/。每个编号对应 s.jpg、m.jpg 和无后缀编号的 .jpg 三档。点击区域在 routes.js。
- **更新视频**时同步 mobile.mp4、tour-open.mp4 和 guide.js 中的章节时间。大文件建议用 Git 客户端提交。
- **更新 VR 素材必须检查缓存**。tour.js 中的 sizes 要与实际字节数一致。替换同名素材时同步更新 tour.js 和 sw.js 的媒体缓存版本。页面脚本更新时同步修改 index.html、visit.html、home.html、start.html 的脚本版本及 sw.js 的 core 和 shell。只改 README 无需改缓存。
- 发布前检查首页、手册五个分区、影集、庭院、昼夜切换和视频最后一章。改错时可从文件 History 找回上一版内容，重新提交。

## 备用部署

迁移时保留 book/ 目录结构。Cloudflare Pages 有免费子域名，但[单文件限制为 25 MiB](https://developers.cloudflare.com/pages/platform/limits/)，高清 MP4 需要另行托管或分段。更换站点域名后，旧域名的浏览器缓存不会自动迁移。
