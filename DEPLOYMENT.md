# دليل النشر والاستخدام - CodeQuest

## 📱 النشر على Netlify

### الخطوات:

1. **تحضير المشروع:**
   ```bash
   npm install
   npm run build
   ```

2. **النشر عبر Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

3. **النشر عبر GitHub (موصى به):**
   - ارفع المشروع إلى GitHub
   - اذهب إلى [Netlify Dashboard](https://app.netlify.com)
   - اختر "New site from Git"
   - اختر repository المشروع
   - الإعدادات ستُطبق تلقائياً من `netlify.toml`

### الإعدادات التلقائية:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Redirects:** موجودة في `netlify.toml`
- **Headers:** موجودة في `netlify.toml`

---

## 📲 استخدام التطبيق في Android WebView

### كود Java/Kotlin للـ WebView:

```java
// في ملف Activity أو Fragment

import android.webkit.WebView;
import android.webkit.WebSettings;
import android.webkit.WebViewClient;

public class MainActivity extends AppCompatActivity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webview);
        
        // إعدادات WebView
        WebSettings webSettings = webView.getSettings();
        
        // تفعيل JavaScript (مطلوب للتطبيق)
        webSettings.setJavaScriptEnabled(true);
        
        // تفعيل DOM Storage (مطلوب للـ localStorage)
        webSettings.setDomStorageEnabled(true);
        
        // تفعيل Database Storage
        webSettings.setDatabaseEnabled(true);
        
        // تفعيل التكبير
        webSettings.setSupportZoom(true);
        webSettings.setBuiltInZoomControls(true);
        webSettings.setDisplayZoomControls(false);
        
        // تحسينات الأداء
        webSettings.setCacheMode(WebSettings.LOAD_DEFAULT);
        webSettings.setRenderPriority(WebSettings.RenderPriority.HIGH);
        
        // دعم الملفات المحلية (إذا كنت تستخدم ملفات محلية)
        webSettings.setAllowFileAccess(true);
        webSettings.setAllowContentAccess(true);
        
        // WebViewClient للتحكم في التنقل
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                view.loadUrl(url);
                return true;
            }
        });
        
        // تحميل التطبيق من URL (بعد النشر على Netlify)
        webView.loadUrl("https://your-app.netlify.app");
        
        // أو تحميل من ملفات محلية (assets)
        // webView.loadUrl("file:///android_asset/index.html");
    }
    
    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
```

### في ملف `AndroidManifest.xml`:

```xml
<!-- إضافة صلاحيات الإنترنت -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

<!-- داخل <application> -->
<application
    android:usesCleartextTraffic="true"
    ...>
    
    <!-- تفعيل Hardware Acceleration للأداء الأفضل -->
    <activity
        android:name=".MainActivity"
        android:hardwareAccelerated="true"
        ...>
    </activity>
</application>
```

### في ملف `build.gradle` (Module):

```gradle
dependencies {
    // إضافة AndroidX WebView
    implementation 'androidx.webkit:webkit:1.8.0'
}
```

---

## 🍎 استخدام التطبيق في iOS (Swift)

### كود Swift للـ WKWebView:

```swift
import UIKit
import WebKit

class ViewController: UIViewController, WKNavigationDelegate {
    
    var webView: WKWebView!
    
    override func loadView() {
        // إعداد WebView
        let webConfiguration = WKWebViewConfiguration()
        
        // تفعيل JavaScript
        webConfiguration.preferences.javaScriptEnabled = true
        
        // تفعيل inline media playback
        webConfiguration.allowsInlineMediaPlayback = true
        
        webView = WKWebView(frame: .zero, configuration: webConfiguration)
        webView.navigationDelegate = self
        
        view = webView
    }
    
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // تحميل التطبيق
        let url = URL(string: "https://your-app.netlify.app")!
        let request = URLRequest(url: url)
        webView.load(request)
        
        // أو تحميل من ملفات محلية
        // if let url = Bundle.main.url(forResource: "index", withExtension: "html") {
        //     webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        // }
    }
    
    // دعم زر الرجوع
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // يمكنك إضافة كود هنا بعد تحميل الصفحة
    }
}
```

### في ملف `Info.plist`:

```xml
<!-- السماح بتحميل HTTP (للتطوير فقط، استخدم HTTPS في الإنتاج) -->
<key>NSAppTransportSecurity</key>
<dict>
    <key>NSAllowsArbitraryLoads</key>
    <true/>
</dict>
```

---

## ⚙️ المميزات المتوفرة للموبايل

✅ **Mobile-First Design:**
- تصميم متجاوب يعمل على جميع الأحجام
- أزرار بحجم مناسب للمس (44x44px minimum)
- Font size محسن لمنع التكبير التلقائي

✅ **Touch Optimizations:**
- إيقاف tap highlight
- منع text selection غير المرغوب
- دعم smooth scrolling

✅ **PWA Support:**
- يمكن تثبيت التطبيق على الشاشة الرئيسية
- Manifest.json متوفر
- Offline-ready (مع Service Worker)

✅ **WebView Compatibility:**
- JavaScript enabled بشكل كامل
- localStorage & sessionStorage يعمل
- متوافق مع Android & iOS WebView

---

## 🔧 استكشاف الأخطاء

### إذا لم يعمل JavaScript:
```java
// Android: تأكد من تفعيل JavaScript
webSettings.setJavaScriptEnabled(true);
```

### إذا لم يعمل localStorage:
```java
// Android: تأكد من تفعيل DOM Storage
webSettings.setDomStorageEnabled(true);
```

### إذا كانت الخطوط لا تظهر:
```xml
<!-- Android Manifest: تأكد من إضافة -->
<uses-permission android:name="android.permission.INTERNET" />
```

---

## 📞 الدعم

للدعم والاستفسارات، تواصل مع المطور:
**@rulerhmod**

---

## 📄 الترخيص

هذا المشروع من تطوير: @rulerhmod
