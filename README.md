# OUR GOLDEN MEMORIES — আমাদের সোনালি স্মৃতির পাতা
### Institution: JAMIA RAHMANIA
> *The Unforgettable Journey of Jamia Rahmania*

## Project Structure
```text
our-golden-memories-jamia-rahmania/
├── index.html                        # Main Mobile-First Responsive HTML
├── style.css                         # Islamic Emerald, Gold & Cream 3D Theme + RTL
├── script.js                         # 3D Carousel, Audio Album, i18n & Supabase Logic
├── config.js                         # Public Supabase Anon Configuration
├── assets/
│   ├── images/
│   │   ├── logo.svg                  # Jamia Rahmania Crest Logo
│   │   └── hero-campus.svg           # Madrasa Hero Banner Artwork
│   └── audio/                        # Local sample audio directory
├── supabase/
│   └── database.sql                  # Complete PostgreSQL Schema, RBAC & RLS
└── docs/
    ├── SUPABASE_SETUP_GUIDE.md       # Step-by-step Supabase Backend Setup
    ├── ADMIN_SETUP_GUIDE.md          # Super Admin, Editor & Batch Handover Guide
    └── MOBILE_INSTALLATION_GUIDE.md  # 100% Mobile Phone GitHub Pages Deployment
```

## Key Features
- **Modern Islamic Memories Theme**: Dark Emerald Green (`#05291D`), Royal Gold (`#D4AF37`), and Cream White (`#FAF6EE`) with 3D animations.
- **Trilingual Support**: বাংলা, English, and العربية (with automatic RTL layout switching).
- **Clean Hamburger Navigation**: All 12 archive sections neatly organized inside the slide-out drawer.
- **3D Photo Carousel & Lightbox + Year-wise Video Gallery**.
- **OUR GOLDEN AUDIO ALBUM**: Dedicated audio-only 3D rotating vinyl player for Qirat, Gojol, Speeches, and Student Performances.
- **Full Untruncated Memory Sections**: Classroom, Teachers, Friends Forever, Programs, Farewell, Year-Wise, Special Moments & Guestbook.
- **Mobile-Friendly Admin Panel**: Bottom-left floating Admin button with Supabase Auth, Role-Based Access Control (`super_admin` & `editor`), Media Upload, Submission Approval, and Next-Batch Handover.


## গুরুত্বপূর্ণ: আগে থেকে তৈরি Supabase প্রজেক্ট
এই সংস্করণটি `user_roles`, `media_items`, `memory_entries` এবং আপনার চারটি bucket-এর সঙ্গে মিলিয়ে সাজানো হয়েছে। পুরোনো starter SQL চালাবেন না। অতিরিক্ত schema/policy-এর জন্য `supabase/COMPATIBILITY_MIGRATION.sql` দেখুন। Live পরীক্ষা করার আগে `config.js`-এ নিজের Project URL এবং Publishable/anon public key বসাতে হবে। Secret/service_role key কখনো বসাবেন না।

Admin role যোগ করার সময় ইমেইল নয়, Supabase Auth user-এর UUID (User UID) ব্যবহার করতে হবে। Public bucket-এ শুধু প্রকাশের অনুমতি থাকা ছবি/ভিডিও/অডিও রাখুন; ব্যক্তিগত তথ্য বা অনুমতি ছাড়া কারও ছবি আপলোড করবেন না।
