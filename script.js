// ============================================================================
// OUR GOLDEN MEMORIES — JAMIA RAHMANIA
// Complete Frontend + Supabase Backend Integration (Auth, DB, Storage, RBAC)
// ============================================================================

// 1. INITIALIZE SUPABASE CLIENT (SAFE PUBLIC ANON KEY ONLY)
let supabaseClient = null;
let isSupabaseConfigured = false;

(function initSupabase() {
  const cfg = window.APP_CONFIG || {};
  if (
    window.supabase &&
    cfg.SUPABASE_URL &&
    cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_URL.includes("YOUR_PROJECT_ID") &&
    !cfg.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE_ANON_PUBLIC_KEY")
  ) {
    supabaseClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    isSupabaseConfigured = true;
  }
})();

// 2. MULTILINGUAL DICTIONARY (BENGALI, ENGLISH, ARABIC + RTL)
const I18N = {
  bn: {
    site_bn_title: "আমাদের সোনালি স্মৃতির পাতা",
    hero_bn_sub: "আমাদের সোনালি স্মৃতির পাতা",
    hero_tagline: "The Unforgettable Journey of Jamia Rahmania",
    btn_explore: "স্মৃতির পাতা দেখুন",
    btn_write: "স্মৃতি লিখুন",
    stat_photos: "সোনালি ছবি",
    stat_memories: "হৃদয়ের স্মৃতি",
    stat_audios: "অডিও অ্যালবাম",
    menu_home: "Home",
    menu_photos: "Student Photo Gallery",
    menu_videos: "Student Video Gallery",
    menu_classroom: "Classroom Memories",
    menu_teachers: "Our Teachers",
    menu_friends: "Friends Forever",
    menu_programs: "Programs & Competitions",
    menu_farewell: "Farewell Memories",
    menu_yearwise: "Year Wise Memories",
    menu_special: "Special Moments",
    menu_write: "Write Your Memories",
    menu_guestbook: "Guestbook",
    kicker_gallery: "VISUAL ARCHIVE",
    kicker_video: "MOTION MEMORIES",
    form_heading: "আপনার স্মৃতি বা শুভেচ্ছা বার্তা লিখুন",
    form_note: "জমা দেওয়ার পর অ্যাডমিনের অনুমোদনের সাথে সাথে এটি ওয়েবসাইটে প্রকাশিত হবে।",
    lbl_name: "আপনার নাম / ছাত্রের নাম *",
    lbl_batch: "ব্যাচ / সাল *",
    lbl_category: "বিভাগ নির্বাচন করুন *",
    lbl_title: "স্মৃতির শিরোনাম *",
    lbl_message: "বিস্তারিত স্মৃতিচারণ (কোনো শব্দ সংক্ষিপ্ত করা হবে না) *",
    btn_submit: "স্মৃতি জমা দিন",
    audio_sub: "কেরাত • গজল • বক্তৃতা • ছাত্রদের বিশেষ অডিও পরিবেশনা"
  },
  en: {
    site_bn_title: "Our Golden Memories",
    hero_bn_sub: "আমাদের সোনালি স্মৃতির পাতা",
    hero_tagline: "The Unforgettable Journey of Jamia Rahmania",
    btn_explore: "Explore Memories",
    btn_write: "Write a Memory",
    stat_photos: "Golden Photos",
    stat_memories: "Heartfelt Stories",
    stat_audios: "Audio Tracks",
    menu_home: "Home",
    menu_photos: "Student Photo Gallery",
    menu_videos: "Student Video Gallery",
    menu_classroom: "Classroom Memories",
    menu_teachers: "Our Teachers",
    menu_friends: "Friends Forever",
    menu_programs: "Programs & Competitions",
    menu_farewell: "Farewell Memories",
    menu_yearwise: "Year Wise Memories",
    menu_special: "Special Moments",
    menu_write: "Write Your Memories",
    menu_guestbook: "Guestbook",
    kicker_gallery: "VISUAL ARCHIVE",
    kicker_video: "MOTION MEMORIES",
    form_heading: "Share Your Memory or Message",
    form_note: "Your submission will appear on the archive once approved by an Admin.",
    lbl_name: "Your Name / Student Name *",
    lbl_batch: "Batch / Year *",
    lbl_category: "Select Section *",
    lbl_title: "Memory Title *",
    lbl_message: "Full Story (Never truncated) *",
    btn_submit: "Submit Memory",
    audio_sub: "Qirat • Islamic Gojol • Speeches • Student Audio Performances"
  },
  ar: {
    site_bn_title: "صفحات ذكرياتنا الذهبية",
    hero_bn_sub: "صفحات ذكرياتنا الذهبية — আমাদের সোনালি স্মৃতির পাতা",
    hero_tagline: "الرحلة التي لا تُنسى في الجامعة الرحمانية",
    btn_explore: "استكشف الذكريات",
    btn_write: "اكتب ذكرياتك",
    stat_photos: "صور ذهبية",
    stat_memories: "ذكريات خالدة",
    stat_audios: "ألبوم صوتي",
    menu_home: "الرئيسية (Home)",
    menu_photos: "معرض صور الطلاب",
    menu_videos: "معرض فيديو الطلاب",
    menu_classroom: "ذكريات الفصول الدراسية",
    menu_teachers: "أساتذتنا الكرام",
    menu_friends: "أصدقاء للأبد",
    menu_programs: "البرامج والمسابقات",
    menu_farewell: "ذكريات الوداع",
    menu_yearwise: "ذكريات حسب السنوات",
    menu_special: "لحظات مميزة",
    menu_write: "اكتب ذكرياتك",
    menu_guestbook: "سجل الزوار",
    kicker_gallery: "الأرشيف المرئي",
    kicker_video: "ذكريات مصورة",
    form_heading: "شارك ذكرياتك أو رسالتك",
    form_note: "سيتم نشر مشاركتك في الموقع فور اعتمادها من قبل المشرف.",
    lbl_name: "الاسم الكامل للطالب *",
    lbl_batch: "الدفعة / السنة *",
    lbl_category: "اختر القسم *",
    lbl_title: "عنوان الذكرى *",
    lbl_message: "نص الذكرى كاملاً *",
    btn_submit: "إرسال الذكرى",
    audio_sub: "تلاوة القرآن • أناشيد إسلامية • خطب • مشاركات الطلاب الصوتية"
  }
};

function setLanguage(lang) {
  const htmlEl = document.documentElement;
  htmlEl.setAttribute("lang", lang);
  htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = I18N[lang] || I18N.bn;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  localStorage.setItem("jr_lang", lang);
}

// 3. HAMBURGER MENU & NAVIGATION
function toggleDrawer() {
  const drawer = document.getElementById("navDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const isOpen = drawer.classList.toggle("open");
  backdrop.classList.toggle("open", isOpen);
  drawer.setAttribute("aria-hidden", !isOpen);
}

function closeDrawer() {
  document.getElementById("navDrawer").classList.remove("open");
  document.getElementById("drawerBackdrop").classList.remove("open");
  document.getElementById("navDrawer").setAttribute("aria-hidden", "true");
}

function handleMenuClick(sectionId) {
  closeDrawer();
  navigateToSection(sectionId);
}

function navigateToSection(sectionId) {
  document.querySelectorAll(".drawer-link").forEach(link => {
    link.classList.toggle("active", link.dataset.target === sectionId);
  });
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// 4. DEFAULT INITIAL ARCHIVE DATA (DISPLAYED UNTIL SUPABASE TABLES ARE POPULATED)
const DEFAULT_DATA = {
  photos: [
    { id: "p1", year: "2026", title: "জামিয়া রহমানিয়া মূল ভবন ও প্রাঙ্গণ", desc: "ফজরের পর স্নিগ্ধ সকালে আমাদের প্রিয় ক্যাম্পাস", url: "assets/images/hero-campus.svg" },
    { id: "p2", year: "2026", title: "বার্ষিক আঞ্জুমান ও বক্তৃতা প্রতিযোগিতা", desc: "মঞ্চে ছাত্রদের প্রাণবন্ত পরিবেশনা", url: "assets/images/hero-campus.svg" },
    { id: "p3", year: "2025", title: "দারুল হাদিস ক্লাসের স্মৃতি", desc: "কিতাব হাতে সহপাঠীদের সাথে", url: "assets/images/hero-campus.svg" },
    { id: "p4", year: "2024", title: "নবীনবরণ ও দোয়া মাহফিল", desc: "উস্তাদদের উপস্থিতিতে স্মরণীয় মুহূর্ত", url: "assets/images/hero-campus.svg" }
  ],
  videos: [
    { id: "v1", year: "2026", title: "বার্ষিক মাহফিল ও খতমে বুখারী ২০২৬", desc: "জামিয়া রহমানিয়ার ঐতিহাসিক অনুষ্ঠানের ভিডিও স্মৃতি", thumb: "assets/images/hero-campus.svg", video_url: "" },
    { id: "v2", year: "2025", title: "আঞ্জুমানে ইত্তেহাদু তলাবা সাংস্কৃতিক সন্ধ্যা", desc: "ছাত্রদের হামদ, নাত ও বক্তৃতা পরিবেশনা", thumb: "assets/images/hero-campus.svg", video_url: "" }
  ],
  memories: [
    {
      id: "m1",
      section: "classroom",
      date: "১৫ রমজান ১৪৪৭ হিজরি / ২০২৬",
      author: "মাওলানা আব্দুর রহমান (ব্যাচ ২০২৬)",
      title: "দারসগাহের সেই ভোরবেলার তাকরার ও কিতাবের পাতা",
      body: "ফজরের নামাজের পর যখন পুরো ক্যাম্পাস নিস্তব্ধ থাকত, তখন দারসগাহের বারান্দায় বসে কিতাবের ইবারত মিলানো আর সহপাঠীদের সাথে তাকরার করার আনন্দ আজও চোখে ভাসে। উস্তাদজি যখন দরসে প্রবেশ করতেন, পুরো কক্ষে এক পবিত্র নীরবতা নেমে আসত। প্রতিটি পৃষ্ঠার টীকা, হাসি-আনন্দ আর পরীক্ষার রাতের নির্ঘুম প্রস্তুতি আমাদের জীবনের শ্রেষ্ঠ সম্পদ হয়ে থাকবে।"
    },
    {
      id: "m2",
      section: "teachers",
      date: "২০২৬",
      author: "মুহাম্মদ তানভীর আহমদ",
      title: "আমাদের শ্রদ্ধেয় আসাতিযায়ে কেরামের স্নেহ ও শাসন",
      body: "জামিয়া রহমানিয়ার উস্তাদগণ কেবল আমাদের কিতাবের পাঠ দেননি, বরং জীবনের প্রতিটি পদক্ষেপে আদব, আখলাক ও ইখলাসের শিক্ষা দিয়েছেন। তাঁদের রাতের তাহাজ্জুদের দোয়া এবং স্নেহময় পরামর্শ আমাদের অন্ধকার পথের আলোকবর্তিকা।"
    },
    {
      id: "m3",
      section: "friends",
      date: "২০২২ – ২০২৬",
      author: "সকল সহপাঠী বৃন্দ",
      title: "একই দস্তরখানে বসে খাবার ভাগ করে নেওয়ার বন্ধুত্ব",
      body: "বাড়ির মায়া ছেড়ে এসে এখানে আমরা পেয়েছিলাম এক বিশাল পরিবার। অসুস্থ হলে রাত জেগে মাথায় পানি ঢালা, পরীক্ষার আগে নোট আদান-প্রদান, আর বিকেলের মাঠে একসাথে হাঁটাহাঁটি—এই ভ্রাতৃত্ব কিয়ামত পর্যন্ত অটুট থাকুক।"
    },
    {
      id: "m4",
      section: "programs",
      date: "১০ অক্টোবর ২০২৬",
      author: "আঞ্জুমান পরিচালনা পরিষদ",
      title: "সাপ্তাহিক আঞ্জুমান ও দেয়ালিকা প্রকাশনা",
      body: "প্রতি বৃহস্পতিবার আসরের পর আঞ্জুমানের মঞ্চে আরবি, বাংলা ও ইংরেজি বক্তৃতা, কেরাত এবং ইসলামী সংগীতের আসর বসত। দেয়ালিকা পত্রিকায় নিজেদের হাতের লেখা কবিতা ও প্রবন্ধ প্রকাশের উত্তেজনা ছিল অন্যরকম।"
    },
    {
      id: "m5",
      section: "farewell",
      date: "বিদায় অনুষ্ঠান ২০২৬",
      author: "বিদায়ী ব্যাচ — জামিয়া রহমানিয়া",
      title: "অশ্রুসিক্ত বিদায় ও দস্তারবন্দির সেই সন্ধ্যা",
      body: "যে প্রাঙ্গণে কেটেছে জীবনের সবচেয়ে সুন্দর বছরগুলো, আজ সেখান থেকে বিদায় নেওয়ার পালা। উস্তাদদের পা ছুঁয়ে সালাম আর সহপাঠীদের জড়িয়ে ধরে কান্নার সেই মুহূর্ত কোনোদিন ভোলার নয়। হে জামিয়া রহমানিয়া, তোমার প্রতিটি ইট-পাথর আমাদের হৃদয়ে গাঁথা থাকবে।"
    },
    {
      id: "m6",
      section: "yearwise",
      date: "২০২৪ – ২০২৬",
      author: "আর্কাইভ কমিটি",
      title: "২০২৪ থেকে ২০২৬: আমাদের পথচলার মাইলফলক",
      body: "২০২৪ সালে নতুন ভবনের উদ্বোধন, ২০২৫ সালে আন্তঃমাদ্রাসা কেরাত ও বক্তৃতা প্রতিযোগিতায় প্রথম স্থান অর্জন এবং ২০২৬ সালে ডিজিটাল মেমোরিজ আর্কাইভের যাত্রা শুরু।"
    },
    {
      id: "m7",
      section: "special",
      date: "শবে কদর ২০২৬",
      author: "ছাত্র সংসদ",
      title: "মসজিদের ছাদে বসে রাতভর জিকির ও চাঁদনী রাত",
      body: "রমজানের শেষ দশকের সেই বরকতময় রাতগুলোতে মসজিদের ছাদে বসে সম্মিলিত দোয়া ও মোনাজাতের স্মৃতি আমাদের আত্মাকে আজও প্রশান্ত করে।"
    }
  ],
  guestbook: [
    { id: "g1", name: "হাফেজ মুহাম্মদ সালমান", batch: "২০২৫", title: "চিরস্মরণীয় জামিয়া", body: "আল্লাহ তাআলা জামিয়া রহমানিয়াকে কিয়ামত পর্যন্ত ইলম ও আমলের মারকাজ হিসেবে কবুল করুন। আমিন।" }
  ],
  audios: [
    { id: "a1", category: "qirat", title: "সূরা আর-রহমান সুললিত তিলাওয়াত", artist: "ক্বারী মুহাম্মদ ইউসুফ — ব্যাচ ২০২৬", url: "" },
    { id: "a2", category: "gojol", title: "মদিনার পথে চলেছি আজ", artist: "মুহাম্মদ রাশেদুল ইসলাম — ব্যাচ ২০২৬", url: "" },
    { id: "a3", category: "speech", title: "তালিবে ইলমের দায়িত্ব ও কর্তব্য", artist: "মাওলানা আবু বকর সিদ্দিক", url: "" },
    { id: "a4", category: "other", title: "বিদায়ী নাশিদ ও দোয়া", artist: "সম্মিলিত ছাত্রবৃন্দ — ২০২৬", url: "" }
  ],
  students: [
    { id: "s1", name: "মুহাম্মদ আব্দুল্লাহ", batch: "২০২৬", bio: "দাওরায়ে হাদিস, জামিয়া রহমানিয়া" },
    { id: "s2", name: "মুহাম্মদ ইউসুফ", batch: "২০২৬", bio: "ক্বারী ও আঞ্জুমান সম্পাদক" }
  ]
};

let appState = JSON.parse(JSON.stringify(DEFAULT_DATA));
let currentCarouselIndex = 0;
let currentPhotoFilter = "all";
let currentVideoFilter = "all";
let currentAudioFilter = "all";
let currentTrackIdx = 0;
let isPlaying = false;

// Admin State
let currentAdminUser = null;
let currentAdminProfile = null;

function getMediaPublicUrl(row) {
  if (!row) return "";
  if (row.file_url) return row.file_url;
  const bucket = row.bucket_name;
  const path = row.file_path;
  if (!bucket || !path || !supabaseClient) return "";
  return supabaseClient.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

// 5. LOAD DATA FROM SUPABASE (IF CONFIGURED)
async function loadArchiveData() {
  if (isSupabaseConfigured) {
    try {
      const [mediaRes, memRes, stuRes] = await Promise.all([
        supabaseClient.from("media_items").select("*").order("created_at", { ascending: false }),
        supabaseClient.from("memory_entries").select("*").eq("is_published", true).order("created_at", { ascending: false }),
        supabaseClient.from("students").select("*").order("name", { ascending: true })
      ]);

      if (mediaRes.data && mediaRes.data.length > 0) {
        appState.photos = mediaRes.data.filter(m => m.media_type === "photo").map(m => ({
          id: m.id, year: m.year, title: m.title, desc: m.description, url: getMediaPublicUrl(m)
        }));
        appState.videos = mediaRes.data.filter(m => m.media_type === "video").map(m => ({
          id: m.id, year: m.year, title: m.title, desc: m.description, thumb: "assets/images/hero-campus.svg", video_url: getMediaPublicUrl(m)
        }));
        appState.audios = mediaRes.data.filter(m => m.media_type === "audio").map(m => ({
          id: m.id, category: m.category || "other", title: m.title, artist: m.description, url: getMediaPublicUrl(m)
        }));
      }

      if (memRes.data && memRes.data.length > 0) {
        appState.memories = memRes.data.filter(m => m.section !== "guestbook").map(m => ({
          id: m.id, section: m.section, date: m.memory_date || "", author: m.author_name || "", title: m.title, body: m.content
        }));
        appState.guestbook = memRes.data.filter(m => m.section === "guestbook").map(m => ({
          id: m.id, name: m.author_name || "", batch: m.memory_date || "", title: m.title, body: m.content
        }));
      }

      if (stuRes.data && stuRes.data.length > 0) {
        appState.students = stuRes.data;
      }
    } catch (err) {
      console.warn("Supabase fetch fallback to local seed:", err.message);
    }
  }

  renderAllSections();
}

// 6. RENDER ALL FRONTEND SECTIONS
function renderAllSections() {
  renderPhotos();
  renderVideos();
  renderMemories();
  renderGuestbook();
  renderAudioAlbum();
  updateStats();
}

function updateStats() {
  document.getElementById("statPhotos").textContent = appState.photos.length + "+";
  document.getElementById("statMemories").textContent = (appState.memories.length + appState.guestbook.length) + "+";
  document.getElementById("statAudios").textContent = appState.audios.length + "+";
}

// PHOTO GALLERY + 3D CAROUSEL
function filterPhotos(year) {
  currentPhotoFilter = year;
  document.querySelectorAll("#photoYearFilter .filter-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.year === year);
  });
  renderPhotos();
}

function renderPhotos() {
  const filtered = currentPhotoFilter === "all"
    ? appState.photos
    : appState.photos.filter(p => String(p.year) === String(currentPhotoFilter));

  const stage = document.getElementById("photoCarousel3D");
  const grid = document.getElementById("photoGrid");

  if (filtered.length === 0) {
    stage.innerHTML = `<p style="text-align:center;padding-top:110px;">এই সালের কোনো ছবি এখনো যুক্ত হয়নি।</p>`;
    grid.innerHTML = "";
    return;
  }

  // 3D Carousel Items
  const count = filtered.length;
  const angleStep = 360 / count;
  const radius = Math.max(190, count * 42);

  stage.innerHTML = filtered.map((p, idx) => {
    const angle = idx * angleStep;
    return `
      <div class="carousel-3d-item"
           style="transform: rotateY(${angle}deg) translateZ(${radius}px);"
           onclick="openLightbox('${p.id}')">
        <img src="${p.url}" alt="${escapeHtml(p.title)}" loading="lazy" />
        <div class="carousel-3d-caption">${p.year} • ${escapeHtml(p.title)}</div>
      </div>
    `;
  }).join("");

  stage.style.transform = `rotateY(${-currentCarouselIndex * angleStep}deg)`;

  // Thumbnail Grid
  grid.innerHTML = filtered.map(p => `
    <div class="photo-card" onclick="openLightbox('${p.id}')">
      <img src="${p.url}" alt="${escapeHtml(p.title)}" loading="lazy" />
      <div class="photo-card-overlay">
        <span class="photo-year-tag">${p.year}</span>
        <h4>${escapeHtml(p.title)}</h4>
      </div>
    </div>
  `).join("");
}

function rotateCarousel(dir) {
  const filtered = currentPhotoFilter === "all"
    ? appState.photos
    : appState.photos.filter(p => String(p.year) === String(currentPhotoFilter));
  if (!filtered.length) return;
  currentCarouselIndex = (currentCarouselIndex + dir + filtered.length) % filtered.length;
  const angleStep = 360 / filtered.length;
  document.getElementById("photoCarousel3D").style.transform = `rotateY(${-currentCarouselIndex * angleStep}deg)`;
}

function openLightbox(photoId) {
  const photo = appState.photos.find(p => String(p.id) === String(photoId));
  if (!photo) return;
  document.getElementById("lightboxImg").src = photo.url;
  document.getElementById("lightboxYear").textContent = photo.year;
  document.getElementById("lightboxTitle").textContent = photo.title;
  document.getElementById("lightboxDesc").textContent = photo.desc || "";
  document.getElementById("imageLightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("imageLightbox").classList.remove("open");
}

// VIDEO GALLERY
function filterVideos(year) {
  currentVideoFilter = year;
  document.querySelectorAll("#videoYearFilter .filter-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.year === year);
  });
  renderVideos();
}

function renderVideos() {
  const filtered = currentVideoFilter === "all"
    ? appState.videos
    : appState.videos.filter(v => String(v.year) === String(currentVideoFilter));

  const grid = document.getElementById("videoGrid");
  grid.innerHTML = filtered.map(v => `
    <div class="video-card" onclick="openVideoModal('${v.id}')">
      <div class="video-thumb-box">
        <img src="${v.thumb}" alt="${escapeHtml(v.title)}" loading="lazy" />
        <div class="play-badge-3d"><i class="fa-solid fa-play"></i></div>
      </div>
      <div class="video-info">
        <span class="badge-gold">${v.year}</span>
        <h4>${escapeHtml(v.title)}</h4>
        <p>${escapeHtml(v.desc || "")}</p>
      </div>
    </div>
  `).join("");
}

function openVideoModal(videoId) {
  const video = appState.videos.find(v => String(v.id) === String(videoId));
  if (!video) return;
  const container = document.getElementById("videoPlayerContainer");

  if (video.video_url) {
    container.innerHTML = `<video src="${video.video_url}" controls autoplay playsinline></video>`;
  } else {
    container.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#F7E17C;padding:20px;text-align:center;">
        <i class="fa-solid fa-film" style="font-size:2.5rem;margin-bottom:10px;"></i>
        <p>Demo Video Placeholder — Admin Panel থেকে আসল ভিডিও ফাইল আপলোড করলে এখানে প্লে হবে।</p>
      </div>
    `;
  }

  document.getElementById("videoModalYear").textContent = video.year;
  document.getElementById("videoModalTitle").textContent = video.title;
  document.getElementById("videoModal").classList.add("open");
}

function closeVideoModal() {
  document.getElementById("videoPlayerContainer").innerHTML = "";
  document.getElementById("videoModal").classList.remove("open");
}

// MEMORIES SECTIONS (FULL UNTRUNCATED RENDERING)
function renderMemories() {
  const renderCard = (m) => `
    <article class="memory-story-card">
      <div class="story-meta">
        <span><i class="fa-solid fa-calendar"></i> ${escapeHtml(m.date)}</span>
        <span>•</span>
        <span><i class="fa-solid fa-user-pen"></i> ${escapeHtml(m.author)}</span>
      </div>
      <h3>${escapeHtml(m.title)}</h3>
      <div class="full-story-text">${escapeHtml(m.body)}</div>
    </article>
  `;

  document.getElementById("classroomList").innerHTML =
    appState.memories.filter(m => m.section === "classroom").map(renderCard).join("");

  document.getElementById("teachersList").innerHTML =
    appState.memories.filter(m => m.section === "teachers").map(m => `
      <article class="teacher-card">
        <div class="teacher-icon"><i class="fa-solid fa-book-open"></i></div>
        <h3>${escapeHtml(m.title)}</h3>
        <span class="teacher-role">${escapeHtml(m.author)} • ${escapeHtml(m.date)}</span>
        <div class="full-story-text">${escapeHtml(m.body)}</div>
      </article>
    `).join("");

  document.getElementById("friendsList").innerHTML =
    appState.memories.filter(m => m.section === "friends").map(renderCard).join("");

  document.getElementById("programsList").innerHTML =
    appState.memories.filter(m => m.section === "programs").map(renderCard).join("");

  document.getElementById("farewellList").innerHTML =
    appState.memories.filter(m => m.section === "farewell").map(renderCard).join("");

  document.getElementById("yearWiseTimeline").innerHTML =
    appState.memories.filter(m => m.section === "yearwise").map(m => `
      <div class="timeline-item">
        <div class="story-meta"><span>${escapeHtml(m.date)}</span> • <span>${escapeHtml(m.author)}</span></div>
        <h3>${escapeHtml(m.title)}</h3>
        <div class="full-story-text">${escapeHtml(m.body)}</div>
      </div>
    `).join("");

  document.getElementById("specialMomentsList").innerHTML =
    appState.memories.filter(m => m.section === "special").map(renderCard).join("");
}

function renderGuestbook() {
  const list = document.getElementById("guestbookList");
  list.innerHTML = appState.guestbook.map(g => `
    <div class="guestbook-entry">
      <div class="guestbook-entry-head">
        <strong>${escapeHtml(g.name)}</strong>
        <span>ব্যাচ ${escapeHtml(g.batch)}</span>
      </div>
      <h4 style="color:#0A3E2D;margin-bottom:4px;">${escapeHtml(g.title)}</h4>
      <p class="full-story-text" style="color:#102A21;font-size:0.93rem;">${escapeHtml(g.body)}</p>
    </div>
  `).join("");
}

// STUDENT MEMORY & GUESTBOOK SUBMISSION
async function submitMemoryForm(e) {
  e.preventDefault();
  const name = document.getElementById("subName").value.trim();
  const batch = document.getElementById("subBatch").value.trim();
  const section = document.getElementById("subCategory").value;
  const title = document.getElementById("subTitle").value.trim();
  const content = document.getElementById("subMessage").value.trim();

  if (isSupabaseConfigured) {
    const { error } = await supabaseClient.from("memory_entries").insert([{
      author_name: name,
      memory_date: batch,
      section: section,
      title: title,
      content: content,
      status: "pending",
      is_published: false
    }]);
    if (error) {
      showToast("ত্রুটি হয়েছে: " + error.message);
      return;
    }
    showToast("জাযাকাল্লাহ! আপনার স্মৃতি জমা হয়েছে। অ্যাডমিন অনুমোদন করলে প্রকাশিত হবে।");
  } else {
    // Local fallback preview
    const pending = JSON.parse(localStorage.getItem("jr_pending_submissions") || "[]");
    pending.unshift({ id: "sub_" + Date.now(), author_name: name, memory_date: batch, section, title, content, status: "pending" });
    localStorage.setItem("jr_pending_submissions", JSON.stringify(pending));
    showToast("জমা হয়েছে! (Demo Mode: Admin Panel-এর Approval ট্যাবে দেখতে পাবেন)");
  }

  document.getElementById("guestbookForm").reset();
}

// ============================================================================
// 7. OUR GOLDEN AUDIO ALBUM (3D ROTATING VINYL — AUDIO ONLY)
// ============================================================================
const audioEl = document.getElementById("mainAudioElement");
const vinylEl = document.getElementById("vinylDisc3D");
const playPauseIcon = document.getElementById("playPauseIcon");
const seekBar = document.getElementById("audioSeekBar");
const volumeSlider = document.getElementById("volumeSlider");

const CAT_LABELS = {
  qirat: "কেরাত (Qirat)",
  gojol: "গজল (Gojol)",
  speech: "বক্তৃতা (Speech)",
  other: "অন্যান্য পরিবেশনা"
};

function getFilteredAudios() {
  return currentAudioFilter === "all"
    ? appState.audios
    : appState.audios.filter(a => a.category === currentAudioFilter);
}

function filterAudio(cat) {
  currentAudioFilter = cat;
  currentTrackIdx = 0;
  document.querySelectorAll("#audioCategoryTabs .audio-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  renderAudioAlbum();
}

function renderAudioAlbum() {
  const tracks = getFilteredAudios();
  const playlistEl = document.getElementById("audioPlaylist");

  if (!tracks.length) {
    playlistEl.innerHTML = `<p style="text-align:center;color:#C6D5CE;">এই বিভাগে এখনো কোনো অডিও যুক্ত হয়নি।</p>`;
    return;
  }

  const activeTrack = tracks[currentTrackIdx] || tracks[0];
  document.getElementById("currentTrackCat").textContent = CAT_LABELS[activeTrack.category] || "Audio";
  document.getElementById("currentTrackTitle").textContent = activeTrack.title;
  document.getElementById("currentTrackArtist").textContent = activeTrack.artist;

  if (activeTrack.url && audioEl.src !== activeTrack.url) {
    audioEl.src = activeTrack.url;
  }

  playlistEl.innerHTML = tracks.map((t, idx) => `
    <div class="playlist-item ${idx === currentTrackIdx ? "active" : ""}" onclick="selectTrack(${idx})">
      <div class="playlist-left">
        <div class="playlist-num">${idx + 1}</div>
        <div class="playlist-meta">
          <h5>${escapeHtml(t.title)}</h5>
          <span>${escapeHtml(t.artist)}</span>
        </div>
      </div>
      <span class="playlist-cat-tag">${CAT_LABELS[t.category] || "Audio"}</span>
    </div>
  `).join("");
}

function selectTrack(idx) {
  currentTrackIdx = idx;
  renderAudioAlbum();
  const tracks = getFilteredAudios();
  const track = tracks[currentTrackIdx];
  if (track && track.url) {
    audioEl.src = track.url;
    audioEl.play().then(() => setPlayingState(true)).catch(() => {});
  } else {
    showToast("এই ডেমো ট্র্যাকে অডিও ফাইল নেই। Admin Panel থেকে MP3/M4A আপলোড করুন।");
    setPlayingState(true);
  }
}

function togglePlayPause() {
  const tracks = getFilteredAudios();
  const track = tracks[currentTrackIdx];
  if (!track) return;

  if (track.url) {
    if (audioEl.paused) {
      audioEl.play().then(() => setPlayingState(true));
    } else {
      audioEl.pause();
      setPlayingState(false);
    }
  } else {
    // Visual 3D vinyl preview if no real audio URL uploaded yet
    setPlayingState(!isPlaying);
    if (isPlaying) {
      showToast("3D Audio Visualizer চালু হয়েছে। আসল অডিও শুনতে Admin থেকে অডিও আপলোড করুন।");
    }
  }
}

function setPlayingState(state) {
  isPlaying = state;
  vinylEl.classList.toggle("playing", state);
  playPauseIcon.className = state ? "fa-solid fa-pause" : "fa-solid fa-play";
}

function nextTrack() {
  const tracks = getFilteredAudios();
  if (!tracks.length) return;
  currentTrackIdx = (currentTrackIdx + 1) % tracks.length;
  selectTrack(currentTrackIdx);
}

function prevTrack() {
  const tracks = getFilteredAudios();
  if (!tracks.length) return;
  currentTrackIdx = (currentTrackIdx - 1 + tracks.length) % tracks.length;
  selectTrack(currentTrackIdx);
}

audioEl.addEventListener("timeupdate", () => {
  if (!audioEl.duration) return;
  seekBar.value = (audioEl.currentTime / audioEl.duration) * 100;
  document.getElementById("audioCurrentTime").textContent = formatTime(audioEl.currentTime);
  document.getElementById("audioDuration").textContent = formatTime(audioEl.duration);
});

audioEl.addEventListener("ended", () => nextTrack());

seekBar.addEventListener("input", () => {
  if (audioEl.duration) {
    audioEl.currentTime = (seekBar.value / 100) * audioEl.duration;
  }
});

volumeSlider.addEventListener("input", () => {
  audioEl.volume = volumeSlider.value;
});

function toggleMute() {
  audioEl.muted = !audioEl.muted;
  document.getElementById("volumeIcon").className = audioEl.muted
    ? "fa-solid fa-volume-xmark"
    : "fa-solid fa-volume-high";
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

// ============================================================================
// 8. ADMIN PANEL (SUPABASE AUTH + RBAC: SUPER ADMIN & EDITOR ADMIN)
// ============================================================================
function openAdminModal() {
  document.getElementById("adminModal").classList.add("open");
  document.getElementById("supabaseWarningBanner").classList.toggle("hidden", isSupabaseConfigured);
  checkAdminSession();
}

function closeAdminModal() {
  document.getElementById("adminModal").classList.remove("open");
}

function switchAdminTab(tabId, btnEl) {
  document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));
  btnEl.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}

function toggleAudioCategoryField() {
  const type = document.getElementById("mediaType").value;
  document.getElementById("audioCatWrapper").classList.toggle("hidden", type !== "audio");
}

async function checkAdminSession() {
  if (!isSupabaseConfigured) {
    document.getElementById("adminLoginView").classList.remove("hidden");
    document.getElementById("adminDashboardView").classList.add("hidden");
    return;
  }

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session && session.user) {
    await loadAdminProfile(session.user);
  } else {
    document.getElementById("adminLoginView").classList.remove("hidden");
    document.getElementById("adminDashboardView").classList.add("hidden");
  }
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  if (!isSupabaseConfigured) {
    showToast("আগে config.js ফাইলে আপনার Supabase URL এবং Anon Key সেটআপ করুন!");
    return;
  }

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    showToast("লগইন ব্যর্থ: " + error.message);
    return;
  }

  await loadAdminProfile(data.user);
  showToast("সফলভাবে অ্যাডমিন প্যানেলে লগইন হয়েছে!");
}

async function loadAdminProfile(user) {
  currentAdminUser = user;
  const { data: roleRow } = await supabaseClient
    .from("user_roles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (!roleRow) {
    currentAdminUser = null;
    currentAdminProfile = null;
    await supabaseClient.auth.signOut();
    document.getElementById("adminLoginView").classList.remove("hidden");
    document.getElementById("adminDashboardView").classList.add("hidden");
    showToast("এই অ্যাকাউন্টে Admin অনুমতি নেই।");
    return;
  }
  currentAdminProfile = roleRow;

  document.getElementById("adminLoginView").classList.add("hidden");
  document.getElementById("adminDashboardView").classList.remove("hidden");
  document.getElementById("loggedInAdminEmail").textContent = user.email;

  const isSuper = currentAdminProfile.role === "super_admin";
  document.getElementById("adminRoleDisplay").textContent = isSuper ? "SUPER ADMIN" : "EDITOR ADMIN";
  document.getElementById("superAdminTabBtn").classList.toggle("hidden", !isSuper);

  refreshAdminLists();
}

async function handleAdminLogout() {
  if (isSupabaseConfigured) {
    await supabaseClient.auth.signOut();
  }
  currentAdminUser = null;
  currentAdminProfile = null;
  document.getElementById("adminRoleDisplay").textContent = "Not Logged In";
  document.getElementById("adminLoginView").classList.remove("hidden");
  document.getElementById("adminDashboardView").classList.add("hidden");
  showToast("লগআউট সম্পন্ন হয়েছে।");
}

// MEDIA UPLOAD (PHOTO / VIDEO / AUDIO TO SUPABASE STORAGE)
async function handleMediaUpload(e) {
  e.preventDefault();
  if (!isSupabaseConfigured) return showToast("Supabase সংযুক্ত করুন।");

  const mediaType = document.getElementById("mediaType").value;
  const year = document.getElementById("mediaYear").value.trim();
  const audioCat = document.getElementById("mediaAudioCat").value;
  const title = document.getElementById("mediaTitle").value.trim();
  const desc = document.getElementById("mediaArtistOrDesc").value.trim();
  const file = document.getElementById("mediaFile").files[0];

  if (!file) return showToast("অনুগ্রহ করে একটি ফাইল নির্বাচন করুন।");

  const btn = document.getElementById("uploadMediaBtn");
  btn.disabled = true;
  btn.textContent = "Uploading...";

  try {
    const ext = file.name.split(".").pop();
    const filePath = `${mediaType}s/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
    const bucket = (window.APP_CONFIG.STORAGE_BUCKETS || {})[mediaType];
    if (!bucket) throw new Error("এই মিডিয়া টাইপের Storage bucket কনফিগার করা নেই।");

    const { error: upErr } = await supabaseClient.storage.from(bucket).upload(filePath, file);
    if (upErr) throw upErr;

    const { error: dbErr } = await supabaseClient.from("media_items").insert([{
      media_type: mediaType,
      year: year,
      category: mediaType === "audio" ? audioCat : null,
      title: title,
      description: desc,
      bucket_name: bucket,
      file_path: filePath,
      is_published: true
    }]);
    if (dbErr) throw dbErr;

    showToast("সফলভাবে ফাইল আপলোড ও প্রকাশিত হয়েছে!");
    document.getElementById("mediaUploadForm").reset();
    await loadArchiveData();
    refreshAdminLists();
  } catch (err) {
    showToast("Upload ত্রুটি: " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="fa-solid fa-upload"></i> Upload করুন`;
  }
}

// SAVE OR EDIT MEMORY
async function handleAdminSaveMemory(e) {
  e.preventDefault();
  if (!isSupabaseConfigured) return showToast("Supabase সংযুক্ত করুন।");

  const editId = document.getElementById("editMemoryId").value;
  const payload = {
    section: document.getElementById("adminMemSection").value,
    memory_date: document.getElementById("adminMemDate").value.trim(),
    author_name: document.getElementById("adminMemAuthor").value.trim(),
    title: document.getElementById("adminMemTitle").value.trim(),
    content: document.getElementById("adminMemBody").value.trim(),
    status: "approved",
    is_published: true
  };

  let res;
  if (editId) {
    res = await supabaseClient.from("memory_entries").update(payload).eq("id", editId);
  } else {
    res = await supabaseClient.from("memory_entries").insert([payload]);
  }

  if (res.error) return showToast("ত্রুটি: " + res.error.message);
  showToast(editId ? "স্মৃতি আপডেট হয়েছে!" : "নতুন স্মৃতি যুক্ত হয়েছে!");
  resetAdminMemoryForm();
  await loadArchiveData();
  refreshAdminLists();
}

function resetAdminMemoryForm() {
  document.getElementById("editMemoryId").value = "";
  document.getElementById("adminMemoryForm").reset();
}

function editMemoryRow(id) {
  const m = appState.memories.find(x => String(x.id) === String(id));
  if (!m) return;
  document.getElementById("editMemoryId").value = m.id;
  document.getElementById("adminMemSection").value = m.section;
  document.getElementById("adminMemDate").value = m.date;
  document.getElementById("adminMemAuthor").value = m.author;
  document.getElementById("adminMemTitle").value = m.title;
  document.getElementById("adminMemBody").value = m.body;
  showToast("উপরের ফর্মে লেখাটি সম্পাদনা করে Save করুন।");
}

async function deleteMemoryRow(id) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabaseClient.from("memory_entries").delete().eq("id", id);
  if (error) return showToast(error.message);
  showToast("মুছে ফেলা হয়েছে।");
  await loadArchiveData();
  refreshAdminLists();
}

// APPROVE / REJECT SUBMISSIONS
async function approveSubmission(id) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabaseClient.from("memory_entries").update({ status: "approved", is_published: true }).eq("id", id);
  if (error) return showToast(error.message);
  showToast("অনুমোদন সম্পন্ন! ওয়েবসাইটে প্রকাশিত হয়েছে।");
  await loadArchiveData();
  refreshAdminLists();
}

// STUDENTS MANAGEMENT
async function handleSaveStudent(e) {
  e.preventDefault();
  if (!isSupabaseConfigured) return showToast("Supabase সংযুক্ত করুন।");

  const payload = {
    name: document.getElementById("stuName").value.trim(),
    batch: document.getElementById("stuBatch").value.trim(),
    bio: document.getElementById("stuBio").value.trim()
  };

  const { error } = await supabaseClient.from("students").insert([payload]);
  if (error) return showToast(error.message);
  showToast("ছাত্রের তথ্য যুক্ত হয়েছে!");
  document.getElementById("studentForm").reset();
  await loadArchiveData();
  refreshAdminLists();
}

async function deleteMediaItem(id, storagePath, bucketName) {
  if (!isSupabaseConfigured) return;
  if (storagePath && bucketName) {
    await supabaseClient.storage.from(bucketName).remove([storagePath]);
  }
  const { error } = await supabaseClient.from("media_items").delete().eq("id", id);
  if (error) return showToast(error.message);
  showToast("মিডিয়া ফাইল মুছে ফেলা হয়েছে।");
  await loadArchiveData();
  refreshAdminLists();
}

// SUPER ADMIN: ADD/UPDATE ADMIN ROLES & NEXT BATCH HANDOVER
async function handleAddAdminRole(e) {
  e.preventDefault();
  if (!isSupabaseConfigured || !currentAdminProfile || currentAdminProfile.role !== "super_admin") return;
  const userId = document.getElementById("newAdminEmail").value.trim();
  const role = document.getElementById("newAdminRole").value;
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(userId)) return showToast("Supabase Auth থেকে ব্যবহারকারীর সঠিক User UID দিন।");
  const { error } = await supabaseClient.from("user_roles").upsert([{ user_id: userId, role }], { onConflict: "user_id" });
  if (error) return showToast("ত্রুটি: " + error.message);
  showToast("Admin role সংরক্ষিত হয়েছে।");
  document.getElementById("createAdminForm").reset();
  refreshAdminLists();
}

async function removeAdminRole(userId) {
  if (!isSupabaseConfigured || !currentAdminProfile || currentAdminProfile.role !== "super_admin") return;
  if (userId === currentAdminUser.id) return showToast("নিজের অ্যাকাউন্ট এখান থেকে সরানো যাবে না।");
  if (!confirm("এই Admin-এর অনুমতি সরাবেন?")) return;
  const { error } = await supabaseClient.from("user_roles").delete().eq("user_id", userId);
  if (error) return showToast(error.message);
  showToast("Admin role সরানো হয়েছে।");
  refreshAdminLists();
}

async function handleBatchHandover() {
  if (!isSupabaseConfigured || !currentAdminProfile || currentAdminProfile.role !== "super_admin") return;
  const nextId = document.getElementById("handoverEmail").value.trim();
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(nextId)) return showToast("পরবর্তী Super Admin-এর Supabase User UID দিন।");
  if (!confirm("নতুন UID-কে Super Admin করে আপনার বর্তমান অ্যাকাউন্ট Editor Admin করা হবে। নিশ্চিত?")) return;
  const { error: addErr } = await supabaseClient.from("user_roles").upsert([{ user_id: nextId, role: "super_admin" }], { onConflict: "user_id" });
  if (addErr) return showToast(addErr.message);
  const { error: demoteErr } = await supabaseClient.from("user_roles").update({ role: "editor_admin" }).eq("user_id", currentAdminUser.id);
  if (demoteErr) return showToast("নতুন Super Admin যুক্ত হয়েছে, তবে আপনার role পরিবর্তন হয়নি: " + demoteErr.message);
  showToast("দায়িত্ব হস্তান্তর সম্পন্ন হয়েছে।");
  await loadAdminProfile(currentAdminUser);
}

async function refreshAdminLists() {
  if (!isSupabaseConfigured) return;

  // 1. Memories List
  document.getElementById("adminMemoriesList").innerHTML = appState.memories.map(m => `
    <div class="manage-row">
      <div>
        <strong>${escapeHtml(m.title)}</strong>
        <div style="font-size:0.78rem;color:#555;">${m.section} • ${escapeHtml(m.date)} • ${escapeHtml(m.author)}</div>
      </div>
      <div class="manage-row-actions">
        <button class="btn-sm-edit" onclick="editMemoryRow('${m.id}')">Edit</button>
        <button class="btn-danger-sm" onclick="deleteMemoryRow('${m.id}')">Delete</button>
      </div>
    </div>
  `).join("");

  // 2. Pending Submissions
  const { data: pending } = await supabaseClient.from("memory_entries").select("*").eq("is_published", false);
  const pList = pending || [];
  document.getElementById("pendingCountBadge").textContent = pList.length;
  document.getElementById("pendingSubmissionsList").innerHTML = pList.length
    ? pList.map(p => `
      <div class="manage-row">
        <div style="max-width:70%;">
          <strong>${escapeHtml(p.title)}</strong> (${escapeHtml(p.author_name)} - ${escapeHtml(p.memory_date)})
          <p style="font-size:0.82rem;margin-top:4px;">${escapeHtml(p.content)}</p>
        </div>
        <div class="manage-row-actions">
          <button class="btn-sm-approve" onclick="approveSubmission('${p.id}')">Approve</button>
          <button class="btn-danger-sm" onclick="deleteMemoryRow('${p.id}')">Reject</button>
        </div>
      </div>
    `).join("")
    : `<p>কোনো অপেক্ষমাণ জমা নেই।</p>`;

  // 3. Students & Media
  document.getElementById("adminStudentsList").innerHTML = appState.students.map(s => `
    <div class="manage-row">
      <div><strong>${escapeHtml(s.name)}</strong> — ব্যাচ ${escapeHtml(s.batch)}</div>
    </div>
  `).join("");

  const { data: allMedia } = await supabaseClient.from("media_items").select("*").order("created_at", { ascending: false });
  document.getElementById("adminMediaList").innerHTML = (allMedia || []).map(item => `
    <div class="manage-row">
      <div><strong>[${item.media_type.toUpperCase()}]</strong> ${escapeHtml(item.title)} (${item.year})</div>
      <button class="btn-danger-sm" onclick="deleteMediaItem('${item.id}', '${item.file_path || ""}', '${item.bucket_name || ""}')">Delete</button>
    </div>
  `).join("");

  // 4. Admin Roles (Super Admin)
  if (currentAdminProfile && currentAdminProfile.role === "super_admin") {
    const { data: admins } = await supabaseClient.from("user_roles").select("*");
    document.getElementById("adminUsersList").innerHTML = (admins || []).map(a => `
      <div class="manage-row">
        <div>
          <strong>${escapeHtml(a.user_id)}</strong>
          <span class="badge-gold" style="margin-left:6px;">${a.role}</span>
        </div>
        <button class="btn-danger-sm" onclick="removeAdminRole('${a.user_id}')">Remove</button>
      </div>
    `).join("");
  }
}

// UTILITIES
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}

// INIT ON LOAD
window.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("jr_lang") || "bn";
  setLanguage(savedLang);
  loadArchiveData();
});
