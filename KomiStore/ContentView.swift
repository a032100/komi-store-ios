import SwiftUI
import UIKit
import WebKit

/// 原生 WKWebView 外壳：从 App Bundle 本地加载中文网页，完全离线可用。
/// 外部链接（GitHub Release 等）交给系统 Safari 打开。
struct ContentView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> UIViewController {
        return KomiWebViewController()
    }

    func updateUIViewController(_ uiViewController: UIViewController, context: Context) {}
}

final class KomiWebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate {

    private var webView: WKWebView!
    private var didLoad = false

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0x0e/255, green: 0x0f/255, blue: 0x13/255, alpha: 1)

        let preferences = WKWebpagePreferences()
        preferences.allowsContentJavaScript = true
        preferences.preferredContentMode = .mobile

        let config = WKWebViewConfiguration()
        config.defaultWebpagePreferences = preferences
        config.websiteDataStore = .default()   // 持久化 localStorage（收藏/主题）
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.preferences.javaScriptCanOpenWindowsAutomatically = true

        // 注入标记：网页据此跳过 Service Worker 注册（本地 file:// 无需 SW）
        let flag = WKUserScript(
            source: "window.__KOMI_NATIVE__ = true;",
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        config.userContentController.addUserScript(flag)

        webView = WKWebView(frame: .zero, configuration: config)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.isOpaque = false
        webView.backgroundColor = view.backgroundColor
        webView.scrollView.backgroundColor = view.backgroundColor
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.delaysContentTouches = false
        webView.allowsBackForwardNavigationGestures = false

        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

        loadLocalPage()
    }

    private func loadLocalPage() {
        guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web") else {
            let label = UILabel()
            label.text = "页面资源缺失"
            label.textColor = .white
            label.textAlignment = .center
            label.frame = view.bounds
            view.addSubview(label)
            return
        }
        // allowingReadAccessTo 让 CSS/JS/图片等相对路径资源可加载
        webView.loadFileURL(url, allowingReadAccessTo: Bundle.main.bundleURL)
        didLoad = true
    }

    // MARK: - WKUIDelegate — window.open / target=_blank 交给 Safari

    func webView(_ webView: WKWebView,
                 createWebViewWithConfiguration configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url {
            openExternally(url)
        }
        return nil
    }

    // MARK: - WKNavigationDelegate — 拦截外部链接

    func webView(_ webView: WKWebView,
                 decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {

        guard let url = navigationAction.request.url else {
            decisionHandler(.allow)
            return
        }

        let scheme = url.scheme?.lowercased() ?? ""

        // 本地文件、about、blob、data 允许在 WebView 内加载
        if scheme == "file" || scheme == "about" || scheme == "blob" || scheme == "data" {
            decisionHandler(.allow)
            return
        }

        // http/https：首次加载由网页自身发起的留在 WebView；用户点击的外链交给 Safari
        if scheme == "http" || scheme == "https" {
            if navigationAction.navigationType == .linkActivated {
                openExternally(url)
                decisionHandler(.cancel)
                return
            }
            decisionHandler(.allow)
            return
        }

        // tel/mailto 等交给系统
        if UIApplication.shared.canOpenURL(url) {
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
        }
        decisionHandler(.cancel)
    }

    private func openExternally(_ url: URL) {
        var comps = URLComponents(url: url, resolvingAgainstBaseURL: false)
        // 确保是标准 http(s) 外部地址
        guard let scheme = url.scheme?.lowercased(),
              scheme == "http" || scheme == "https" else {
            if UIApplication.shared.canOpenURL(url) {
                UIApplication.shared.open(url, options: [:], completionHandler: nil)
            }
            return
        }
        _ = comps
        UIApplication.shared.open(url, options: [:], completionHandler: nil)
    }

    override var prefersStatusBarHidden: Bool { false }
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }
}
