# Komi 商店 · iOS 原生版（TrollStore）

一个可用 **TrollStore 永久安装**的 iOS App。它把「Komi 商店」中文浏览界面打包进一个原生 WKWebView 外壳,**完全离线运行**,不依赖任何服务器。

- 支持系统:**iOS 15.6 / 15.6.1**(你的系统正好支持 TrollStore)
- 架构:arm64(所有 A8–A17 芯片,iPhone 6s 及以后)
- 签名:未签名(ad-hoc),由 TrollStore 永久签名,不吊销、无需证书
- 功能:发现 / 搜索 / 收藏 / 星标 / 深浅主题,点应用跳转 Safari 打开 GitHub 发布页

---

## 为什么需要"云端编译"?

iOS App 的可执行文件(Mach-O)必须在 **macOS + Xcode** 上编译,这台机器是 Linux,做不了。

解决办法是用 **GitHub Actions 免费的 macOS 云主机**来编译。你只需要有一个 GitHub 账号(免费),把项目传上去,点一下按钮,几分钟后就能下载到编译好的 IPA。全程不需要 Mac、不需要 Xcode、不需要付费开发者账号。

---

## 安装步骤(约 5 分钟)

### 第 1 步:创建 GitHub 仓库并上传项目

1. 打开 <https://github.com/new>
2. Repository name 随便填,例如 `komi-store-ios`
3. 选择 **Public**(公开仓库才能免费用 Actions 额度)
4. 勾选 **Add a README file**,然后点 **Create repository**
5. 进入新仓库,点 **Add file → Upload files**,把本 ZIP 里的**全部文件和文件夹**拖进去上传,然后 **Commit changes**

> 上传后目录结构应大致为:
> ```
> .github/workflows/build-ipa.yml
> KomiStore/            (Swift 源码 + Web 网页 + 图标)
> project.yml
> README.md
> ```

### 第 2 步:触发编译

1. 在仓库页面顶部点 **Actions** 标签
2. 左侧点 **「编译 Komi 商店 IPA (TrollStore)」**
3. 右侧点 **Run workflow** → 再点绿色的 **Run workflow**
4. 等待 2–5 分钟,任务完成后会显示绿色对勾 ✅

### 第 3 步:下载 IPA

1. 点进这次运行记录
2. 页面底部 **Artifacts** 区域,下载 **KomiStore-TrollStore-IPA**(是个 zip)
3. 解压 zip,得到 `KomiStore-TrollStore.ipa`

### 第 4 步:用 TrollStore 安装

1. 把 IPA 传到 iPhone(隔空投送 / 网盘 / 本地服务器都行)
2. 在「文件」App 里长按 IPA → **共享** → 选择 **TrollStore**
   - 或者打开 TrollStore → 右上角 **+** → 选择 IPA
3. TrollStore 会自动永久签名并安装
4. 回到主屏幕,打开「Komi 商店」

> 如果提示企业证书/描述文件,去 **设置 → 通用 → VPN 与设备管理** 信任一下即可(通常 TrollStore 装的不需要)。

---

## 常见问题

**Q: Actions 报错怎么办?**
点开红色失败步骤看日志。最常见是 Xcode 版本问题——本配置用 `macos-15` 自带的 Xcode,一般无需改动。若 `xcode-select` 找不到 Xcode,可在 workflow 里把"选择 Xcode"一步改为 `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`。

**Q: 安装后界面是英文?**
不会,已内置简体中文。App 跟随系统外观:系统深色=深色界面,系统浅色=浅色界面。

**Q: 能安装 GitHub 上的应用吗?**
不能。iOS 系统禁止从第三方安装 APK/IPA,这是系统级限制。App 里点应用会跳转 Safari 打开官方发布页。

**Q: 数据会更新吗?**
App 内数据是内置快照。要更新数据得重新编译一个新版本。

**Q: bundle id / 名称能改吗?**
在 `project.yml` 里改 `PRODUCT_BUNDLE_IDENTIFIER`,在 `Info.plist` 里改 `CFBundleDisplayName`,然后重新触发编译即可。

---

## 项目结构

```
KomiStore/
├── KomiStoreApp.swift         App 入口
├── ContentView.swift          WKWebView 原生壳(本地加载 + 外链跳转)
├── Info.plist                 App 配置(名称/方向/状态栏)
├── Assets.xcassets/           App 图标
└── Web/                       中文网页(离线打包)
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── data.js
    └── icons/
.github/workflows/build-ipa.yml 云端编译配置
project.yml                    XcodeGen 工程定义
```

---

## 许可与说明

本项目为演示用途的浏览工具,与 Komi Store 官方项目无关联。仅浏览 GitHub 等平台的公开 Release 信息,不托管或分发任何第三方应用安装包。
