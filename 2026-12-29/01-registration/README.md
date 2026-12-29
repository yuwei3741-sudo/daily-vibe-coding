# 套色 · Registration

一张有实体错版感的四色潮汐版画。两尾鱼从潮水回旋向红日，层叠的细鳞、弧线和纸纤维由代码直接绘成。青（C）、品红（M）、黄（Y）、黑（K）分别成为真实可移动的独立印版：不是在整张图上套一个 RGB 色偏滤镜，而是逐版改变网点的位置，油墨以乘法混色叠印。

## 体验

- 双击 `index.html` 即可离线打开，全部插画与纸张纹理由浏览器生成；无外部请求、无音频、无第三方运行时依赖。
- 选择一块右侧（手机竖屏时在下方）的色版，按住纸面拖动。四角套准十字与对应印版一起移动；接近纸张基准十字时会自然吸附。
- 轻微保留错位可以获得另一张版画；也可以将四色依次套准。右侧圆形复位按钮重新制造一组错版，下载按钮保存当前完整印面为 PNG。
- 键盘：纸面获得焦点后，方向键微调选中的印版，Shift + 方向键大幅微调，1–4 选择 C/M/Y/K，Enter 或空格令当前印版套准。双击印版色标或纸面同样可套准。
- 未主动拖动时印面保持静止，减少不必要的渲染；系统的减少动态效果偏好会关闭复位的过渡动画。

## 设计机制与原创性

本项目参考 [Paper Shaders 的 CMYK halftone shader](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/packages/shaders/src/shaders/halftone-cmyk.ts)（commit `6a745ab08e96aadab785e52923bab84d41a5f9fe`）中 15°／75°／0°／45° 四色网角、按网点中心采样和乘法叠印的机制。本作品未复制上游示例图片、组件或着色器代码；改为独立 Canvas2D 网格采样与四张真实移动的油墨画布，以原创新绘的潮汐鱼纹构成版画。上游许可为 [Apache License 2.0](https://github.com/paper-design/shaders/blob/6a745ab08e96aadab785e52923bab84d41a5f9fe/LICENSE)，一并保留原 `LICENSE` 和 `NOTICE`（`PAPER-SHADERS-LICENSE.txt`、`PAPER-SHADERS-NOTICE.txt`）。

## 本地运行

无需安装。也可使用任意静态服务器，例如 `python -m http.server 8000`，在浏览器打开 `http://localhost:8000/`。

## 实际使用画面

以下图片均为同一版本的真实浏览器运行画面，并非设计稿。

| 错版初始印样 | 四色完成套准 |
| --- | --- |
| ![](screenshots/01-misregistered.jpg) | ![](screenshots/02-registered.jpg) |

| 手机竖屏（390×780 模拟视口） | 手机横屏（780×390 模拟视口） |
| --- | --- |
| ![](screenshots/03-mobile.jpg) | ![](screenshots/04-landscape.jpg) |

已在 1363×936 桌面实际浏览器验证三个独立印版逐一拖动、吸附套准、复位和 850×1100 PNG 文件下载；在 390×780 手机模拟视口完成全部三层拖动套准，并检查 780×390 横屏版面。物理手机未实测。
