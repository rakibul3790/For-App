# For-App

আমার সব অ্যাপের সোর্স কোড — প্রতিটি অ্যাপ নিজের আলাদা ফোল্ডারে।

| অ্যাপ | ফোল্ডার | বিবরণ |
| --- | --- | --- |
| Vector Preview | [`vector-preview/`](vector-preview/) | SVG, EPS, AI ও PDF ফাইল প্রিভিউ করার Android অ্যাপ |
| PC Remote | [`pc-remote/`](pc-remote/) | এক ফোন থেকে Windows পিসি ও অন্য Android ফোন দেখা ও নিয়ন্ত্রণ করা |
| Video Saver | [`video-saver/`](video-saver/) | YouTube, Facebook, Instagram, TikTok থেকে ভিডিও/অডিও ডাউনলোড (শেয়ার মেনু থেকে) |
| Game Box | [`gamebox/`](gamebox/) | একাধিক মিনি-গেম (৩৯টি গেম, লাইট/ডার্ক মোড, নিজের গেম ইমপোর্ট) — বিল্ট-ইন রেকর্ড, YouTube ভিডিওর জন্য |
| Second Space | [`second-space/`](second-space/) | One UI-র মতো প্রাইভেট "দ্বিতীয় ফোন" — নিজস্ব হোম স্ক্রিন, Gallery ভল্ট, ফাইল, প্রাইভেট ব্রাউজার, নোট; স্ক্রিনশট ব্লক, Recents থেকে লুকানো |
| Game Box Online | [`gamebox-online/`](gamebox-online/) | অনলাইন মাল্টিপ্লেয়ার গেম বক্স — রুম কোড দিয়ে দুই ফোনে খেলা, Play with AI (Simple/Medium/Hard), ৯টি গেম (Chess, Ludo, Battleship সহ), গেম অ্যাড/এডিট, লাইট/ডার্ক সুইচ |
| BlockLand | [`blockland/`](blockland/) | Minecraft-এর মতো 3D ব্লক গেম — Survival (স্বাস্থ্য, ক্ষুধা, টুল, ক্রাফটিং, চুল্লি, মব) ও Creative মোড, একাধিক ওয়ার্ল্ড সেভ |
| Orbit Voyager | [`orbit-voyager/`](orbit-voyager/) | বাস্তবধর্মী মহাকাশ গেম — বহু-স্টেজ রকেটে পৃথিবী থেকে উৎক্ষেপণ, কক্ষপথ, চাঁদ/মঙ্গল/শুক্র/ইউরোপা/টাইটানে অবতরণ ও হাঁটা, অটোপাইলট, ম্যাপ, ইংরেজি/বাংলা |
| Glyph | [`glyph/`](glyph/) | পূর্ণ মোবাইল কোড এডিটর — Chrome/ফাইল ম্যানেজার থেকে খোলা, পড়ার মোড + Edit চাপলে লেখার মোড, সেভ, প্রজেক্ট ফোল্ডার, ট্যাব, অটোকমপ্লিট, Find & Replace, Prettier ফরম্যাট, এক্সট্রা কী-বার, HTML/MD/SVG প্রিভিউ |
| Ledgerly | [`ledgerly/`](ledgerly/) | ভয়েস বা লিখে দৈনিক খরচের হিসাব — বাংলা/English, ক্যালেন্ডার অনুযায়ী দিন/মাস/বছরের হিসাব, খাতভিত্তিক রিপোর্ট, এডিট/ডিলিট, CSV ব্যাকআপ; Gemini key দিলে স্মার্ট ভয়েস ও AI সহকারী |
| Freelancer Hisab | [`freelancer-hisab/`](freelancer-hisab/) | bKash/Nagad/ব্যাংক/ক্যাশ ওয়ালেটের হিসাব — শুধু রেজিস্টার করা সেন্ডারের SMS স্ক্যান (ফেক বাতিল, TrxID দিয়ে ডুপ্লিকেট বাদ), ব্যাকগ্রাউন্ডে অটো সেভ, + বাটন ওয়ালেটে টেনে দ্রুত এন্ট্রি, PIN/পাসওয়ার্ড/বায়োমেট্রিক লক, ৫ ভাষা |

প্রতিটি অ্যাপের বিল্ড workflow `.github/workflows/<অ্যাপের-নাম>-*.yml` ফাইলে থাকে এবং শুধু সেই অ্যাপের ফোল্ডার বদলালে চলে।
তৈরি APK পাওয়া যায় **Releases** পাতায়।
