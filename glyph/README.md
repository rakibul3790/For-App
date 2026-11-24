# Glyph — কোড ভিউয়ার (Android)

যেকোনো কোড/টেক্সট ফাইল সুন্দরভাবে পড়ার জন্য মোবাইল অ্যাপ। শুধু পড়ার জন্য (read-only), পুরো অফলাইন।

## কী কী করে
- **Chrome / Files / My Files / Drive / Gmail থেকে সরাসরি খোলা** — ফাইলে ট্যাপ করে *Glyph* বেছে নিন (*Always* দিলে পরেরবার এক ট্যাপে খুলবে)। শেয়ার মেনু থেকেও পাঠানো যায়।
- ১৯০+ ভাষার সিনট্যাক্স হাইলাইট (JS, TS, Python, Kotlin, Java, HTML, CSS, JSON, PHP, C/C++, Dart, Go, Rust, SQL, YAML, Shell…), ভাষা না চিনলে নিজে থেকে ধরে নেয়; চাইলে হাতে বদলানো যায়।
- লাইন নম্বর, লাইন র‍্যাপ, পিঞ্চ করে জুম, A−/A+ ফন্ট সাইজ, লাইন নম্বরে ট্যাপ করে লাইন মার্ক।
- ফাইলের মধ্যে খোঁজা (Aa = বড়/ছোট হাতের অক্ষর মিলিয়ে), আগের/পরের ফলাফল।
- Go to line, বড় ফাইলে দ্রুত স্ক্রল করার থাম্ব।
- **Preview**: HTML (স্ক্রিপ্টসহ চলে), Markdown, SVG।
- JSON সুন্দর করে ফরম্যাট।
- Copy all, Share, Save a copy, File info (এনকোডিং, লাইন-এন্ডিং ইত্যাদি)।
- Recent ফাইল তালিকা — অ্যাপের ভেতরে কপি রাখে, তাই পরে আবার খোলা যায়। লং-প্রেস করে মুছুন।
- তিনটি থিম: Ink (ডার্ক), Paper (লাইট), Graphite।
- ১২ MB পর্যন্ত ফাইল; ৩ MB-এর বেশি হলে হাইলাইট ছাড়া সাধারণ টেক্সট।

## গঠন
- `app/src/main/java/com/rakib/glyph/` — Kotlin শেল (WebView, ফাইল খোলা, Recent সংরক্ষণ)
- `app/src/main/assets/` — UI (`index.html`, `style.css`, `app.js`, `worker.js`), highlight.js, marked, ফন্ট (JetBrains Mono, IBM Plex Sans — OFL)

APK তৈরি হয় `.github/workflows/glyph-android.yml` দিয়ে, Releases পাতায় `glyph-latest` নামে।
