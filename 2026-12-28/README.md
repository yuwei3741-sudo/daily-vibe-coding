# 2026.12.28｜用手打开另一重世界

今天的两件作品都从 [Codrops](https://github.com/codrops) 的真实开源交互机制出发，以原创艺术方向重构：可以慢慢掀开一扇窗，也可以打破一层釉面，看到另一件完整作品。没有额外的文字界面、音乐或外部资源请求。

## 01｜[窗外 · Beyond the Shutter](01-beyond-the-shutter/)

![窗外](01-beyond-the-shutter/preview/revealed.jpg)

下拉金属拉绳，看木质百叶逐片翻起，再堆叠到窗顶，露出蓝调时刻的原创雨巷。反向拖动可以关回去。基于 [LocationBlinds](https://github.com/codrops/LocationBlinds)（MIT）改写逐片阻尼与机械堆叠响应。

[在线体验](https://beyond-the-shutter-1228.captivatingcycle128.chatgpt.site) · [使用教程、源码及许可](01-beyond-the-shutter/) · 本地入口 `01-beyond-the-shutter/dist/index.html`

## 02｜[裂变 · Fracture](02-fracture/)

![裂变](02-fracture/preview-falling.jpg)

按住釉面让裂纹从触点生长，松手时带有原画纹理的独立碎片落下，露出下一件矿物浮雕。菊石、珊瑚和银杏三种原创艺术素材。基于 [BreakingGlassTransitions](https://github.com/codrops/BreakingGlassTransitions)（MIT）的径向分叉几何，重新实现 Canvas2D 碎片渲染与运动。

[使用教程、源码及许可](02-fracture/) · 本地入口 `02-fracture/index.html`

两件均已通过桌面和 390×780 窄屏浏览器模拟测试（未在物理手机上测试），可直接离线运行。各目录含实际使用画面。
