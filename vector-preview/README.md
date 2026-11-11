# Vector Preview

SVG, EPS, Adobe Illustrator (AI) ও PDF ফাইল মোবাইলে প্রিভিউ করার অ্যাপ। PNG/JPG/WebP ছবিও খোলে।
সব কাজ ফোনের ভেতরেই হয় — কোনো ফাইল সার্ভারে আপলোড হয় না, ইন্টারনেট ছাড়াও চলে।

## ফিচার

- **SVG / SVGZ** — যেকোনো জুমে ধারালো (ভেক্টর) রেন্ডার
- **PDF** — একাধিক পৃষ্ঠা, পাসওয়ার্ড-সুরক্ষিত ফাইল
- **AI** — PDF-সামঞ্জস্যপূর্ণ (Illustrator-এর ডিফল্ট) এবং পুরোনো PostScript-ভিত্তিক দুই ধরনই; একাধিক আর্টবোর্ড পৃষ্ঠা হিসেবে
- **EPS / PS** — Ghostscript (WebAssembly) দিয়ে ফোনেই রূপান্তর
- পিঞ্চ-জুম, প্যান, ডাবল-ট্যাপ জুম, এক ট্যাপে টুলবার লুকানো
- সাদা / স্বচ্ছ (চেকার) / কালো / ধূসর ব্যাকগ্রাউন্ড
- ফাইলের তথ্য (মাপ pt/mm/inch/px, পৃষ্ঠা সংখ্যা, আকার)
- PNG হিসেবে সেভ/শেয়ার
- সাম্প্রতিক ফাইলের তালিকা (থাম্বনেইলসহ)

## Android APK

`main` ব্রাঞ্চে পুশ করলে GitHub Actions নিজে থেকেই APK বানায়।
রিপোজিটরির **Releases → Vector Preview (latest build)** থেকে `vector-preview.apk` নামিয়ে ফোনে ইনস্টল করুন।

নিজের কম্পিউটারে বানাতে চাইলে (Node 22, JDK 21, Android SDK লাগবে):

```bash
npm ci
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

## ব্রাউজারে চালানো

```bash
npm ci
npm run build
npm run serve
```

তারপর `http://localhost:8080` খুলুন। `www/` ফোল্ডারটি একটি PWA — HTTPS-এ হোস্ট করলে ফোনের হোম স্ক্রিনে ইনস্টল করা যায়।

## গঠন

| ফাইল | কাজ |
| --- | --- |
| `www/app.js` | ফাইল শনাক্ত করা, ভিউয়ার, জেসচার, সাম্প্রতিক তালিকা |
| `www/gs-worker.js` | EPS/PS → PDF রূপান্তর (Ghostscript WASM, আলাদা worker-এ) |
| `scripts/copy-vendor.mjs` | pdf.js ও Ghostscript `www/vendor`-এ কপি করে |
| `../.github/workflows/vector-preview-android.yml` | APK বিল্ড ও রিলিজ |

## লাইসেন্স সংক্রান্ত নোট

- [pdf.js](https://github.com/mozilla/pdf.js) — Apache-2.0
- [ghostscript-wasm](https://github.com/jsscheller/ghostscript-wasm) — **AGPL-3.0**। অ্যাপটি অন্যদের মধ্যে বিতরণ করলে (যেমন Play Store) সোর্স কোড AGPL-এর শর্তে উন্মুক্ত রাখতে হবে।
