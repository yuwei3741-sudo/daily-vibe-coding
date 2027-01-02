# 2027.01.02 · 传递

一排星球传递日光，一只夜蛾传递花粉。两件作品都没有文字控件，可以从画面里直接上手。

## 01 · [借日 / Borrowed Sun](01-borrowed-sun/index.html)

![黄铜天文摆，左边升起一颗太阳](01-borrowed-sun/sun.jpg)

把左边第一颗玻璃球拉开，松手。等它撞回去，再试着拉**第二颗**：这次对面会弹出两颗。留意背后的罗盘，指针会跟着五颗球的总偏角转动。

- 轻点也能拨球。键盘用左右方向键；按住 Shift 再按方向键，拨动一对。
- **做法：** 每颗球保存摆角和角速度。用很小的时间步推进摆动，再按相邻顺序交换碰撞速度。日光随冲量移动，底盘上还会留下相应的反光。
- **参考：** Liam Brummitt 与贡献者的 [Matter.js 0.20.0 · Newton’s Cradle](https://github.com/liabru/matter-js/blob/0.20.0/examples/newtonsCradle.js)（[MIT](https://github.com/liabru/matter-js/blob/0.20.0/LICENSE)）。参考了悬挂约束和拨动方式，自行实现摆动与碰撞，没有引入物理引擎或示例素材。

## 02 · [夜授粉 / Night Pollinator](02-night-pollinator/index.html)

![夜蛾经过圆月，三朵白花从叶丛中探出](02-night-pollinator/moth.jpg)

按住拖动，把夜蛾慢慢引到花心。等花瓣落下、石榴裂开，再访下一朵。三颗都成熟后，夜色转成清晨。再点一下，花园回到第一晚。

- 也可以直接点花，或按 1、2、3 选花。天亮后按空格重新开始。
- **做法：** 叶脉、翅纹和花瓣用曲线画出，背景和静止花冠先画在离屏图层。每朵花记下飞蛾到访的时间，分层收拢花瓣，再让果实从原来的花心长出来。竖屏时花朵改为错落排列。
- **参考：** Arthur Brongniart 的 [Procedural-Flower · Composition.js](https://github.com/Platane/Procedural-Flower/blob/master/src/Composition.js)（[MIT](https://github.com/Platane/Procedural-Flower/blob/master/LICENSE)）。借鉴按时间推进生长、分开绘制动静图层的方法，独立绘制花园和飞蛾。源码内附原许可。

## 离线体验与检查

点作品名进入源码页，选 **Download raw file**，下载后用浏览器打开 `index.html`。无需安装、联网或启动服务器，预览图不参与运行。两件均为静音 Canvas 作品，支持系统的“减少动态效果”设置。

在桌面浏览器中检查了 1280 × 760、390 × 844 和 844 × 390 的布局与核心交互；手机尺寸为模拟视口，未用真机。电脑按 **S** 可触发 PNG 导出，离屏测试确认生成了图像数据，预览浏览器未确认文件落盘。
