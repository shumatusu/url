export const siteConfig = {
  // 背景图片（PC端）
  background: "https://t.alcy.cc/moez",
  // 背景图片（手机端）
  backgroundMobile: "https://t.alcy.cc/moemp",

  // 网站标题
  title: "My Site",

  // 头像图片 URL（留空则不显示）
  avatar: "",
  // 显示名称
  name: "Your Name",
  // 个人简介（bioSource 为 "manual" 时生效）
  bio: "Personal profile description",
  // 简介模式: "manual"（手动）| "hitokoto"（一言API）
  bioSource: "manual",
  // 一言句子类型: a=动画 b=漫画 c=游戏 d=文学 e=原创 f=网络 g=其他 h=影视 i=诗词 j=网易云 k=哲学 l=抖机灵
  hitokotoType: "c",
  // 下雪特效（PC端建议开启，手机端可关闭）
  snow: true,

  // Umami 访客统计（留空则不启用）
  umami: {
    url: "",  // e.g. "https://cloud.umami.is/script.js"
    id: "",   // data-website-id
  },

  // ── 链接列表 ──────────────────────────────────
  // label: 显示名称
  // url:   跳转链接
  // icon:  以 "simple-icons:xxx" 使用 Iconify 图标，或以 "https://..." 使用自定义图标
  links: [
    { label: "Bilibili",           url: "https://bilibili.com",        icon: "simple-icons:bilibili" },
    { label: "Steam",              url: "https://steampowered.com",    icon: "simple-icons:steam" },
    { label: "NetEase Cloud Music",url: "https://music.163.com",      icon: "simple-icons:neteasecloudmusic" },
    { label: "GitHub",             url: "https://github.com",          icon: "simple-icons:github" },
    { label: "Blog",               url: "https://example.com",        icon: "simple-icons:simpleicons" },
  ],
}
