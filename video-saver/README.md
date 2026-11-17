# Video Saver

YouTube, Facebook, Instagram, TikTok (এবং আরও ১০০০+ সাইট) থেকে ভিডিও ও অডিও ডাউনলোড করার Android অ্যাপ।

## কীভাবে ব্যবহার করবেন
1. যেকোনো অ্যাপে ভিডিও দেখার সময় **Share** চাপুন → (More / অন্যান্য অ্যাপ) → **Video Saver**।
2. ভিডিও থেকে রেজুলেশন (4K, 1080p, 720p …) অথবা অডিও (MP3 320/128, M4A) বেছে নিন।
3. ডাউনলোড নোটিফিকেশনে দেখা যাবে; ফাইল জমা হয় `Movies/Video Saver` (ভিডিও) এবং `Music/Video Saver` (অডিও) ফোল্ডারে — গ্যালারিতেও দেখা যাবে।

অ্যাপ খুলে লিংক পেস্ট করেও ডাউনলোড করা যায়।

## ভেতরের কাজ
- ডাউনলোড ইঞ্জিন: [yt-dlp](https://github.com/yt-dlp/yt-dlp) (Python ও FFmpeg অ্যাপের ভেতরেই) — [youtubedl-android](https://github.com/JunkFood02/youtubedl-android) লাইব্রেরির মাধ্যমে।
- প্রথমবার চালু করলে এবং প্রতি ১২ ঘণ্টা পরপর ইঞ্জিন নিজে নিজে আপডেট হয়, কারণ সাইটগুলো প্রায়ই বদলায়। হেডারের ↻ বোতাম দিয়ে হাতেও আপডেট করা যায়।
- UI: Kotlin + Jetpack Compose। বিল্ড: `.github/workflows/video-saver-android.yml` → Releases পাতায় `video-saver.apk`।
- APK শুধু arm64 (৬৪-বিট) ফোনের জন্য, যাতে সাইজ ছোট থাকে।
