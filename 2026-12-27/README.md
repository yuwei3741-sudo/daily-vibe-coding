# 2026-12-27 · 材质与痕迹

今天的主题是「看不见的力，留下看得见的痕迹」。两件原创作品均以可操作的实体材料为设计灵感，而不是将动效叠加在常规工具界面上。

## 01 · 晒影 / Sunprint

[打开源码](01-sunprint/index.html)

![实测冲洗显影后的蓝晒导出样例](01-sunprint/result.webp)

用光线和植物制作一张数字蓝晒。模拟曝光剂量累积、蕨叶遮挡、纸张纤维与冲洗显影，光斑停留的位置会改变最终的蓝色深浅。每次操作都是一张不同的印相。

**体验方式**
1. 在晒纸上缓慢移动鼠标，或者用手指按住并滑动，让阳光停留在不同位置。
2. 点击水滴「冲洗」，观察标本逐渐移走，天然纹理和植物轮廓显影。
3. 下载键保存蓝晒 PNG（660 × 850），回转箭头换一张新晒纸。
4. 键盘可用方向键移动光斑、空格曝光。

## 02 · 铁屑迁徙 / Ferrous Sediment

[打开源码](02-ferrous-sediment/index.html)

![实测拖动磁铁后的铁砂作品导出样例](02-ferrous-sediment/result.webp)

在暗色金属盘中，拖动磁铁让细碎铁屑沿双极磁场旋转、聚集，形成仿佛自然地貌的脉络。松手后铁屑缓慢沉积，保留移动留下的轨迹。

**体验方式**
1. 按住磁铁或盘面拖动，尝试画圆、波浪或折线。
2. 松开观察已形成的纹理，而不是立即恢复初始状态。
3. 右下角回转箭头重铺铁砂；下载图标可导出不含磁铁的作品 PNG。
4. 键盘方向键移动磁铁，空格切换磁场吸附。

## 本地运行

下载对应作品的 `index.html`，用 Chrome、Edge、Safari 等现代浏览器打开。无需安装、网络、框架或额外素材。两件均采用原生 Canvas 2D + JavaScript、程序生成材质及图形，支持鼠标和触摸，兼顾系统减弱动态偏好；没有第三方素材或音频。

已在桌面与 390×780 手机宽度浏览器视图中测试主要交互；未使用实体手机测试。

## 夜间加更 · 动态海报

### 03 · 反相 / INVERSION

[打开源码](03-inversion/index.html) · [创作简介与操作教程](03-inversion/README.md)

![反相：实际渲染](03-inversion/preview.webp)

一条丝网印刷般质感的黑白与朱红纸带，在三维空间持续折叠、翻面。鼠标或触摸改变形态，轻触切换构图；支持暂停及 PNG 导出。

### 04 · 潮汐标本 / Pelagic Nocturne

[打开源码](04-pelagic-nocturne/index.html) · [创作简介与操作教程](04-pelagic-nocturne/README.md)

![潮汐标本：实际渲染](04-pelagic-nocturne/preview.webp)

以深海发光水母为灵感，将它的呼吸、纤维、触须和潮流变成一张细密的动态版画。移动指针或手指拨动触须，点击切换潮向；可暂停并导出喜欢的瞬间。

夜间加更作品均为自包含 HTML，支持触摸和减少动态设置，无需联网或外部素材。

## GitHub 灵感重做 · 把物理体验变为创意设计

### 05 · 视差 / PHASE SHIFT

[完整项目与使用教程](05-phase-shift/) · [打开源码](05-phase-shift/index.html) · [开源灵感](https://github.com/obta1ner/lenticular)

![视差：熔融玻璃状态](05-phase-shift/preview-glass.webp)

实体柱镜印刷的交错光栅原理：通过鼠标、触摸或键盘改变观看角度，让原创建模影像在钢铁、熔融玻璃、深蓝晶体之间转换。使用本地原创视觉素材，无外部运行依赖。源参考 MIT 许可证附于项目。

### 06 · 废稿展 / The Unissued Archive

[完整项目与使用教程](06-unissued-archive/) · [运行入口](06-unissued-archive/dist/index.html) · [开源机制](https://github.com/item-develop/paper-crumple-demo)

![四张被揉皱的海报](06-unissued-archive/preview.webp)

![从纸团展开的原创印刷海报](06-unissued-archive/preview-unfold.webp)

点击四个纸团逐步展开成四张原创印刷海报；拖拽和抛掷时会产生物理惯性。基于真实 Houdini VAT 形变、Three.js 与 Cannon-es，加入同源预烘焙的软件渲染版本以支持禁用 WebGL 的设备。保留 MIT 许可及原始来源；进入 dist 目录启动本地静态服务器，详细步骤见 README。
