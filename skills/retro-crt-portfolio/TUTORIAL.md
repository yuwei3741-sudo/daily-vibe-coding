# Retro CRT Portfolio · 从下载到发布

> 这是一个可以直接安装的 Codex Skill，也是一套不依赖后端的互动作品集网页模板。两种使用方式独立：如果你只想做网站，甚至不必安装 Codex；如果希望 AI 按同一套设计语言帮你制作，则安装 Skill。

**开始前：** [下载完整 ZIP](../retro-crt-portfolio.zip) → 解压 → 选择下面的 A 或 B 路线。

| 路线 | 适合谁 | 结果 |
|---|---|---|
| A · Codex Skill | 想用自然语言生成、修改作品集的设计师 | Codex 读取设计规范和模板，创建自己的项目 |
| B · 静态模板 | 想手动改代码、快速上线的人 | 直接编辑 HTML/CSS/JS 和内容配置 |

## 01 / 安装 Skill（Codex）

### Windows

1. 解压 ZIP，你会得到 `retro-crt-portfolio` 文件夹。
2. 打开文件资源管理器，在地址栏输入 `%USERPROFILE%\.agents\skills`。如果文件夹不存在，先创建它。
3. 把**整个** `retro-crt-portfolio` 文件夹放进去。最终目录应类似：

```text
%USERPROFILE%\.agents\skills\
└── retro-crt-portfolio\
    ├── SKILL.md
    ├── agents\openai.yaml
    ├── assets\starter\
    ├── references\
    └── TUTORIAL.md
```

只放 `SKILL.md` 不够。它引用的资源文件应当保留完整。Windows 用户也可以在解压目录打开 PowerShell：

```powershell
$dest = Join-Path $HOME ".agents\skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item -Recurse ".\retro-crt-portfolio" $dest
```

如果该技能已经安装，建议先把旧版本移到 skills 目录之外再复制新版本，以免两个同名技能同时出现。

### macOS / Linux

在解压目录打开终端：

```bash
mkdir -p ~/.agents/skills
cp -R retro-crt-portfolio ~/.agents/skills/
```

### 只在指定项目使用

如果你不希望它出现在所有项目里，把完整文件夹放在目标仓库根目录下的 `.agents/skills/retro-crt-portfolio/`。不要在同一个范围重复安装多份。

### 启用与验证

- **ChatGPT 桌面版 / Codex 工作区**：打开本地项目，在技能列表中确认 Retro CRT Portfolio 已出现；在提示词输入框通过 `@` 选择技能（不同版本的界面可能略有差异）。
- **Codex CLI / IDE 扩展**：使用 `/skills` 查看技能，或通过 `$retro-crt-portfolio` 显式调用。
- 若没有出现，检查目录中的 `SKILL.md` 是否就位，确保运行 Codex 的计算机正是安装技能的计算机，再重新打开 Codex。

注意：在 GitHub 上下载 Skill 并不等于安装到了 ChatGPT 网页版，也不需要 OpenAI API Key。详情见 [OpenAI 官方 Skill 文档](https://learn.chatgpt.com/docs/build-skills)。

## 02 / 用自然语言生成作品集

先准备自己的项目文件夹。例如：

```text
my-portfolio-input/
├── brand/
│   ├── cover.webp
│   ├── 01.webp
│   └── 02.webp
├── posters/
│   ├── cover.webp
│   ├── 01.webp
│   └── 02.webp
└── public-portfolio.pdf  （可选）
```

### 提示词 A：直接生成

在 Codex 打开包含这些素材的工作目录，选择 Skill，输入：

```text
使用 retro-crt-portfolio Skill，为这些素材建立一个新的复古电视作品集。
将作品按现有文件夹分为频道，每个频道用对应的光盘作为入口。
保留原始图片，不修改作品内容。电视、光盘、节目单和大图阅读均可交互。
手机保持横向布局，优先让主页快速加载。
先在新目录生成并启动本地预览，不覆盖原有文件。
```

### 提示词 B：改变视觉主题

```text
使用复古电视作品集 Skill，将展厅改为暖灰色的 90 年代器材工作室。
保留可点击的电视、光盘收藏架和节目单。
光盘名称使用我的项目类型，去掉多余文字。不改变上传图片。
保持用户可以从节目单直接进入每个项目。
```

### 提示词 C：准备求职分享

```text
请检查这套作品集的手机横屏、每个频道、图片加载、返回操作和 PDF 下载。
只将我明确授权的公开作品放入部署目录，移除私人资料、无授权音乐和测试文件。
生成一个独立的静态发布目录，供我确认后部署。
```

Codex 生成后，你应该可以看到新的工作目录、素材配置和运行入口，而不是只有一份描述性的 Markdown。

## 03 / 展厅操作说明

![操作入口示意：电视、节目单、光盘架、项目书脊](docs/interaction-map.svg)

这张图是操作位置示意，设备房间使用随附模板的原创 SVG，文字和标号仅用于教程，不会出现在作品集输出里。

| 区域 | 怎么用 |
|---|---|
| 01 · 电视屏幕 | 点击进入当前频道，初始状态可打开节目单。 |
| 02 · 光盘书脊 | 点击某个项目的书脊，打开路径对应的光盘盒。 |
| 03 · 光盘收藏架 | 左右切换、滑动或滚轮浏览；选中后查看光盘，再放入电视。 |
| 04 · 节目单 | 快速进入指定的品牌、海报等频道，不需要依次放盘。 |
| 05 · 电台 | 配置授权音频后才能播放。默认显示 NO TAPE，保持静音。 |
| 06 · 项目阅读页 | 点击缩略图查看作品，向下滚动看全部页面，点击大图放大。 |
| 返回 / 帮助 | 在展厅内返回、关闭大图或浏览帮助；桌面可使用 Esc 和方向键。 |

## 04 / 不用 Codex，直接改内容（静态模板）

### 复制并运行

从 Skill 目录找到 `assets/starter/`，**复制里面的所有内容**到一个新的项目文件夹，例如 `my-portfolio`：

```text
my-portfolio/
├── index.html          # 外层入口、手机横屏适配
├── experience.html     # 交互展厅
├── style.css           # 材质、布局、动画
├── app.js              # 光盘、频道与项目交互
├── content.js          # 项目内容和可选项
└── media/              # 本地素材
```

用 PowerShell / 终端进入项目目录并启动本地静态服务器：

```bash
python -m http.server 8000
```

Windows 如果没有 `python` 命令，可以尝试 `py -m http.server 8000`。浏览器访问 **http://localhost:8000/**。按 Ctrl+C 停止服务器。不要只双击 HTML 文件；通过 HTTP 访问可保证各资源和同源 iframe 的正常加载。模板不依赖 npm、Node 构建、账户登录或外部 API。

### 替换作品和类别

打开 `content.js`。默认的八个频道和中性几何图只是可运行示例。先把真实图片复制进 `media/`，然后将整个原配置替换成如下结构（文件名必须对应你自己的已授权素材）：

```js
window.PORTFOLIO = {
  title: "MY DESIGN ARCHIVE",
  subtitle: "SELECTED PROJECTS",
  language: "zh-CN",
  pdf: null,
  channels: [
    {
      id: "brand",
      title: "品牌设计",
      en: "Brand identity",
      color: "#b34e35",
      projects: [
        {
          title: "品牌项目 A",
          subtitle: "视觉识别与包装",
          cover: "media/brand-cover.webp",
          images: [
            "media/brand-01.webp",
            "media/brand-02.webp"
          ]
        }
      ]
    },
    {
      id: "posters",
      title: "海报设计",
      en: "Posters",
      color: "#2f6969",
      projects: [
        {
          title: "海报项目 B",
          subtitle: "系列作品",
          cover: "media/poster-cover.webp",
          images: [
            "media/poster-01.webp"
          ]
        }
      ]
    }
  ],
  tracks: []
};
```

- 一个 `channel` = 一张光盘及一个频道；允许按需要新增、删除或重新排序。
- 一个 `project` = 一个具体项目，可以在同一个频道内添加多个项目。
- `cover` 是项目封面，`images` 是完整展示页的顺序。建议准备较小的 WebP 封面、清晰的详情图片。
- 删除不再使用的示例图，确保最终文件夹只留下必要的公开素材。不要引用本机绝对路径。
- `color` 是预留的品牌配色字段，当前基础模板的设备主题由 `style.css` 控制；定制渲染时可将它应用到具体频道。

![示例作品封面，仅为原创中性几何演示](assets/starter/media/sample-01-a.svg)

### 添加 PDF 下载（可选）

把自己已允许公开的 PDF 放入 `media/`，把配置中的：

```js
pdf: null,
```

改为：

```js
pdf: "media/portfolio.pdf",
```

配置同源 PDF 路径后会显示相应入口，需确认文件确实存在并能下载。请勿把身份证明、毕业证或未经同意的私人简历放入通用模板。

### 添加自己的电台音频（可选）

仅使用拥有公开网络播放权、且实际已经提供给你的本地音频文件。将 `tracks: []` 改成：

```js
tracks: [
  {
    title: "我的授权音轨",
    artist: "创作者",
    src: "media/authorized-track.m4a",
    color: "#7d9e9e"
  }
]
```

如果没有合法可分享的音频，就保持空数组；播放器默认静音，不会从网络自动寻找歌曲。浏览器通常要求用户先点击播放才会出声。

## 05 / 更换展厅视觉

默认展厅是原创 SVG 场景，避免依赖大体积照片。

| 修改目标 | 文件 / 位置 |
|---|---|
| 电视房间、背景、家具 | `media/room.svg` 中的场景几何，或经授权的替换图片 |
| 电视画面位置 | `style.css` 的 `.screen`：左、上、宽、高百分比 |
| 书脊与光盘入口 | `.spines`、`.spine` |
| 透视光盘架 | `.case` 与 `app.js` 中的 `openArchive()`、`pose()` |
| CRT 扫描线与轻微花屏 | `.screen:before`、`.glitch`、`tune` |
| 移动端横屏 | `index.html` 的 `layout()`，使用真正横向的 iframe |
| 项目结构与详情入口 | `content.js` 与 `openChannel()`、`openReader()` |

不要只把屏幕或光盘变成无法点击的截图。建议每改一项，就运行页面，检查电视屏幕边缘与房间是否对齐，按钮是否仍然可点击。更深入的造型及性能要求见 [设计系统](references/design-system.md)。

## 06 / 免费部署到 GitHub Pages

以下是公开静态站点的常用流程，发布前必须确认其中的作品和媒体允许公开：

1. 新建独立 GitHub 仓库。免费 GitHub Pages 可使用 public 仓库。
2. 将**项目目录内容**上传到仓库根目录，使根目录直接包含 `index.html`、`experience.html`、`content.js` 和 `media/`，不是整个 Skill ZIP。可在根目录创建空的 `.nojekyll` 文件来跳过 Jekyll。
3. 进入该仓库的 **Settings → Pages**；将发布源设为分支发布，选你实际提交的默认分支与根目录。保存设置，等待构建完成。
4. 打开 Pages 显示的网址。一般形如 `https://<username>.github.io/<repo>/`。不要预先猜测已部署成功的地址，以页面显示的链接为准。
5. 使用未登录的浏览器和手机确认主页、所有频道、图片、可选 PDF 及交互可用。确认网络速度后，再发给 HR 或其他浏览者。

官方参考：[创建 GitHub Pages 站点](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[设置发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。如果不想公开素材，请勿使用公开仓库作为部署方式。

## 07 / 发布前检查清单

- [ ] 所有项目标题与类别都是实际提供的，而不是模板中的虚构项目。
- [ ] 电视、书脊、收藏架、节目单和作品阅读页均可进入。
- [ ] 大图能打开、滚动和关闭，返回路径不会卡死。
- [ ] 手机竖持自动显示横向画面，横持不会二次旋转，控件不被裁切。
- [ ] 低速网络时先显示入口与封面，详情图再按需加载。
- [ ] PDF、音频实际存在且确实允许公开；隐私文件及嵌入的个人数据全部清理。
- [ ] 公开部署无登录要求，并且已用陌生访问者视角验证。

## 08 / 常见问题

| 问题 | 如何检查 |
|---|---|
| Codex 找不到 Skill | 检查 `.agents/skills/retro-crt-portfolio/SKILL.md` 的完整路径；确认本机与 Codex 运行环境一致，重新打开技能列表或重启。 |
| 打开页面全黑或空白 | 确认本地 HTTP 服务正在运行，`index.html` 同目录存在 `experience.html`、CSS 和 JS。打开开发者工具查看报错。 |
| 项目图显示空白 | 检查 `content.js` 中的相对路径、图片扩展名与大小写是否完全匹配 `media/` 中实际文件。 |
| 电视画面偏移 | 对照背景的屏幕位置，修改 `.screen` 的四个百分比，避免只在固定像素尺寸测试。 |
| 电台没声音 | 默认没有任何曲目。确认已添加经授权的本地音频、浏览器支持格式，并点击播放。 |
| 手机横屏按钮很小 | 保持有效的 landscape viewport，按设备尺寸调整 `style.css` 中的移动端点击区域，而不是重做竖屏。 |
| GitHub 链接 404 | 检查 Pages 发布源、构建状态及入口文件是否位于所选目录根部。 |
| 网站还是以前的样子 | 刷新或重新打开浏览器，确认部署的是最新提交、不是旧版本目录。 |

---

这套 Skill 的基础设计采用可替换的中性示例，无个人作品、私人素材、作品集 PDF、第三方商业录音或网络追踪。它提供交互结构和可运行代码，而不是一份绑定某个作者个人身份的网站。
