# 窗外 / Beyond the Shutter

一个无需任何文字说明的互动影像装置：像打开真实的木百叶一样，用手中的拉绳让昏暗房间与窗外雨巷重新联系起来。暖色胡桃木、金属拉柄、细纹绳索与蓝调时刻街景形成冷热对比。先翻转叶片、再向上堆叠；窗外雨滴徐徐落下。

![窗外 · 完全打开](preview/revealed.jpg)

**[在线体验｜窗外 · Beyond the Shutter](https://beyond-the-shutter-1228.captivatingcycle128.chatgpt.site)**

## 体验方式

- 用鼠标或触屏拖动右侧金属拉柄：向下打开，向上关闭。轻点也可切换。
- 拉绳前段驱动逐片旋转，后段使叶片在窗顶形成一叠真实的木条；松手后根据拖动方向与距离自然回位。
- 键盘 Tab 聚焦拉柄，↓ / End 打开、↑ / Home 关闭、空格 / Enter 切换。
- 支持窄屏，系统开启「减少动态效果」时直接改变状态、停用雨滴动画。不使用摄像头、声音或外部网络资源。

## 运行

直接打开 `dist/index.html`，或在 `dist` 文件夹运行 `python -m http.server 8000`，然后浏览 `http://localhost:8000/`。无构建工具或依赖。将 `dist/index.html` 与 `dist/rain-alley.webp` 放在同一路径即可。

## 设计与机制

- CSS 3D 透视与变换、独立叶片、不同响应速率的指数阻尼；通过机械堆叠约束限制每片叶片的高度。
- 拉绳以 Pointer Events、Pointer Capture 实现阻尼弹簧手感。根据拖动距离决定最终方向。
- 原创木纹由 SVG 噪声叠加 CSS 光影生成；原创雨夜街巷影像由图像生成工具生成，非真实记录、非上游素材。
- Canvas 绘制极细微的雨丝；窗关闭时停止绘制，百叶静止时不再持续更新。
- 运行资产约 300 KB。

## 源码灵感与许可

本作品使用 [Codrops / LocationBlinds](https://github.com/codrops/LocationBlinds) 的开源百叶机制，具体参考并改写 `js/Blind.js` 中的 `follow`、`draw` 叶片逐片阻尼及堆叠算法，以及 `js/Pull.js` 的两阶段拉绳和临界阻尼公式。

- 上游 commit：`da3322eed31e244e5268449294a3f26fec0c792e`
- [上游源代码](https://github.com/codrops/LocationBlinds/tree/da3322eed31e244e5268449294a3f26fec0c792e)
- [上游 MIT 许可](LICENSE-CODROPS.txt)，Copyright (c) 2009–2026 Codrops.
- 不含上游京都街景、第三方天气数据、字体或图片；本作品的窗体、木纹、街景及雨丝为原创设计。

## 使用画面（实际浏览器截图）

| 关闭 | 拉动中 |
| --- | --- |
| ![关闭](preview/closed.jpg) | ![半开](preview/open.jpg) |

![手机窄屏](preview/mobile.jpg)

## 测试

桌面云浏览器实际 1363×936：下拉开窗、等待动画完成、Home 关闭。手机尺寸 390×780 内嵌 viewport：按钮点击切换为完全开启、画面无溢出，拉柄位于框内部。所有截图由实际页面渲染截取。未在物理手机上测试。
