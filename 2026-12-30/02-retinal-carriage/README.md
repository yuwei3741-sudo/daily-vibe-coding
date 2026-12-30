# 余像车窗 · Retinal Carriage

一扇夜行列车的车窗，一条记录时间而不是空间的胶片。经过车窗的深钴蓝城市、琥珀窗灯、桥梁和倒影被中央狭缝逐列取样，按时间写入一条连续曝光带。速度改变，光的纵向结构在胶片上被伸长或压缩。没有字体海报式的大标题，作品本身就是一件安静的摄影装置。

## 体验

直接用现代浏览器打开 `index.html` 即可；无依赖、无需联网、无权限请求。

- 横向拖动车窗：改变列车位置及速度，松手后继续行驶。
- 拖动下方金属旋钮：调整车速（可反向）。键盘左右键同样可调速。
- 播放/暂停：暂停场景和曝光；继续时，曝光从断点写入。键盘空格也可暂停。
- 环形箭头：清空曝光带，开始新记录（键盘 R）。
- 保存：以 PNG 保存具有胶卷齿孔、无控制界面的完整曝光带（1920×448；键盘 S）。移动设备可通过系统下载管理器保存。
- 初次打开，已有一段真实从程序场景采样的预曝光带；清空即可自己拍摄。
- 支持触摸交互。系统开启减少动态效果时，默认暂停，仍可手动推动或主动播放。

## 实现方式

浏览器原生 Canvas 2D。使用固定种子生成多层原创城市建筑、窗灯、山脊、桥梁、电线杆和水面反光，依深度产生不同视差速度。银盐质感使用局部程序噪声与边缘暗角；车窗用 CSS 建模。

每帧先合成场景，从中心 2px 狭缝提取一列画面，按时间写入循环缓冲区，再按时间顺序显示。写入频率固定，场景位移速度可变，因此是真实的时域摄影：高速时物体变窄，低速时变宽，反向行驶时出现逆序图像；并非用普通模糊或伪造光纹来模拟摄影。

## 开源机制参考

- The Coding Train / Daniel Shiffman, [Coding Challenge #164：Continuous Slitscan](https://github.com/CodingTrain/Coding-Challenges/blob/576bc7c1b60e2fadf4a18e81b06e359cda57751a/164_Slitscan/Processing/Continuous_Slitscan/Continuous_Slitscan.pde)。
- Git revision: `576bc7c1b60e2fadf4a18e81b06e359cda57751a`。
- 仓库 [MIT License](https://github.com/CodingTrain/Coding-Challenges/blob/576bc7c1b60e2fadf4a18e81b06e359cda57751a/LICENSE)，原文保留于 `LICENSE-CODING-TRAIN`（Copyright 2022 Coding Train）。
- 参考原项目中心狭缝及循环时间缓冲机制。原项目是 Processing + 摄像头代码；本作是独立编写的 Canvas 2D 实现，原创程序化城市及拟物界面，不使用上游摄像头、图像或其代码原文。无音乐或素材授权依赖。

## 实际运行画面

**夜行的城市与实时曝光条**

![夜行车窗](screenshots/01-night-journey.jpg)

**暂停并反向拖动车窗，胶片保留先前采样的余像**

![拖动及反向曝光](screenshots/02-reverse-exposure.jpg)

**模拟手机竖屏（390×780）与横屏（780×390）**

![移动端适配](screenshots/03-mobile-layout.jpg)

桌面 Chromium 1363×936 实测了连续曝光、暂停、反向拖动、清空和导出；导出的 PNG 文件为 1920×448 像素。手机模拟页面中两种方向完整显示，横向拖动及暂停亦通过。未在实体手机测试。
