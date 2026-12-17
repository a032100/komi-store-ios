/* 精选开源 Android 应用目录,镜像自 Komi Store 的发现页。
   这是适用于 iOS 的只读网页版:可浏览、可发现,但 iOS 无法安装 APK,
   因此所有操作都跳转到项目的 GitHub Releases 页面。 */

const CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'network', label: '网络' },
  { id: 'media', label: '影音' },
  { id: 'tools', label: '工具' },
  { id: 'reading', label: '阅读' },
  { id: 'productivity', label: '效率' }
];

const APPS = [
  {
    id: 'v2rayng', owner: '2dust', repo: 'v2rayNG',
    name: 'v2rayNG', category: 'network', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 50222, forks: 6855, updatedHours: 7, version: 'v1.8.29',
    desc: 'Android 平台的 V2Ray 客户端,支持 Xray 内核与 v2fly 内核。',
    about: 'v2rayNG 是一款 Android 平台的网络代理客户端,支持 Xray 与 v2fly 内核,提供灵活的配置与丰富的协议支持。',
    topics: ['v2ray', 'xray', 'proxy', 'android'], releases: 214, size: '28.4 MB', downloads: 12000000
  },
  {
    id: 'newpipe', owner: 'TeamNewPipe', repo: 'NewPipe',
    name: 'NewPipe', category: 'media', lang: 'Java', langColor: '#b07219',
    stars: 36459, forks: 3409, updatedHours: 7, version: 'v0.27.10',
    desc: '轻量、自由的 Android 流媒体前端。',
    about: 'NewPipe 是一个自由、轻量的 Android 流媒体前端,无需 Google 服务即可在后台播放、下载视频与音频。',
    topics: ['youtube', 'streaming', 'android', 'privacy'], releases: 96, size: '12.1 MB', downloads: 8000000
  },
  {
    id: 'gkd', owner: 'gkd-kit', repo: 'gkd',
    name: 'gkd', category: 'tools', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 35492, forks: 1723, updatedHours: 21, version: 'v1.11.6',
    desc: '基于无障碍、高级选择器与订阅规则的自定义屏幕点击应用。',
    about: 'gkd 是一款基于「高级选择器 + 订阅规则 + 快照审查」的自定义屏幕点击 Android 应用,可自动跳过开屏广告等界面。',
    topics: ['accessibility', 'automation', 'android'], releases: 312, size: '9.6 MB', downloads: 3000000
  },
  {
    id: 'mihon', owner: 'mihonapp', repo: 'mihon',
    name: 'Mihon', category: 'reading', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 22180, forks: 980, updatedHours: 13, version: 'v0.17.6',
    desc: '免费开源的 Android 漫画阅读器,继承自 Tachiyomi。',
    about: 'Mihon 是 Tachiyomi 的继承者,一款免费开源的漫画阅读器,支持多种在线与本地来源。',
    topics: ['manga', 'reader', 'tachiyomi', 'android'], releases: 74, size: '18.2 MB', downloads: 2000000
  },
  {
    id: 'termux', owner: 'termux', repo: 'termux-app',
    name: 'Termux', category: 'tools', lang: 'Java', langColor: '#b07219',
    stars: 53400, forks: 4100, updatedHours: 96, version: '0.119.0-beta.2',
    desc: 'Android 终端模拟器与 Linux 环境应用。',
    about: 'Termux 是 Android 上的终端模拟器与 Linux 环境,提供一个功能完整的命令行世界。',
    topics: ['terminal', 'linux', 'shell', 'android'], releases: 58, size: '24.0 MB', downloads: 10000000
  },
  {
    id: 'shizuku', owner: 'RikkaApps', repo: 'Shizuku',
    name: 'Shizuku', category: 'tools', lang: 'Java', langColor: '#b07219',
    stars: 21700, forks: 1130, updatedHours: 48, version: 'v13.6.0',
    desc: '帮助普通应用以更高权限调用系统 API。',
    about: 'Shizuku 帮助普通应用借助 ADB 或 root 使用更高权限的系统 API,无需 root 即可实现许多高级功能。',
    topics: ['adb', 'api', 'root', 'android'], releases: 43, size: '2.8 MB', downloads: 5000000
  },
  {
    id: 'bitwarden', owner: 'bitwarden', repo: 'mobile',
    name: 'Bitwarden', category: 'productivity', lang: 'C#', langColor: '#178600',
    stars: 16200, forks: 1900, updatedHours: 30, version: 'v2025.11.1',
    desc: '开源密码管理器,安全又可靠。',
    about: 'Bitwarden 是一款开源密码管理器,支持跨平台同步、端到端加密与双因素认证。',
    topics: ['password', 'security', 'vault'], releases: 260, size: '32.5 MB', downloads: 6000000
  },
  {
    id: 'k9mail', owner: 'k9mail', repo: 'k-9',
    name: 'K-9 Mail', category: 'productivity', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 8800, forks: 1600, updatedHours: 120, version: 'v6.407',
    desc: '免费开源的 Android 邮件客户端,现已更名 Thunderbird for Android。',
    about: 'K-9 Mail 是 Android 上历史悠久的开源邮件客户端,现正式成为 Thunderbird for Android。',
    topics: ['email', 'mail', 'thunderbird'], releases: 190, size: '15.7 MB', downloads: 4000000
  },
  {
    id: 'osmand', owner: 'osmandapps', repo: 'OsmAnd',
    name: 'OsmAnd', category: 'tools', lang: 'Java', langColor: '#b07219',
    stars: 13400, forks: 2400, updatedHours: 72, version: '5.0.2',
    desc: '基于离线 OpenStreetMap 数据的地图与导航应用。',
    about: 'OsmAnd 是一款基于 OpenStreetMap 的地图与导航应用,支持完全离线的地图数据与多种导航模式。',
    topics: ['maps', 'navigation', 'offline', 'osm'], releases: 88, size: '48.0 MB', downloads: 10000000
  },
  {
    id: 'libretube', owner: 'LibreTube', repo: 'LibreTube',
    name: 'LibreTube', category: 'media', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 6800, forks: 420, updatedHours: 16, version: 'v0.14.2',
    desc: '基于 Piped API 的 YouTube 替代前端。',
    about: 'LibreTube 是基于 Piped API 的 YouTube 替代前端,注重隐私与自由,无广告、无追踪。',
    topics: ['youtube', 'piped', 'privacy', 'video'], releases: 62, size: '10.4 MB', downloads: 700000
  },
  {
    id: 'fdroid', owner: 'fdroid', repo: 'fdroidclient',
    name: 'F-Droid', category: 'tools', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 5500, forks: 1100, updatedHours: 200, version: 'v1.23.1',
    desc: '自由开源 Android 应用的目录与安装器。',
    about: 'F-Droid 是自由开源安卓应用的目录与安装器,所有应用均可审计、可复现构建。',
    topics: ['foss', 'store', 'android'], releases: 120, size: '8.9 MB', downloads: 3000000
  },
  {
    id: 'sealed', owner: 'JunkFood02', repo: 'Seal',
    name: 'Seal', category: 'media', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 5100, forks: 310, updatedHours: 40, version: 'v1.13.0',
    desc: '基于 yt-dlp 的 Material You 风格下载器。',
    about: 'Seal 是一款基于 yt-dlp 的 Material You 风格视频/音频下载器,界面简洁优雅。',
    topics: ['yt-dlp', 'download', 'video'], releases: 48, size: '7.2 MB', downloads: 900000
  },
  {
    id: 'markor', owner: 'gsantner', repo: 'markor',
    name: 'Markor', category: 'productivity', lang: 'Java', langColor: '#b07219',
    stars: 5400, forks: 480, updatedHours: 300, version: 'v2.13.1',
    desc: '完全离线的文本编辑器,支持 Markdown、Todo.txt 等。',
    about: 'Markor 是一款完全离线的文本编辑器,支持 Markdown、Todo.txt 与笔记管理。',
    topics: ['markdown', 'editor', 'notes', 'todo'], releases: 140, size: '5.1 MB', downloads: 1000000
  },
  {
    id: 'kotlin', owner: 'JetBrains', repo: 'kotlin',
    name: 'Kotlin', category: 'tools', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 98000, forks: 12700, updatedHours: 5, version: '2.2.0',
    desc: 'Kotlin 编程语言官方仓库。',
    about: 'Kotlin 是 JetBrains 开发的现代编程语言,可在 JVM、Android、Native 与 Web 上运行。',
    topics: ['kotlin', 'language', 'compiler'], releases: 320, size: '—', downloads: 0
  },
  {
    id: 'coil', owner: 'coil-kt', repo: 'coil',
    name: 'Coil', category: 'tools', lang: 'Kotlin', langColor: '#A97BFF',
    stars: 10400, forks: 720, updatedHours: 26, version: '3.2.0',
    desc: '基于 Kotlin 协程的 Android 图片加载库。',
    about: 'Coil 是基于 Kotlin 协程的 Android 图片加载库,轻量、快速且易用。',
    topics: ['image', 'android', 'kotlin'], releases: 180, size: '—', downloads: 0
  },
  {
    id: 'connectbot', owner: 'connectbot', repo: 'connectbot',
    name: 'ConnectBot', category: 'productivity', lang: 'Java', langColor: '#b07219',
    stars: 3100, forks: 720, updatedHours: 500, version: 'v1.9.11',
    desc: '开源 Android SSH 客户端。',
    about: 'ConnectBot 是 Android 上经典的开源 SSH 客户端,支持安全远程连接与端口转发。',
    topics: ['ssh', 'terminal', 'security'], releases: 60, size: '4.3 MB', downloads: 1000000
  }
];

/* 把更新小时数转换为易读的相对时间 */
function relativeTime(hours) {
  if (hours < 1) return '刚刚';
  if (hours < 24) return `${hours} 小时前`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} 天前`;
  const months = Math.round(days / 30);
  return `${months} 个月前`;
}

function compactNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'm';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}
