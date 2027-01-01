# 点水 · First Ripple

![投食后，水面上多开了一朵花](bloom.jpg)

## 怎么玩

1. 点一下空水面。金色碎屑落下，鱼会转向。
2. 按住慢慢拖一条弧线，松手。两条鱼先游到，花就提前开；即使它们还在远处，等约三秒也能看到睡莲。
3. 再点别处，趁第一朵还未合上，在池里留下几朵花。按 **S** 保存整池画面。

键盘方向键移动投食点，空格或回车在原处再投一次。开启减少动态效果后，点击直接显示花朵。

<img alt="手机竖屏构图" src="portrait.jpg" width="290">

## 从脊柱到鳞片

鱼头转向，后面的关节依次保持间距并限制弯曲角度。沿每一节的法向量展开鱼身，鳞片和斑纹就能随着躯干弯曲。水纹、荷叶、金箔和花瓣分层绘制。

- 动作机制参考：argonaut 的 [Chain.pde](https://github.com/argonautcode/animal-proc-anim/blob/cb171e8c386494a9d92dd47ea3422f84f7fbaa8d/Chain.pde) 和 [Fish.pde](https://github.com/argonautcode/animal-proc-anim/blob/cb171e8c386494a9d92dd47ea3422f84f7fbaa8d/Fish.pde)。原作使用 Processing，这里以原生 JavaScript 和 Canvas 2D 重写，加入多鱼追随、投食和开花。
- [MIT 原文](https://github.com/argonautcode/animal-proc-anim/blob/cb171e8c386494a9d92dd47ea3422f84f7fbaa8d/LICENSE) © 2024 argonaut，全文亦保留在 [index.html](index.html)。
