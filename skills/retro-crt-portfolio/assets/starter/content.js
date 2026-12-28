/*
 * Replace this neutral example configuration with authorized project material.
 * All example assets are original geometric samples, not real client work.
 * Local paths only; no résumé, contact details, third-party audio or tracking.
 */
window.PORTFOLIO = {
  title: "DESIGN ARCHIVE",
  subtitle: "INTERACTIVE PORTFOLIO",
  language: "zh-CN",
  pdf: null, // optional, local PDF the owner has approved for public download
  channels: [
    ["品牌设计", "Brand identity"], ["服装设计", "Apparel"],
    ["编辑设计", "Editorial"], ["主视觉", "Key visual"],
    ["海报设计", "Posters"], ["IP 形象", "Character"],
    ["展陈设计", "Exhibition"], ["空间设计", "Spatial design"]
  ].map(([title, en], i) => {
    const n = String(i+1).padStart(2,"0");
    return { id:"channel-"+n, title, en, color:["#ba4239","#2f6969","#403b75","#be5e36","#0d5c68","#263b54","#4a719a","#3f6153"][i],
      projects:[{title:"FORM STUDY "+n, subtitle:"中性示例 · Demo artwork",
        cover:"media/sample-"+n+"-a.svg",
        images:["media/sample-"+n+"-a.svg","media/sample-"+n+"-b.svg"]}] };
  }),
  tracks: [] // e.g. {title:"Your track",artist:"Licensed artist",src:"media/authorized-track.m4a",color:"#7d9e9e"}
};
