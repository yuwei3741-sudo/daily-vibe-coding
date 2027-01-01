# 翻到明天 · Tomorrow Express

![灯塔的光扫过海面](night.jpg)

## 怎么玩

1. 在列车上方按住，慢慢划过几块翻片。停住别松手，看看露出来的月亮和灯塔。
2. 松开后，其余翻片从最后触碰的位置向外翻落。再轻点一次，去看峡谷里的热气球。
3. 轻点画面或橙色按键，或按空格、回车循环三站。按 **S** 导出翻片内的画面，不带台历外壳。

<img alt="竖屏上从雪山翻向月夜的中间状态" src="turn.jpg" width="290">

## 两幅画如何共用一块翻片

在两个离屏画布上分别画出此刻和下一站。一块牌从上半面开始收窄，越过铰链后露出新画的下半面。翻动时阴影逐渐加深，到位后散开。手指附近的牌先动，剩下的按距离错开。开启减少动态效果后，松手直接换景。

- 翻片原理参考：C3B 的 [SplitFlapDisplay](https://github.com/ctresb/SplitFlapDisplay/blob/2af3297b99511dbf931ae943045707d64910ecb6/splitflap.js)。原项目以 DOM 字符牌模拟机械翻转，这里改用 Canvas 2D 切分连续风景，按手势安排各片的时序。
- [MIT 原文](https://github.com/ctresb/SplitFlapDisplay/blob/2af3297b99511dbf931ae943045707d64910ecb6/LICENSE) © 2026 C3B，全文亦保留在 [index.html](index.html)。
