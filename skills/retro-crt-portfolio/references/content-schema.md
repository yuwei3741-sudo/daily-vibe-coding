# Content configuration

The deployable site is the copied starter directory. All content is in `content.js`; paths are relative to the site root. Use UTF-8 and human-readable categories. The default neutral demo contains eight channels (brand, apparel, editorial, key visual, posters, character, exhibition and spatial design).

```js
window.PORTFOLIO = {
  title: "DESIGN ARCHIVE",
  subtitle: "INTERACTIVE PORTFOLIO",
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
          title: "Project A",
          subtitle: "Identity and packaging",
          cover: "media/project-a-cover.webp",
          images: [
            "media/project-a-page-01.webp",
            "media/project-a-page-02.webp"
          ]
        }
      ]
    }
  ],
  tracks: []
};
```

- Each channel has at least one project. Its first project cover becomes the default TV and disc cover; each project has its own ordered image list. Eight channels are a good physical-rack density; a different count is supported. For more channels, adjust rack width and guide layout for readability.
- Prefer local WebP, AVIF, PNG, JPG or SVG. Make a low-resolution cover distinct from detail images; keep artwork unmodified when it is the deliverable under review. Use aspect ratios deliberately and retain full uncropped images in the reader. A failed image uses a neutral background instead of a broken external link.
- The guide is the fast route for hiring reviewers. Do not make the room the only way to reach projects.
- Set `pdf` to a local file path only for a user-approved public PDF. It is not rendered inline or requested on initial load. Do not include a private résumé or portfolio download in a general Skill.
- An optional track is `{title, artist, src, color}` with a local user-authorized audio file. Do not fetch copyrighted tracks. If empty, the cassette player reads NO TAPE and playback is disabled. SFX are independent, short interface clicks.
- No database, credentials, analytics, or required third-party runtime.

## Run and install

Copy the starter into a fresh folder, edit `content.js`, and run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`. Deploy the same folder to an approved static web host. For GitHub Pages, paths must remain relative and the published source must contain `index.html`. Do not turn on public hosting for private work without user approval.
