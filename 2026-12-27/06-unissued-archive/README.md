# 废稿展 · The Unissued Archive

卷皱的纸团，藏着一张未被发行的海报。四件纸团可逐一展开为完整的图形印刷品，抛掷、碰撞然后重新发现。选用旧纸张、墨色和暖绿桌面的触感作为一个虚拟设计工作室，而不是把作品放入普通的列表页面。

## 操作
- 点击纸团：真实三维折痕逐步展开，呈现原始海报。再次点击或点击空白处复原。
- 拖拽纸团并快速松手：抛掷后会产生惯性，碰撞其他纸团或边界。
- 右下角重置；键盘数字 1–4 展开对应纸团，Esc 收回。
- 手机可直接触摸/拖动。支持无 WebGL 时的自动软件渲染（无需硬件加速）。

## 作品和技术
- 以开源项目 [item-develop/paper-crumple-demo](https://github.com/item-develop/paper-crumple-demo)（commit `f84648b001dd13becda7a629ab5398cecfe3a252`）为互动机制基础；保留 Houdini VAT 的 FBX/EXR 网格动画与 Cannon-ES 刚体惯性碰撞。原项目 Copyright (c) 2026 nagasawa (ITEM Inc.)，MIT 原始授权文本 `dist/licenses/LICENSE-PAPER-CRUMPLE.txt`。
- 重新设计几何印刷图案、用色、视角、光照、布局和响应式交互；四张原创展览海报由 `dist/src/posters.js` 生成，未使用原项目海报素材。
- 原项目使用 Three.js 和 Cannon-es，现已本地打包为 `dist/src/main-vat.bundle.js`，无需外部 CDN。第三方 MIT 授权文本附 `dist/licenses/LICENSE-THREE.txt`、`dist/licenses/LICENSE-CANNON-ES.txt`。
- **特殊创新：** 对禁用 WebGL 的设备，使用同一份真实 VAT 动画，通过自制 CPU 三角形 Z-buffer / 纹理坐标 / 平滑法线 / 方向光阴影光照预烘焙 32 帧，每份海报都有独立 WebP 动画图集，结合 Canvas 2D 重新实现交互拖拽、抛掷、碰撞及展开。不是对纸团图像进行普通的缩放替换。
- 进入 `dist` 后运行 `python -m http.server 8000`，浏览器打开 `http://localhost:8000`。可加 `?software` 强制使用软件渲染版本。直接双击 HTML 的 file:// 协议会被 ES module 资源限制。

## 验证
云端浏览器 WebGL 被禁用（GPU disabled），实际通过软件 VAT 版本看到 4 张纸团，点击展开、再点击恢复纸团、拖拽橙色纸团并看到位置改变；未在有 GPU 的真实设备验证 WebGL 路径，也未测试实体手机。低性能路径以原始 VAT 形变提前渲染、保留交互。截图为同源 CPU 渲染帧。

可选软件图集重建：安装 Node.js、Python（Pillow）、G++ 后在项目根目录运行 `sh tools/rebuild-software.sh`。保留原始 VAT 文件可复现所有帧。初始场景只需 39KB 的静态纸团图集，动态 WebP 图集自动后台载入，单张展开约 1MB。

## 运行画面

![纸团工作台](preview.webp)

![展开后的印刷海报](preview-unfold.webp)

![另一个展开状态](preview-open.webp)

![手机预览](preview-mobile.webp)

公开归档版仅移除 FBX 导出时记录的本机路径元数据，网格和后续数据逐字节保持原样。
