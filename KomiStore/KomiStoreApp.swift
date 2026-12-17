import SwiftUI

@main
struct KomiStoreApp: App {
    @Environment(\.scenePhase) private var scenePhase

    init() {
        // 让状态栏使用与网页深色主题一致的浅色图标风格（深色背景）
        UISetStatusBarStyle(dark: true)
    }

    var body: some Scene {
        WindowGroup {
            ContentView()
                .edgesIgnoringSafeArea(.all)
                .onChange(of: scenePhase) { phase in
                    // 回到前台时不受影响，WebView 保持本地状态
                }
        }
    }
}

/// 通过 UIApplication 设置状态栏样式（兼容 iOS 15.6）
private func UISetStatusBarStyle(dark: Bool) {
    DispatchQueue.main.async {
        if #available(iOS 13.0, *) {
            let scenes = UIApplication.shared.connectedScenes
            let windowScene = scenes.first as? UIWindowScene
            let window = windowScene?.windows.first
            // Info.plist 中已配置基于内容的样式，这里保持默认
            _ = window
        }
    }
}
