# Supabase Backend Setup Guide (মোবাইল ব্রাউজার থেকে সেটআপ গাইড)

এই ওয়েবসাইটের সম্পূর্ণ ব্যাকএন্ড (Authentication, Database, Photo/Video/Audio Storage এবং Role-Based Security) **Supabase**-এ চলবে। মোবাইল ফোনের Chrome ব্রাউজার থেকেই নিচের ধাপগুলো অনুসরণ করে ৫ মিনিটে সেটআপ করতে পারবেন:

## ধাপ ১: নতুন Supabase Project তৈরি
1. মোবাইল ব্রাউজারে [https://supabase.com](https://supabase.com) ওপেন করুন এবং GitHub বা Google অ্যাকাউন্ট দিয়ে সাইন-ইন করুন।
2. **New Project** বাটনে ট্যাপ করুন।
3. **Project Name**: `jamia-rahmania-memories` দিন।
4. **Database Password**: একটি শক্তিশালী পাসওয়ার্ড দিন এবং নোটপ্যাডে সেভ রাখুন।
5. **Region**: কাছাকাছি রিজিওন (যেমন `Mumbai (ap-south-1)` বা `Singapore`) সিলেক্ট করে **Create new project** চাপুন।

## ধাপ ২: Database SQL রান করা
1. প্রজেক্ট তৈরি হয়ে গেলে বাম পাশের মেনু (মোবাইলে উপরের বাম কোণার মেনু আইকন) থেকে **SQL Editor**-এ যান।
2. **New Query** বাটনে ট্যাপ করুন।
3. এই প্রজেক্টের `supabase/database.sql` ফাইলের সম্পূর্ণ কোড কপি করে SQL Editor-এ পেস্ট করুন।
4. নিচে **RUN** বাটনে ট্যাপ করুন। স্ক্রিনে `Success. No rows returned` দেখাবে।

## ধাপ ৩: API Keys সংগ্রহ এবং `config.js` আপডেট
1. বাম পাশের মেনু থেকে **Project Settings (গিয়ার আইকন) -> API**-এ যান।
2. সেখান থেকে দুটি তথ্য কপি করুন:
   - **Project URL** (যেমন: `https://xyzcompany.supabase.co`)
   - **anon public** key (লম্বা টোকেন)
   - ⚠️ **সতর্কতা**: কখনোই `service_role` secret key কপি বা ব্যবহার করবেন না!
3. প্রজেক্টের `config.js` ফাইলটি ওপেন করে `YOUR_PROJECT_ID` এবং `YOUR_SUPABASE_ANON_PUBLIC_KEY`-এর জায়গায় আপনার কপি করা মান দুটি বসিয়ে সেভ করুন।

## ধাপ ৪: প্রথম Super Admin তৈরি করা
1. Supabase-এর **Authentication -> Users**-এ যান।
2. **Add user -> Create new user** চাপুন।
3. আপনার অ্যাডমিন ইমেইল এবং পাসওয়ার্ড দিয়ে ইউজার তৈরি করুন (`Auto Confirm User` অন রাখুন)।
4. এবার আবার **SQL Editor**-এ গিয়ে নিচের কমান্ডটি আপনার ইমেইল বসিয়ে RUN করুন:
   ```sql
   INSERT INTO public.user_roles (email, role, batch_label)
   VALUES ('আপনার-ইমেইল@gmail.com', 'super_admin', 'Batch 2026');
   ```
5. ব্যস! এখন ওয়েবসাইটের একদম নিচের বাম কোণার **Admin** বাটনে ক্লিক করে লগইন করতে পারবেন।


## Existing Supabase project (already configured)
আপনার বর্তমান প্রজেক্টে `user_roles`, `media_items`, `memory_entries` এবং চারটি Storage bucket আগে থেকেই তৈরি আছে। তাই `supabase/database.sql` বা `LEGACY_DATABASE_NOT_FOR_EXISTING_PROJECT.sql` চালাবেন না। প্রয়োজনীয় অতিরিক্ত কলাম ও নিরাপদ নীতির জন্য `supabase/COMPATIBILITY_MIGRATION.sql` ফাইলটি আগে পড়ে নিন; ব্যাকআপ নেওয়ার পরই চালাবেন।

Admin যুক্ত করতে আগে Supabase Authentication-এ user তৈরি করুন, তারপর তার User UID দিয়ে Super Admin panel-এ role দিন। Frontend-এ কেবল Project URL ও Publishable/anon public key বসাবেন; `service_role` secret কখনো নয়।
