# 折面标本 · Folded Specimen

一只虚构的巨蛾，印在十二折的纸上。拉开时，翅脉和眼斑会从折痕里接起来。把它收拢，暖白的纸会变成夜蓝，再拉开就能看见另一种印色。

![日色版画](atlas.jpg)

## 玩法

下载本目录的 `index.html`，直接用现代浏览器打开，无需安装或联网。

- 从纸边往中心拖，停在半途看翅膀如何错落。松手时，根据展开幅度自动收拢或摊平。竖屏顺着长边上下拖。
- 点一下或按空格收起，再点一下展开。每次完全合拢都会换一套印色。
- 电脑按 **S** 导出当前印色的 2400 × 1500 PNG 原版画，不含桌面和折痕。

![折痕特写](pleat.jpg)

<img src="night.jpg" width="255" alt="手机竖屏夜色版画">

## 机制和来源

参考 Amanda Ghassaei 的 [Origami Simulator](https://origamisimulator.org/) 对相邻面片和目标折角的描述：[仓库固定版本](https://github.com/amandaghassaei/OrigamiSimulator/tree/903ef27afcec7113390659935ae884798ed27188) · [Crease 源码](https://github.com/amandaghassaei/OrigamiSimulator/blob/903ef27afcec7113390659935ae884798ed27188/js/crease.js) · [原项目 MIT 许可](LICENSE-OrigamiSimulator.txt)。

本作没有搬用上游代码、模型或图片。折页限定为平行山谷折，用一个弹簧控制开合；余弦决定每片的投影宽度，正弦决定山谷错位，邻片共享端点。两版插画通过 Canvas 路径、细线、随机失墨和纸纤维生成，折叠时只变换缓存的纸片。无声，支持系统的减少动态效果设置。

桌面 Chromium 实测拖动、收放、换色和下载；390 × 780 触屏模拟实测轻触收放及换色。截图取自运行画面。
