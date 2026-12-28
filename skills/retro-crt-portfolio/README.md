# Retro CRT Portfolio · 复古电视作品集 Skill

一套可复用的创意作品集 Codex Skill，将项目变成可探索的复古电视、光盘收藏架与实体媒介展厅。独立于任何人的个人网站，不包含真实个人资料、作品集 PDF、联系方式、私人图片或商业录音。

![Original neutral equipment room](assets/starter/media/room.svg)

## 包含什么

- **`SKILL.md`**：交互布局、设计语言、素材替换、弱网和移动端适配的工作指引。
- **`assets/starter/`**：可直接运行的静态模板，复古 CRT 电视、实体书脊、透视光盘收藏架、开盒放碟、频道节目单、作品阅读与放大，以及可选磁带电台。
- **`content.js`**：唯一的内容配置入口，提供八个中性示例频道和原创几何样图。
- **`references/`**：项目数据结构、更多交互设计及交付测试指南。

## 使用

**[完整图文教程 TUTORIAL.md](TUTORIAL.md)**：Windows / macOS 安装、Codex 调用提示词、手动修改素材、添加授权音频/PDF、手机横屏、GitHub Pages 发布及常见问题。

**[下载完整 Skill ZIP](../retro-crt-portfolio.zip)**，解压后保留 `retro-crt-portfolio` 文件夹。ZIP 与下方源代码相同。

把本目录完整复制到 Codex 可识别的 skills 目录（用户级 `~/.agents/skills/retro-crt-portfolio/`，或项目级 `.agents/skills/retro-crt-portfolio/`），保持 `SKILL.md` 和资源目录结构。重新打开或刷新技能列表后，在 Codex CLI / IDE 中用 `$` 调用；ChatGPT 桌面版可通过 `@` 选择技能。

```text
$retro-crt-portfolio
使用我提供的项目文件生成一个复古电视作品集。
保留光盘收藏架和手机自动横屏，图片用我的真实素材。
```

也可以不使用 Codex，直接打开模板：

```bash
cd assets/starter
python -m http.server 8000
```

访问 `http://localhost:8000/`。在 `content.js` 替换项目名称与素材路径，复制自己的授权作品到 `media/`，删去不使用的示例。PDF 与音频是可选项，默认没有任何个人文件或歌曲。

## 操作

1. 点击书脊或收藏架的光盘，打开光盘盒，再放入电视。
2. 点击电视屏幕看对应作品，或者用右上角节目单快速进入。
3. 作品详情可以连续滚动浏览、点击大图查看。
4. 手机上的页面按横向布局运行，竖持手机时自动横向显示。
5. 电台只读取自己配置且允许公开分享的本地音频。

## 示例图

![Neutral artwork sample](assets/starter/media/sample-01-a.svg)

模板图形、设备场景与示例均为本次制作的原创通用素材，不是原作者的真实客户项目或个人信息。无第三方字体、录音、脚本 CDN 或接口。

---

An installable Codex Skill + self-contained static portfolio starter inspired by tactile CRT interfaces. Copy the skill directory as a whole; use the sample content or replace it with your own authorized assets. The original personal portfolio is not modified or included.
