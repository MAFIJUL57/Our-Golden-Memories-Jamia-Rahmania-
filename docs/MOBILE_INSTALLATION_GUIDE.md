# Mobile Installation & GitHub Pages Hosting Guide (মোবাইল থেকে প্রকাশ গাইড)

কম্পিউটার ছাড়াই শুধুমাত্র অ্যান্ড্রয়েড বা আইফোন ব্যবহার করে পুরো ওয়েবসাইটটি GitHub Pages-এ লাইভ করার সম্পূর্ণ পদ্ধতি:

## ধাপ ১: মোবাইল অ্যাপ প্রস্তুতি
1. Play Store থেকে **ZArchiver** (ZIP ফাইল আনজিপ করার জন্য) এবং **GitHub** (অথবা Chrome ব্রাউজার) ইনস্টল করুন।
2. ডাউনলোড করা `OUR-GOLDEN-MEMORIES-JAMIA-RAHMANIA.zip` ফাইলটি ZArchiver দিয়ে Extract করুন।
3. যেকোনো টেক্সট এডিটর অ্যাপ (যেমন **QuickEdit** বা **Acode**) দিয়ে `config.js` ফাইলটি ওপেন করে আপনার Supabase URL ও Anon Public Key বসিয়ে সেভ করুন।

## ধাপ ২: GitHub-এ নতুন Repository তৈরি
1. মোবাইল ব্রাউজারে [https://github.com](https://github.com) ওপেন করে লগইন করুন (অ্যাকাউন্ট না থাকলে ফ্রি খুলে নিন)।
2. উপরের ডানদিকে **`+`** আইকনে ট্যাপ করে **New repository** সিলেক্ট করুন।
3. **Repository name**: `our-golden-memories` দিন।
4. **Public** সিলেক্ট রাখুন এবং **Create repository** বাটনে ট্যাপ করুন।

## ধাপ ৩: মোবাইল থেকে ফাইল আপলোড
1. নতুন তৈরি হওয়া Repository পেজে **uploading an existing file** লিংকে ট্যাপ করুন।
2. **Choose your files** চেপে আনজিপ করা ফোল্ডারের ভেতরের ফাইলগুলো (`index.html`, `style.css`, `script.js`, `config.js`, `README.md`) সিলেক্ট করে আপলোড করুন।
3. `assets` ফোল্ডারের ভেতরের ছবি আপলোড করতে **Add file -> Create new file** চাপুন, ফাইলের নামের ঘরে `assets/images/logo.svg` লিখুন এবং কোড পেস্ট করে Commit করুন (অথবা GitHub Mobile / Desktop Site মোড ব্যবহার করে পুরো ফোল্ডার ড্র্যাগ-অ্যান্ড-ড্রপ করুন)।
4. নিচে **Commit changes** বাটনে ট্যাপ করুন।

## ধাপ ৪: GitHub Pages চালু করা (লাইভ লিংক তৈরি)
1. আপনার Repository-র **Settings** ট্যাবে যান (মোবাইল স্ক্রিনে ডানদিকে স্ক্রল করলে Settings পাবেন)।
2. বাম পাশের মেনু থেকে **Pages** অপশনে ট্যাপ করুন।
3. **Branch** সেকশনে `None` পরিবর্তন করে **`main`** সিলেক্ট করুন, পাশে `/ (root)` রেখে **Save** চাপুন।
4. ১ থেকে ২ মিনিট পর পেজটি রিফ্রেশ করলে উপরে আপনার লাইভ ওয়েবসাইটের লিংক দেখতে পাবেন:
   `https://your-username.github.io/our-golden-memories/`

## ধাপ ৫: ভবিষ্যতে Custom Domain যুক্ত করা
1. ভবিষ্যতে `.com` বা `.org` ডোমেইন কিনলে GitHub Repository -> **Settings -> Pages -> Custom domain** ঘরে আপনার ডোমেইন নাম (যেমন `memories.jamiarahmania.org`) লিখে Save করুন।
2. ডোমেইন প্রোভাইডারের DNS সেটিংসে GitHub-এর CNAME রেকর্ড (`your-username.github.io`) যুক্ত করলেই নিজস্ব ডোমেইনে সাইট চালু হয়ে যাবে।
