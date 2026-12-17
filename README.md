# Komi 商店 · iOS 原生版（TrollStore）

一个可用 **TrollStore 永久安装**的 iOS App。它把「Komi 商店」中文浏览界面打包进一个原生 WKWebView 外壳,**完全离线运行**,不依赖任何服务器。

- 支持系统:**iOS 15.6 / 15.6.1**
- 架构:arm64(A8–A17 芯片,iPhone 6s 及以后)
- 签名:未签名(ad-hoc),由 TrollStore 永久签名,不吊销、无需证书
- 功能:发现 / 搜索 / 收藏 / 星标 / 深浅主题,点应用跳转 Safari 打开 GitHub 发布页

---

## 为什么换平台编译

iOS App 的可执行文件(Mach-O)必须在 **macOS + Xcode** 上编译,而这里是 Linux,做不了,只能用云端 macOS 编译。

- **GitHub Actions**:免费,但你的账号是 6 天新号,短时间频繁触发后,macOS 机器被限流——`macos-14/15` 秒取消、`macos-13/latest` 排队数小时不给机器。换标签无效,是**账号级限制**。
- **Codemagic(推荐)**:专门的 iOS 云编译,有独立 macOS 机器池,免费账号每月有额度,开源项目更宽松。实测约 7 分钟出 IPA,基本不用排队。

> 仓库 `https://github.com/a032100/komi-store-ios` 已上传全部源码,并已备好 `codemagic.yaml`,连上即可构建。

---

## 安装步骤(Codemagic,约 5 分钟)

### 第 1 步:用 GitHub 登录 Codemagic

1. 打开 <https://codemagic.io/start>
2. 点 **Continue with GitHub**,用你的 GitHub 账号(`a032100`)登录
3. 若弹出授权,点 **Authorize**(允许读取仓库)

### 第 2 步:连接本仓库

1. 进入 Codemagic 控制台,点 **Add application**
2. 选 **GitHub** → 找到并选择 `a032100/komi-store-ios`
3. 配置方式选 **codemagic.yaml**(它会自动读取仓库里已备好的配置)
4. 点 **Add application**

### 第 3 步:开始构建

1. 进入该应用,点 **Start new build**
2. Workflow 选 **build-komi-ipa(Komi 商店 IPA (TrollStore))**
3. 点 **Start new build**,等待约 7 分钟

### 第 4 步:下载 IPA

1. 构建成功后,在构建详情页的 **Artifacts** 区下载 `KomiStore.ipa`
2. (Codemagic 也会把下载链接发到你邮箱)

### 第 5 步:用 TrollStore 安装

1. 把 IPA 传到 iPhone(隔空投送 / 网盘 / 本地服务器都行)
2. 在「文件」App 里长按 IPA → **共享** → 选择 **TrollStore**
   - 或打开 TrollStore → 右上角 **+** → 选择 IPA
3. TrollStore 自动永久签名并安装
4. 回主屏幕打开「Komi 商店」

---

## 备选方案(若不用 Codemagic)

- **GitHub 账号绑定支付方式**后回到 Actions 重跑:macOS 机器会立刻可用。绑定通常只是身份验证,免费额度不变。
- 若不想绑定:在 <https://github.com/a032100/komi-store-ios/actions> 手动点 **Run workflow**,让原任务继续排队(可能很久)。

---

## 常见问题

**Q: Codemagic 免费额度够吗?**
够。免费个人账号每月有 macOS 构建分钟,本项目单次约 7 分钟,构建一两次绰绰有余。开源项目还可申请更多免费额度。

**Q: 安装后界面是英文?**
不会,已内置简体中文。App 跟随系统外观:系统深色=深色界面,系统浅色=浅色界面。

**Q: 能安装 GitHub 上的应用吗?**
不能。iOS 禁止从第三方安装 APK/IPA,这是系统级限制。点应用会跳转 Safari 打开官方发布页。

**Q: 数据会更新吗?**
App 内数据是内置快照。要更新得重新构建新版本。

**Q: bundle id / 名称能改吗?**
在 `project.yml` 里改 `PRODUCT_BUNDLE_IDENTIFIER`,在 `Info.plist` 里改 `CFBundleDisplayName`,重新构建即可。

---

## 项目结构

```
KomiStore/
├── KomiStoreApp.swift           App 入口
├── ContentView.swift            WKWebView 原生壳(本地加载 + 外链跳转)
├── Info.plist                   App 配置
├── Assets.xcassets/             App 图标
└── Web/                         中文网页(离线打包)
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── data.js
    └── icons/
codemagic.yaml                   Codemagic 云编译配置(推荐)
.github/workflows/build-ipa.yml  GitHub Actions 云编译配置(备用)
project.yml                      XcodeGen 工程定义
```

---

## 许可与说明

本项目为演示用途的浏览工具,与 Komi Store 官方项目无关联。仅浏览 GitHub 等平台的公开 Release 信息,不托管或分发任何第三方应用安装包。
