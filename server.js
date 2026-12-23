const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const net = require("node:net");
const tls = require("node:tls");
const { DatabaseSync } = require("node:sqlite");

const root = __dirname;
const dataRoot = path.join(root, "data");
const uploadRoot = path.join(dataRoot, "uploads");
fs.mkdirSync(uploadRoot, { recursive: true });

const db = new DatabaseSync(path.join(dataRoot, "aqiq.sqlite"));
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
    detail TEXT, description TEXT, price INTEGER NOT NULL DEFAULT 0,
    image_url TEXT, model_url TEXT, model_format TEXT, model_assets_json TEXT, room_model_url TEXT,
    status TEXT NOT NULL DEFAULT 'active',
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY, value TEXT
  );
  CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT,
    service TEXT NOT NULL, room_type TEXT, city TEXT, budget TEXT,
    room_size TEXT, message TEXT, contact_method TEXT, photo_url TEXT,
    status TEXT NOT NULL DEFAULT 'new', notes TEXT,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, type TEXT NOT NULL,
    location TEXT, summary TEXT, image_url TEXT, images_json TEXT,
    model_url TEXT, model_format TEXT, model_assets_json TEXT,
    status TEXT NOT NULL DEFAULT 'active',
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
`);
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE, role TEXT NOT NULL DEFAULT 'employee',
    password_hash TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1,
    must_change_password INTEGER NOT NULL DEFAULT 0, is_owner INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS mail_messages (
    id TEXT PRIMARY KEY, sender_id TEXT, sender_name TEXT, sender_email TEXT,
    subject TEXT NOT NULL, body TEXT NOT NULL DEFAULT '', external_to_json TEXT,
    reply_to_id TEXT, sender_read INTEGER NOT NULL DEFAULT 1,
    sender_starred INTEGER NOT NULL DEFAULT 0, sender_archived INTEGER NOT NULL DEFAULT 0,
    sender_deleted INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS mail_recipients (
    message_id TEXT NOT NULL, user_id TEXT NOT NULL,
    is_read INTEGER NOT NULL DEFAULT 0, starred INTEGER NOT NULL DEFAULT 0,
    archived INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (message_id, user_id)
  );
  CREATE TABLE IF NOT EXISTS mail_attachments (
    id TEXT PRIMARY KEY, message_id TEXT NOT NULL, filename TEXT NOT NULL,
    stored_name TEXT NOT NULL, mime TEXT, size INTEGER NOT NULL DEFAULT 0
  );
`);
fs.mkdirSync(path.join(uploadRoot, "mail"), { recursive: true });
// Migration: designs gained multiple 3D render images (images_json).
if (!db.prepare("PRAGMA table_info(projects)").all().some(c => c.name === "images_json")) {
  db.exec("ALTER TABLE projects ADD COLUMN images_json TEXT");
}
// Migration: multi-format 3D uploads. Products and designs store the main
// model file, its format, and companion files (OBJ .mtl + textures).
for (const [table, columns] of [
  ["products", ["model_format", "model_assets_json"]],
  ["projects", ["model_url", "model_format", "model_assets_json"]],
]) {
  const existing = new Set(db.prepare(`PRAGMA table_info(${table})`).all().map(c => c.name));
  for (const column of columns) {
    if (!existing.has(column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} TEXT`);
  }
}
// Backfill the format for models uploaded before multi-format support.
for (const table of ["products", "projects"]) {
  const rows = db.prepare(`SELECT id, model_url FROM ${table} WHERE model_url IS NOT NULL AND (model_format IS NULL OR model_format='')`).all();
  const upd = db.prepare(`UPDATE ${table} SET model_format=? WHERE id=?`);
  for (const row of rows) {
    const ext = String(row.model_url).split("?")[0].split(".").pop().toLowerCase();
    if (ext) upd.run(ext, row.id);
  }
}

// Seed prices are in Saudi Riyal (SAR). They were converted from the original
// USD catalogue at 1 USD = 3.75 SAR, rounded to whole riyals.
const DEFAULT_PRODUCTS = [["classic-sofa", "Classic Sofa", "Sofas", "Elegant and comfortable", "Elegant and comfortable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2499, "assets/imported/classic-sofa.jpg"], ["modern-sofa", "Modern Sofa", "Sofas", "Luxurious and durable", "Luxurious and durable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 3299, "assets/imported/modern-sofa.jpg"], ["neo-classic", "Neo Classic", "Sofas", "Soft and inviting", "Soft and inviting. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1899, "assets/imported/neo-classic.jpg"], ["l-shaped-corner-sofa", "L-Shaped Corner Sofa", "Sofas", "Maximize your space", "Maximize your space. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 3799, "assets/imported/l-shaped-corner-sofa.jpg"], ["luxury-velvet-sofa", "Luxury Velvet Sofa", "Sofas", "Elegant and sophisticated", "Elegant and sophisticated. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2999, "assets/imported/luxury-velvet-sofa.jpg"], ["modular-sofa-set", "Modular Sofa Set", "Sofas", "Customizable configuration", "Customizable configuration. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 4299, "assets/imported/modular-sofa-set.jpg"], ["chaise-lounge-sofa", "Chaise Lounge Sofa", "Sofas", "Perfect for relaxation", "Perfect for relaxation. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 3499, "assets/imported/chaise-lounge-sofa.jpg"], ["convertible-sleeper-sofa", "Convertible Sleeper Sofa", "Sofas", "Comfort for guests", "Comfort for guests. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2799, "assets/imported/convertible-sleeper-sofa.jpg"], ["king-size-platform-bed", "King Size Platform Bed", "Beds", "Modern and minimalist", "Modern and minimalist. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1899, "assets/imported/king-size-platform-bed.jpg"], ["queen-upholstered-bed", "Queen Upholstered Bed", "Beds", "Plush and comfortable", "Plush and comfortable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2299, "assets/imported/queen-upholstered-bed.jpg"], ["luxury-canopy-bed", "Luxury Canopy Bed", "Beds", "Elegant and dramatic", "Elegant and dramatic. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 3499, "assets/imported/luxury-canopy-bed.jpg"], ["queen-size-bed", "Queen Size Bed", "Beds", "Practical and spacious", "Practical and spacious. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2599, "assets/imported/queen-size-bed.jpg"], ["kids-bunk-bed", "Kids Bunk Bed", "Beds", "Fun and space-saving", "Fun and space-saving. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1299, "assets/imported/kids-bunk-bed.jpg"], ["classic-sleigh-bed", "Classic Sleigh Bed", "Beds", "Timeless elegance", "Timeless elegance. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2899, "assets/imported/classic-sleigh-bed.jpg"], ["double-bed", "Double Bed", "Beds", "Statement piece", "Statement piece. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 3799, "assets/imported/double-bed.jpg"], ["versatile-daybed", "Versatile Daybed", "Beds", "Sofa by day, bed by night", "Sofa by day, bed by night. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1599, "assets/imported/versatile-daybed.jpg"], ["extendable-dining-table", "Extendable Dining Table", "Dining", "Perfect for gatherings", "Perfect for gatherings. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1799, "assets/imported/extendable-dining-table.jpg"], ["upholstered-dining-chairs", "Upholstered Dining Chairs", "Dining", "Set of 6 elegant chairs", "Set of 6 elegant chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1299, "assets/imported/upholstered-dining-chairs.jpg"], ["modern-bar-stools", "Modern Bar Stools", "Dining", "Set of 4 counter stools", "Set of 4 counter stools. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 899, "assets/imported/modern-bar-stools.jpg"], ["sideboard-buffet-cabinet", "Sideboard Buffet Cabinet", "Dining", "Ample storage space", "Ample storage space. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1499, "assets/imported/sideboard-buffet-cabinet.jpg"], ["round-dining-table", "Round Dining Table", "Dining", "Intimate dining experience", "Intimate dining experience. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1599, "assets/imported/round-dining-table.jpg"], ["dining-bench", "Dining Bench", "Dining", "Seats 3 comfortably", "Seats 3 comfortably. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 699, "assets/imported/dining-bench.jpg"], ["kitchen-island", "Kitchen Island", "Dining", "With storage and seating", "With storage and seating. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2299, "assets/imported/kitchen-island.jpg"], ["china-display-cabinet", "China Display Cabinet", "Dining", "Showcase your fine china", "Showcase your fine china. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1899, "assets/imported/china-display-cabinet.jpg"], ["executive-desk", "Executive Desk", "Office", "Spacious and professional", "Spacious and professional. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1299, "assets/imported/executive-desk.jpg"], ["ergonomic-office-chair", "Ergonomic Office Chair", "Office", "All-day comfort", "All-day comfort. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 599, "assets/imported/ergonomic-office-chair.jpg"], ["modular-bookshelf", "Modular Bookshelf", "Office", "Organize in style", "Organize in style. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 899, "assets/imported/modular-bookshelf.jpg"], ["lateral-filing-cabinet", "Lateral Filing Cabinet", "Office", "4-drawer storage solution", "4-drawer storage solution. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 499, "assets/imported/lateral-filing-cabinet.jpg"], ["adjustable-standing-desk", "Adjustable Standing Desk", "Office", "Electric height adjustment", "Electric height adjustment. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1099, "assets/imported/adjustable-standing-desk.jpg"], ["conference-table", "Conference Table", "Office", "Seats 8 comfortably", "Seats 8 comfortably. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2499, "assets/imported/conference-table.jpg"], ["office-credenza", "Office Credenza", "Office", "Elegant storage solution", "Elegant storage solution. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1199, "assets/imported/office-credenza.jpg"], ["visitor-chair-set", "Visitor Chair Set", "Office", "Set of 2 comfortable chairs", "Set of 2 comfortable chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 799, "assets/imported/visitor-chair-set.jpg"], ["7-piece-patio-set", "7-Piece Patio Set", "Outdoor", "Table, 6 chairs, and umbrella", "Table, 6 chairs, and umbrella. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1599, "assets/imported/7-piece-patio-set.jpg"], ["outdoor-sectional-sofa", "Outdoor Sectional Sofa", "Outdoor", "Weather-resistant fabric", "Weather-resistant fabric. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 2299, "assets/imported/outdoor-sectional-sofa.jpg"], ["outdoor-dining-set", "Outdoor Dining Set", "Outdoor", "Rattan table and chairs", "Rattan table and chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1299, "assets/imported/outdoor-dining-set.jpg"], ["adjustable-sun-lounger", "Adjustable Sun Lounger", "Outdoor", "Perfect for poolside", "Perfect for poolside. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 499, "assets/imported/adjustable-sun-lounger.jpg"], ["outdoor-fire-pit-set", "Outdoor Fire Pit Set", "Outdoor", "With 4 comfortable chairs", "With 4 comfortable chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1199, "assets/imported/outdoor-fire-pit-set.jpg"], ["hanging-swing-chair", "Hanging Swing Chair", "Outdoor", "Relaxing cocoon style", "Relaxing cocoon style. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 399, "assets/imported/hanging-swing-chair.jpg"], ["outdoor-bar-set", "Outdoor Bar Set", "Outdoor", "Bar table with 4 stools", "Bar table with 4 stools. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 899, "assets/imported/outdoor-bar-set.jpg"], ["outdoor-daybed", "Outdoor Daybed", "Outdoor", "With canopy and cushions", "With canopy and cushions. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", 1499, "assets/imported/outdoor-daybed.jpg"]];
const DEFAULT_PROJECTS = [["project-snap-fitness-gym", "Snap Fitness Gym", "Commercial", "Riyadh, Saudi Arabia", "Modern fitness center with state-of-the-art equipment · 1200 SQM · Riyadh, Saudi Arabia", "assets/imported/project-snap-fitness-gym.jpg", ["assets/imported/project-snap-fitness-gym.jpg"]], ["project-tunelife-studio", "TuneLife Studio", "Commercial", "Riyadh, Saudi Arabia", "Creative studio space with acoustic optimization · 950 SQM · Riyadh, Saudi Arabia", "assets/imported/project-tunelife-studio.jpg", ["assets/imported/project-tunelife-studio.jpg"]], ["project-luxury-duplex-apartment", "Luxury Duplex Apartment", "Residential", "Al Khobar, Saudi Arabia", "Spacious residential design with premium finishes · 370 SQM · Al Khobar, Saudi Arabia", "assets/imported/project-luxury-duplex-apartment.jpg", ["assets/imported/project-luxury-duplex-apartment.jpg"]], ["project-modern-office-space", "Modern Office Space", "Commercial", "Riyadh, Saudi Arabia", "Innovative workspace with collaborative zones · 800 SQM · Riyadh, Saudi Arabia", "assets/imported/project-modern-office-space.jpg", ["assets/imported/project-modern-office-space.jpg"]], ["project-fine-dining-restaurant", "Fine Dining Restaurant", "Hospitality", "Jeddah, Saudi Arabia", "Elegant restaurant with sophisticated ambiance · 650 SQM · Jeddah, Saudi Arabia", "assets/imported/project-fine-dining-restaurant.jpg", ["assets/imported/project-fine-dining-restaurant.jpg"]], ["project-contemporary-villa", "Contemporary Villa", "Residential", "Riyadh, Saudi Arabia", "Luxury villa with modern architectural elements · 1200 SQM · Riyadh, Saudi Arabia", "assets/imported/project-contemporary-villa.jpg", ["assets/imported/project-contemporary-villa.jpg"]]];
// Editable website text (EN + AR) and contact/location settings, stored as
// JSON in the settings table. Defaults match the shipped copy, so a fresh
// install looks unchanged. Values are plain text; the storefront escapes
// them, and *word* renders as gold italic in headlines.
const CONTENT_FIELDS = [
  "announcement","heroEyebrow","heroHeadline","heroDescription","heroCtaExplore","heroCtaDesigns","heroCtaPhoto",
  "slideCaption1","slideCaption2","slideCaption3","slideCaption4",
  "collectionEyebrow","collectionTitle","piecesEyebrow","piecesTitle",
  "servicesEyebrow","servicesTitle","servicesIntro",
  "designsEyebrow","designsTitle","designsIntro",
  "studioEyebrow","studioTitle","showroomEyebrow","showroomTitle","showroomText",
  "storyEyebrow","storyTitle","newsletterEyebrow","newsletterTitle","newsletterText",
  "footerTagline","footerCopyright",
];
const DEFAULT_CONTENT = {
  en: {
    announcement: "Furniture made for the feeling of home",
    heroEyebrow: "AQIQ · Furniture & Designs",
    heroHeadline: "Make room\nfor *living.*",
    heroDescription: "Sculptural pieces in deep tones and brushed gold — furniture composed like jewellery for the home, made to be lived in beautifully, every day.",
    heroCtaExplore: "Explore the collection",
    heroCtaDesigns: "View designs & 3D renders",
    heroCtaPhoto: "Try your photo →",
    slideCaption1: "Nº 01 · The Living Room", slideCaption2: "Nº 02 · The Bedroom",
    slideCaption3: "Nº 03 · The Dining Room", slideCaption4: "Nº 04 · The Showroom",
    collectionEyebrow: "Consider this your invitation",
    collectionTitle: "Find your *somewhere.*",
    piecesEyebrow: "A few things we love",
    piecesTitle: "Everyday, *elevated.*",
    servicesEyebrow: "Interior design services",
    servicesTitle: "We design *your* space.",
    servicesIntro: "Tell us about your room and our studio will shape it around how you live — layout, furniture, colours and finishing touches.",
    designsEyebrow: "New designs from the studio",
    designsTitle: "Designs & *3D renders.*",
    designsIntro: "Tap any design to preview its renders up close.",
    studioEyebrow: "AQIQ virtual studio",
    studioTitle: "See it in *your* room.",
    showroomEyebrow: "Try before you fall in love",
    showroomTitle: "See it in\na *room.*",
    showroomText: "Some things you just have to see at home. Step into our virtual room, find your favorite piece, and make yourself comfortable.",
    storyEyebrow: "A little more about us",
    storyTitle: "Home is a feeling.\nLet's help you *find it.*",
    newsletterEyebrow: "Letters from home",
    newsletterTitle: "A little more *lovely.*",
    newsletterText: "New arrivals, thoughtful finds, and small ways to make home feel like you.",
    footerTagline: "Furniture for\nthe moments that matter.",
    footerCopyright: "© 2026 AQIQ Furniture & Designs",
  },
  ar: {
    announcement: "أثاث صُنع ليشعرك بدفء البيت",
    heroEyebrow: "عقيق · أثاث وتصاميم",
    heroHeadline: "اصنع مساحة\nمن أجل *الحياة.*",
    heroDescription: "قطع نحتية بدرجات عميقة وذهب مصقول — أثاث يُركَّب كالمجوهرات للمنزل، صُنع ليُعاش بجمال كل يوم.",
    heroCtaExplore: "استكشف المجموعة ↗",
    heroCtaDesigns: "التصاميم والرندرات ثلاثية الأبعاد",
    heroCtaPhoto: "جرّب صورتك ←",
    slideCaption1: "رقم ٠١ · غرفة المعيشة", slideCaption2: "رقم ٠٢ · غرفة النوم",
    slideCaption3: "رقم ٠٣ · غرفة الطعام", slideCaption4: "رقم ٠٤ · صالة العرض",
    collectionEyebrow: "اعتبر هذه دعوتك",
    collectionTitle: "اعثر على *مكانك.*",
    piecesEyebrow: "بعض الأشياء التي نحبها",
    piecesTitle: "كل يوم، *بمستوى أرقى.*",
    servicesEyebrow: "خدمات التصميم الداخلي",
    servicesTitle: "نصمم *مساحتك.*",
    servicesIntro: "أخبرنا عن غرفتك وسيشكّلها استوديونا حول أسلوب حياتك — التوزيع والأثاث والألوان واللمسات الأخيرة.",
    designsEyebrow: "تصاميم جديدة من الاستوديو",
    designsTitle: "التصاميم و*الرندرات ثلاثية الأبعاد.*",
    designsIntro: "اضغط على أي تصميم لمعاينة رندراته عن قرب.",
    studioEyebrow: "استوديو عقيق الافتراضي",
    studioTitle: "شاهدها في *غرفتك.*",
    showroomEyebrow: "جرّب قبل أن تقع في الحب",
    showroomTitle: "شاهدها داخل\n*غرفة.*",
    showroomText: "بعض الأشياء يجب أن تراها في بيتك. ادخل غرفتنا الافتراضية، واعثر على قطعتك المفضلة، واجعل نفسك مرتاحًا.",
    storyEyebrow: "نبذة عنا",
    storyTitle: "البيت شعور.\nدعنا نساعدك في *العثور عليه.*",
    newsletterEyebrow: "رسائل من البيت",
    newsletterTitle: "قليل من *الجمال الإضافي.*",
    newsletterText: "وصل حديثًا، واكتشافات جميلة، وطرق صغيرة لجعل البيت يشبهك.",
    footerTagline: "أثاث من أجل\nاللحظات المهمة.",
    footerCopyright: "© 2026 عقيق للأثاث والتصاميم",
  },
};
const CONTACT_FIELDS = ["businessName","phone","whatsapp","email","address","city","workingHours","mapsUrl","instagramUrl","tiktokUrl","xUrl","facebookUrl"];
const DEFAULT_CONTACT = {
  businessName: "AQIQ Furniture & Designs", phone: "+966 51 143 5450", whatsapp: "+966 51 143 5450", email: "info@aqiqdesigns.com",
  address: "Building No: 7348, Al Najah Street, Al Munisiyah Dist, 4380", city: "Riyadh, Saudi Arabia", workingHours: "Saturday – Thursday: 9:00 AM – 9:00 PM · Friday: 4:00 PM – 9:00 PM", mapsUrl: "",
  instagramUrl: "", tiktokUrl: "", xUrl: "", facebookUrl: "",
};
function storedJson(key) {
  try {
    const row = db.prepare("SELECT value FROM settings WHERE key=?").get(key);
    return row?.value ? JSON.parse(row.value) : null;
  } catch { return null; }
}
function siteContent() {
  const stored = storedJson("site_content_json") || {};
  const out = { en: { ...DEFAULT_CONTENT.en }, ar: { ...DEFAULT_CONTENT.ar } };
  for (const lang of ["en", "ar"]) {
    if (stored[lang] && typeof stored[lang] === "object") {
      for (const field of CONTENT_FIELDS) {
        if (typeof stored[lang][field] === "string" && stored[lang][field].trim()) out[lang][field] = stored[lang][field];
      }
    }
  }
  return out;
}
function contactSettings() {
  const stored = storedJson("contact_settings_json") || {};
  const out = { ...DEFAULT_CONTACT };
  for (const field of CONTACT_FIELDS) {
    if (typeof stored[field] === "string") out[field] = stored[field];
  }
  return out;
}
const DEFAULT_CATEGORIES = {
  furniture: [
    { id: "sofas", en: "Sofas", ar: "الكنب" }, { id: "beds", en: "Beds", ar: "الأسرة" },
    { id: "dining", en: "Dining", ar: "الطعام" }, { id: "office", en: "Office", ar: "المكتب" },
    { id: "outdoor", en: "Outdoor", ar: "الخارجي" },
  ],
  designs: [
    { id: "commercial", en: "Commercial", ar: "تجاري" }, { id: "residential", en: "Residential", ar: "سكني" },
    { id: "hospitality", en: "Hospitality", ar: "ضيافة" }, { id: "living", en: "Living", ar: "المعيشة" },
    { id: "bedroom", en: "Bedroom", ar: "النوم" }, { id: "kitchen", en: "Kitchen", ar: "المطبخ" },
    { id: "office", en: "Office", ar: "المكتب" },
  ],
};
function slugCategory(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "category";
}
function sanitizeCategories(input) {
  const out = {};
  for (const group of ["furniture", "designs"]) {
    const src = Array.isArray(input?.[group]) ? input[group] : DEFAULT_CATEGORIES[group];
    const seen = new Set(); const list = [];
    for (const item of src.slice(0, 40)) {
      const en = cleanPlainText(item?.en ?? "", 60);
      if (!en) continue;
      let id = slugCategory(item?.id || en); let n = 2; const base = id;
      while (seen.has(id)) { id = `${base}-${n}`; n += 1; }
      seen.add(id);
      list.push({ id, en, ar: cleanPlainText(item?.ar ?? "", 60) || en });
    }
    out[group] = list.length ? list : DEFAULT_CATEGORIES[group];
  }
  return out;
}
function categorySettings() {
  return sanitizeCategories(storedJson("categories_json") || DEFAULT_CATEGORIES);
}
function cleanPlainText(value, max) {
  // Plain text only: strip angle brackets and control chars (newlines kept).
  return String(value ?? "").replace(/[<>]/g, "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

const DEFAULT_REVIEWS = [{"id": "review-aisha-al-malki", "name": "Aisha Al-Malki — Riyadh", "rating": 5, "productId": "", "text": "Aqiq Furniture transformed my living room into a luxurious and comfortable space. The quality and design are exceptional.", "textAr": "حوّلت عقيق للأثاث غرفة معيشتي إلى مساحة فاخرة ومريحة. الجودة والتصميم استثنائيان.", "status": "published"}, {"id": "review-omar-al-faisal", "name": "Omar Al-Faisal — Jeddah", "rating": 5, "productId": "", "text": "I am very satisfied with the bedroom set. The delivery was fast, and the team was professional.", "textAr": "أنا راضٍ جداً عن طقم غرفة النوم. كان التوصيل سريعاً والفريق محترفاً.", "status": "published"}, {"id": "review-layla-al-rashid", "name": "Layla Al-Rashid — Dammam", "rating": 5, "productId": "", "text": "The office furniture is both stylish and functional. It has greatly improved my workspace.", "textAr": "أثاث المكتب أنيق وعملي في آن واحد، وقد حسّن مساحة عملي كثيراً.", "status": "published"}];
function sanitizeOffers(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 50).filter(o => o && typeof o === "object").map(o => ({
    id: cleanPlainText(o.id, 80) || `offer-${Math.random().toString(36).slice(2, 9)}`,
    title: cleanPlainText(o.title, 120), titleAr: cleanPlainText(o.titleAr, 120),
    desc: cleanPlainText(o.desc, 400), descAr: cleanPlainText(o.descAr, 400),
    productId: cleanPlainText(o.productId || "all", 80),
    percent: Math.min(90, Math.max(0, Math.round(+o.percent || 0))) || null,
    salePrice: Math.max(0, Math.round(+o.salePrice || 0)) || null,
    badge: cleanPlainText(o.badge, 30), code: cleanPlainText(o.code, 30).toUpperCase(),
    start: /^\d{4}-\d{2}-\d{2}$/.test(o.start || "") ? o.start : "",
    end: /^\d{4}-\d{2}-\d{2}$/.test(o.end || "") ? o.end : "",
    active: o.active !== false,
  })).filter(o => o.title && (o.percent || o.salePrice));
}
function sanitizeReviews(list) {
  if (!Array.isArray(list)) return DEFAULT_REVIEWS;
  return list.slice(0, 500).filter(r => r && typeof r === "object").map(r => ({
    id: cleanPlainText(r.id, 80) || `review-${Math.random().toString(36).slice(2, 9)}`,
    name: cleanPlainText(r.name, 80), rating: Math.min(5, Math.max(1, Math.round(+r.rating || 5))),
    productId: cleanPlainText(r.productId || "", 80),
    text: cleanPlainText(r.text, 800), textAr: cleanPlainText(r.textAr, 800),
    status: ["published", "pending", "hidden"].includes(r.status) ? r.status : "pending",
    sample: !!r.sample,
  })).filter(r => r.name && r.text);
}
function offerSettings() { return sanitizeOffers(storedJson("offers_json") || []); }
const DEFAULT_FAQS = [
 {id:"faq-delivery",q:"Do you deliver and install the furniture?",qAr:"هل تقومون بتوصيل الأثاث وتركيبه؟",a:"Yes. Our white-glove delivery team brings your piece to your room, places and styles it, and takes the packaging away. Delivery areas and timing are confirmed with you when you order — message us on WhatsApp with your city and we will confirm the details.",aAr:"نعم. يقوم فريق التوصيل الفاخر لدينا بإحضار القطعة إلى غرفتك ووضعها وتنسيقها وإزالة التغليف. يتم تأكيد مناطق التوصيل والمواعيد معك عند الطلب — راسلنا على واتساب مع اسم مدينتك وسنؤكد لك التفاصيل.",status:"published",sample:true},
 {id:"faq-warranty",q:"What warranty do I get?",qAr:"ما الضمان الذي أحصل عليه؟",a:"Our pieces carry a ten-year craft warranty on frames, joinery and finishes. If anything ever falters, contact us and we will arrange the repair. Keep your order details so we can find your piece quickly.",aAr:"تتمتع قطعنا بضمان حرفي لمدة عشر سنوات على الهياكل والوصلات والتشطيبات. إذا حدث أي خلل، تواصل معنا وسنرتب الإصلاح. احتفظ بتفاصيل طلبك حتى نجد قطعتك بسرعة.",status:"published",sample:true},
 {id:"faq-custom",q:"Can you design a custom piece or a full room for me?",qAr:"هل يمكنكم تصميم قطعة خاصة أو غرفة كاملة لي؟",a:"Yes — that is our favourite work. Start with the inquiry form on this page or a WhatsApp message: tell us the room, your city, budget range and the mood you love. A designer will reply, prepare ideas and 3D renders, and refine them with you before anything is made.",aAr:"نعم — هذا هو عملنا المفضل. ابدأ بنموذج الاستفسار في هذه الصفحة أو برسالة واتساب: أخبرنا بالغرفة ومدينتك ونطاق الميزانية والأجواء التي تحبها. سيرد عليك مصمم ويجهز الأفكار والتصاميم ثلاثية الأبعاد ويطورها معك قبل تنفيذ أي شيء.",status:"published",sample:true},
 {id:"faq-payment",q:"How do I pay, and are prices in Saudi Riyal?",qAr:"كيف أدفع، وهل الأسعار بالريال السعودي؟",a:"All prices on this website are in Saudi Riyal (SAR). When you order — in the showroom, by phone or on WhatsApp — our team will confirm the available payment methods and the total, including any delivery, before you pay.",aAr:"جميع الأسعار في هذا الموقع بالريال السعودي. عند الطلب — في المعرض أو بالهاتف أو عبر واتساب — سيؤكد لك فريقنا طرق الدفع المتاحة والمبلغ الإجمالي، بما في ذلك أي توصيل، قبل أن تدفع.",status:"published",sample:true},
 {id:"faq-returns",q:"What if the piece is not right for my room?",qAr:"ماذا لو لم تناسب القطعة غرفتي؟",a:"Talk to us first — we want the piece to live beautifully in your home. Contact our team as soon as you can after delivery and we will explain the exchange and return options for your order and help you find a better fit.",aAr:"تحدث معنا أولاً — نريد أن تعيش القطعة بجمال في منزلك. تواصل مع فريقنا في أقرب وقت بعد التوصيل وسنشرح لك خيارات الاستبدال والإرجاع لطلبك ونساعدك في إيجاد الأنسب.",status:"published",sample:true},
 {id:"faq-3d",q:"How does the 3D preview work?",qAr:"كيف تعمل المعاينة ثلاثية الأبعاد؟",a:"Designs and furniture with a 3D file show a “View in 3D” button — drag to rotate the piece, pinch or scroll to zoom, and preview it against a living room, bedroom, kitchen or office backdrop. You can also upload a photo of a piece to place it in a room scene before you decide.",aAr:"التصاميم والأثاث التي تحتوي على ملف ثلاثي الأبعاد تظهر زر «عرض ثلاثي الأبعاد» — اسحب لتدوير القطعة، وقرّب بالإصبعين أو بالتمرير، وعاينها أمام خلفية غرفة معيشة أو نوم أو مطبخ أو مكتب. يمكنك أيضاً رفع صورة قطعة لوضعها في مشهد غرفة قبل اتخاذ القرار.",status:"published",sample:true}];
function sanitizeFaqs(list) {
  if (!Array.isArray(list)) return DEFAULT_FAQS;
  return list.slice(0, 100).filter(f => f && typeof f === "object").map(f => ({
    id: cleanPlainText(f.id, 80) || `faq-${Math.random().toString(36).slice(2, 9)}`,
    q: cleanPlainText(f.q, 200), qAr: cleanPlainText(f.qAr, 200),
    a: cleanPlainText(f.a, 1200), aAr: cleanPlainText(f.aAr, 1200),
    status: f.status === "hidden" ? "hidden" : "published",
    sample: !!f.sample,
  })).filter(f => f.q && f.a);
}
function faqSettings() { return sanitizeFaqs(storedJson("faqs_json") ?? DEFAULT_FAQS); }

const DEFAULT_TOUR = [
 {id:"tour-arrival",room:"Arrival",roomAr:"الوصول",headline:"Make room for living.",headlineAr:"اصنع مساحة للحياة.",text:"Welcome to AQIQ — step inside and walk through the rooms.",textAr:"أهلاً بك في عقيق — ادخل وتجوّل بين الغرف.",image:"i1",status:"published"},
 {id:"tour-entrance",room:"Entrance",roomAr:"المدخل",headline:"An entrance that embraces.",headlineAr:"مدخل يحتضنك.",text:"Dark tones, warm light and a first impression that lingers.",textAr:"ألوان داكنة وضوء دافئ وانطباع أول يبقى.",image:"i7",status:"published"},
 {id:"tour-living",room:"Living",roomAr:"المعيشة",headline:"The Signature Living Room",headlineAr:"غرفة المعيشة المميزة",text:"Deep tones and brushed gold, composed for long afternoons.",textAr:"ألوان عميقة وذهب مصقول، مصممة لأمسيات طويلة.",image:"i3",status:"published"},
 {id:"tour-lounge",room:"Lounge",roomAr:"الاستراحة",headline:"A corner of your own.",headlineAr:"ركن خاص بك.",text:"Sculptural chairs and quiet light — a place to pause.",textAr:"كراسٍ منحوتة وضوء هادئ — مكان للتوقف قليلاً.",image:"i6",status:"published"},
 {id:"tour-dining",room:"Dining",roomAr:"الطعام",headline:"The Gather Dining Room",headlineAr:"غرفة طعام للاجتماع",text:"Honest wood and gentle curves. Room for one more, always.",textAr:"خشب صادق ومنحنيات لطيفة. مكان لشخص آخر دائماً.",image:"i4",status:"published"},
 {id:"tour-kitchen",room:"Kitchen",roomAr:"المطبخ",headline:"Composed for gathering.",headlineAr:"مصمم للاجتماع.",text:"Kitchens and dining spaces designed around the people you love.",textAr:"مطابخ ومساحات طعام مصممة حول من تحب.",image:"i5",status:"published"},
 {id:"tour-bedroom",room:"Bedroom",roomAr:"النوم",headline:"The Slow Morning Bedroom",headlineAr:"غرفة نوم الصباح الهادئ",text:"Rest, composed in soft light — wake up a little slower.",textAr:"راحة تتشكل في ضوء ناعم — استيقظ على مهل أكثر.",image:"i9",status:"published"},
 {id:"tour-master",room:"Master Suite",roomAr:"الجناح الرئيسي",headline:"Sleep in quiet luxury.",headlineAr:"نم في فخامة هادئة.",text:"A warm, grounded frame with a thoughtful profile.",textAr:"إطار دافئ وراسخ بملامح مدروسة.",image:"i2",status:"published"},
 {id:"tour-finale",room:"Finale",roomAr:"الختام",headline:"Your home, composed by AQIQ.",headlineAr:"منزلك، من تصميم عقيق.",text:"Explore the collection, or ask our designers to compose your room.",textAr:"اكتشف المجموعة، أو اطلب من مصممينا تصميم غرفتك.",image:"i0",status:"published"}];
function sanitizeTour(list) {
  if (!Array.isArray(list)) return DEFAULT_TOUR;
  return list.slice(0, 40).filter(x => x && typeof x === "object").map(x => {
    let image = typeof x.image === "string" ? x.image.trim() : "";
    if (!/^i\d{1,2}$/.test(image) && !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image.slice(0, 60) + image.slice(60).replace(/[^A-Za-z0-9+/=]/g, "")) && !/^https:\/\/[^\s"'<>]+$/.test(image)) image = "i3";
    if (image.length > 950000) image = "i3";
    return {
      id: cleanPlainText(x.id, 80) || `tour-${Math.random().toString(36).slice(2, 9)}`,
      room: cleanPlainText(x.room, 60), roomAr: cleanPlainText(x.roomAr, 60),
      headline: cleanPlainText(x.headline, 120), headlineAr: cleanPlainText(x.headlineAr, 120),
      text: cleanPlainText(x.text, 300), textAr: cleanPlainText(x.textAr, 300),
      image, status: x.status === "hidden" ? "hidden" : "published",
    };
  }).filter(x => x.room && x.headline);
}
function tourSettings() { return sanitizeTour(storedJson("tour_json") ?? DEFAULT_TOUR); }


function reviewSettings() { return sanitizeReviews(storedJson("reviews_json") ?? DEFAULT_REVIEWS); }

function cleanDocDate(v) { return /^\d{4}-\d{2}-\d{2}$/.test(v || "") ? v : ""; }
function cleanMoney(v, max = 100000000) { const n = Math.round((+v || 0) * 100) / 100; return Math.min(max, Math.max(0, n)); }
function sanitizeDocuments(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 1000).filter(d => d && typeof d === "object").map(d => ({
    id: cleanPlainText(d.id, 80) || `doc-${Math.random().toString(36).slice(2, 9)}`,
    type: d.type === "quotation" ? "quotation" : "invoice",
    number: cleanPlainText(d.number, 40),
    date: cleanDocDate(d.date), dueDate: cleanDocDate(d.dueDate),
    status: ["Draft","Sent","Paid","Partial","Overdue","Accepted","Rejected","Expired"].includes(d.status) ? d.status : "Draft",
    client: {
      name: cleanPlainText(d.client?.name, 120), phone: cleanPlainText(d.client?.phone, 40),
      email: cleanPlainText(d.client?.email, 160), address: cleanPlainText(d.client?.address, 300),
    },
    items: (Array.isArray(d.items) ? d.items : []).slice(0, 200).map(it => ({
      desc: cleanPlainText(it?.desc, 300), descAr: cleanPlainText(it?.descAr, 300),
      qty: Math.min(100000, Math.max(0, +it?.qty || 0)),
      price: cleanMoney(it?.price),
      discount: Math.min(100, Math.max(0, +it?.discount || 0)),
    })).filter(it => it.desc && it.qty > 0),
    delivery: cleanMoney(d.delivery),
    vatRate: Math.min(100, Math.max(0, +d.vatRate || 0)),
    paid: cleanMoney(d.paid),
    notes: cleanPlainText(d.notes, 1000), terms: cleanPlainText(d.terms, 3000),
    createdAt: cleanPlainText(d.createdAt, 40), updatedAt: cleanPlainText(d.updatedAt, 40),
  })).filter(d => d.number && d.client.name && d.items.length);
}
const DOC_SETTINGS_TEXT = ["company","companyAr","logoText","address","addressAr","phone","whatsapp","email","website","vatNumber","crNumber","bankName","iban","accountName","invoiceTitle","invoiceTitleAr","quotationTitle","quotationTitleAr","invoiceFooter","invoiceFooterAr","quotationFooter","quotationFooterAr","terms","termsAr","invoicePrefix","quotationPrefix","currency","signatureName","signatureTitle","signatureTitleAr"];
function sanitizeDocSettings(input) {
  const src = input && typeof input === "object" ? input : {};
  const out = {};
  for (const f of DOC_SETTINGS_TEXT) out[f] = cleanPlainText(src[f] ?? "", f.includes("terms") || f.includes("Footer") ? 3000 : 300);
  out.nextInvoice = Math.max(1, Math.round(+src.nextInvoice || 1));
  out.nextQuotation = Math.max(1, Math.round(+src.nextQuotation || 1));
  out.defaultVat = Math.min(100, Math.max(0, +src.defaultVat || 0));
  if (!out.currency) out.currency = "SAR";
  if (!out.invoicePrefix) out.invoicePrefix = "INV-";
  if (!out.quotationPrefix) out.quotationPrefix = "QUO-";
  return out;
}
function documentSettings() { return sanitizeDocuments(storedJson("documents_json") || []); }
function docSettings() { return sanitizeDocSettings(storedJson("doc_settings_json") || {}); }

function validateSiteSettings(body) {
  const contentIn = body?.content, contactIn = body?.contact;
  if (!contentIn || typeof contentIn !== "object" || !contactIn || typeof contactIn !== "object") {
    throw Object.assign(new Error("Send both website text and contact settings."), { status: 400 });
  }
  const content = { en: {}, ar: {} };
  for (const lang of ["en", "ar"]) {
    const src = contentIn[lang] && typeof contentIn[lang] === "object" ? contentIn[lang] : {};
    for (const field of CONTENT_FIELDS) {
      const value = cleanPlainText(src[field] ?? DEFAULT_CONTENT[lang][field], field.includes("Description") || field.includes("Intro") || field.includes("Text") ? 600 : 220);
      content[lang][field] = value || DEFAULT_CONTENT[lang][field];
    }
  }
  const contact = {};
  for (const field of CONTACT_FIELDS) contact[field] = cleanPlainText(contactIn[field] ?? "", 300);
  if (!contact.businessName) contact.businessName = DEFAULT_CONTACT.businessName;
  for (const field of ["phone", "whatsapp"]) {
    if (contact[field] && (!/^[+()\-\s\d]{7,30}$/.test(contact[field]) || contact[field].replace(/\D/g, "").length < 7)) {
      throw Object.assign(new Error("Please check the phone / WhatsApp number."), { status: 400 });
    }
  }
  if (contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    throw Object.assign(new Error("Please check the email address."), { status: 400 });
  }
  for (const field of ["mapsUrl", "instagramUrl", "tiktokUrl", "xUrl", "facebookUrl"]) {
    if (!contact[field]) continue;
    let url;
    try { url = new URL(contact[field]); } catch { url = null; }
    if (!url || !["http:", "https:"].includes(url.protocol)) {
      throw Object.assign(new Error("Links must be valid http(s) URLs."), { status: 400 });
    }
    contact[field] = url.toString();
  }
  return { content, contact, categories: body?.categories ? sanitizeCategories(body.categories) : categorySettings(), offers: Array.isArray(body?.offers) ? sanitizeOffers(body.offers) : offerSettings(), reviews: Array.isArray(body?.reviews) ? sanitizeReviews(body.reviews) : reviewSettings(), faqs: Array.isArray(body?.faqs) ? sanitizeFaqs(body.faqs) : faqSettings(), tour: Array.isArray(body?.tour) ? sanitizeTour(body.tour) : tourSettings(), documents: Array.isArray(body?.documents) ? sanitizeDocuments(body.documents) : documentSettings(), docSettings: body?.docSettings ? sanitizeDocSettings(body.docSettings) : docSettings() };
}

// The bundled 360 demo sofa was removed at the owner's request. On upgrade,
// retire only that seeded demo product (by id); the owner's own products are
// never touched. The optional multi-format 3D viewer remains for uploaded designs/furniture.
function removeDemoProduct() {
  db.prepare("UPDATE products SET status='deleted', updated_at=? WHERE id='velvet-sofa-360-demo' AND status != 'deleted'")
    .run(new Date().toISOString());
}
function seedIfEmpty() {
  const ts = new Date().toISOString();
  if (db.prepare("SELECT COUNT(*) AS n FROM products").get().n === 0) {
    const ins = db.prepare("INSERT INTO products (id,name,category,detail,description,price,image_url,model_url,room_model_url,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,NULL,NULL,'active',?,?)");
    for (const p of DEFAULT_PRODUCTS) ins.run(...p, ts, ts);
  }
  if (db.prepare("SELECT COUNT(*) AS n FROM projects").get().n === 0) {
    const ins = db.prepare("INSERT INTO projects (id,title,type,location,summary,image_url,images_json,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,'active',?,?)");
    for (const p of DEFAULT_PROJECTS) ins.run(p[0], p[1], p[2], p[3], p[4], p[5], JSON.stringify(p[6]), ts, ts);
  }
  // Backfill render galleries for the seeded designs on existing databases.
  const backfill = db.prepare("UPDATE projects SET images_json=? WHERE id=? AND (images_json IS NULL OR images_json='' OR images_json='[]')");
  for (const p of DEFAULT_PROJECTS) backfill.run(JSON.stringify(p[6]), p[0]);
}
// One-time USD -> SAR price migration for databases created before the
// currency switch. Fresh installs seed SAR prices directly (see
// DEFAULT_PRODUCTS) and only record the flag. Existing
// databases have every product price converted once at 1 USD = 3.75 SAR,
// rounded to whole riyals, inside a transaction together with the flag —
// so restarts never re-convert, and prices edited in the dashboard after
// the migration (already in SAR) are never touched again.
function migratePricesToSar() {
  const flag = db.prepare("SELECT value FROM settings WHERE key='currency'").get();
  if (flag?.value === "SAR") return;
  db.exec("BEGIN IMMEDIATE");
  try {
    const existing = db.prepare("SELECT COUNT(*) AS n FROM products").get().n;
    if (existing > 0) {
      db.prepare("UPDATE products SET price = CAST(ROUND(price * 3.75) AS INTEGER)").run();
      console.log(`AQIQ: converted ${existing} existing product price(s) from USD to SAR (1 USD = 3.75 SAR).`);
    }
    db.prepare("INSERT INTO settings (key, value) VALUES ('currency', 'SAR') ON CONFLICT(key) DO UPDATE SET value='SAR'").run();
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
removeDemoProduct();
migratePricesToSar();
seedIfEmpty();

// Admin credentials: environment variables (hosting) OR a first-run account
// created in the dashboard and stored in the database as a salted scrypt
// hash. There is never a default password.
const envAdminUser = process.env.ADMIN_USERNAME || process.env.AQIQ_ADMIN_USER || "admin";
const envAdminPassword = process.env.ADMIN_PASSWORD || process.env.AQIQ_ADMIN_PASSWORD || "";
const envAdminConfigured = envAdminPassword.length >= 8;
function storedAdmin() {
  const rows = db.prepare("SELECT key, value FROM settings WHERE key IN ('admin_username','admin_password_hash')").all();
  const map = Object.fromEntries(rows.map(r => [r.key, r.value]));
  return map.admin_username && map.admin_password_hash
    ? { username: map.admin_username, passwordHash: map.admin_password_hash } : null;
}
const adminConfigured = () => envAdminConfigured || Boolean(storedAdmin()) || Boolean(db.prepare("SELECT id FROM users LIMIT 1").get());
const adminSource = () => envAdminConfigured ? "environment" : (storedAdmin() ? "database" : null);
if (!adminConfigured()) {
  console.warn("AQIQ: no dashboard account yet. Open /admin.html to create your username and password, or set ADMIN_USERNAME and ADMIN_PASSWORD environment variables. See README.md.");
}
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(String(password), salt, 64, { N: 16384, r: 8, p: 1 });
  return ["scrypt", 16384, 8, 1, salt.toString("base64"), hash.toString("base64")].join("$");
}
function verifyPassword(password, stored) {
  try {
    const [scheme, n, r, p, saltB64, hashB64] = String(stored).split("$");
    if (scheme !== "scrypt") return false;
    const expected = Buffer.from(hashB64, "base64");
    const actual = crypto.scryptSync(String(password), Buffer.from(saltB64, "base64"), expected.length,
      { N: Number(n), r: Number(r), p: Number(p) });
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch { return false; }
}
const COMPANY_DOMAIN = (process.env.COMPANY_DOMAIN || "aqiq.local").toLowerCase().replace(/[^a-z0-9.-]/g, "") || "aqiq.local";
const publicUser = u => u ? { id: u.id, name: u.name, username: u.username, email: u.email, role: u.role, active: Boolean(u.active), isOwner: Boolean(u.is_owner), mustChangePassword: Boolean(u.must_change_password) } : null;
const userById = id => db.prepare("SELECT * FROM users WHERE id=?").get(id);
function ensureOwnerUser(username, passwordHash, name) {
  const uname = String(username).toLowerCase();
  let u = db.prepare("SELECT * FROM users WHERE lower(username)=? OR is_owner=1 ORDER BY is_owner DESC").get(uname);
  const ts = new Date().toISOString();
  if (!u) {
    const id = crypto.randomUUID();
    db.prepare("INSERT INTO users (id,name,username,email,role,password_hash,active,must_change_password,is_owner,created_at,updated_at) VALUES (?,?,?,?, 'admin',?,1,0,1,?,?)")
      .run(id, name || username, uname, uname.includes("@") ? uname : `${uname}@${COMPANY_DOMAIN}`, passwordHash, ts, ts);
    u = userById(id);
  } else if (passwordHash && u.password_hash !== passwordHash) {
    db.prepare("UPDATE users SET password_hash=?, role='admin', active=1, is_owner=1, updated_at=? WHERE id=?").run(passwordHash, ts, u.id);
    u = userById(u.id);
  }
  return u;
}
// Migrate an existing single-admin database: the stored admin becomes owner.
try { const legacy = storedAdmin(); if (legacy) ensureOwnerUser(legacy.username, legacy.passwordHash); } catch {}
// Basic brute-force protection for login/setup: 10 failures per IP per 15 min.
const authFailures = new Map();
function authRateLimited(req) {
  const key = req.socket?.remoteAddress || "unknown";
  const nowMs = Date.now();
  const list = (authFailures.get(key) || []).filter(t => nowMs - t < 15 * 60 * 1000);
  authFailures.set(key, list);
  return list.length >= 10;
}
function recordAuthFailure(req) {
  const key = req.socket?.remoteAddress || "unknown";
  const list = authFailures.get(key) || []; list.push(Date.now()); authFailures.set(key, list);
}
function clearAuthFailures(req) { authFailures.delete(req.socket?.remoteAddress || "unknown"); }
const sessions = new Map();
function createSession(req, res, username, source, user) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { username, source, userId: user?.id || null, expiresAt: Date.now() + 12 * 60 * 60 * 1000 });
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return sendJson(res, 200, { ok: true, username, authSource: source, user: publicUser(user) },
    { "Set-Cookie": `aqiq_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200${secure}` });
}
const port = Number(process.env.PORT || 8765);
const host = process.env.HOST || "127.0.0.1";
const maxBodyBytes = 120 * 1024 * 1024;
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const CATEGORIES = new Set(["Living", "Bedroom", "Dining", "Kitchen", "Office"]);
const PROJECT_TYPES = new Set(["Living Room", "Bedroom", "Kitchen", "Office", "Dining", "Residential", "Commercial"]);
const STATUSES = new Set(["active", "hidden"]);
const INQUIRY_SERVICES = new Set(["Living Room Design", "Bedroom Design", "Kitchen Design", "Office Design", "Full Home Design", "Custom Furniture"]);
const INQUIRY_ROOMS = new Set(["Living Room", "Bedroom", "Kitchen", "Office", "Dining", "Full Home", "Other"]);
const INQUIRY_BUDGETS = new Set(["Under SAR 10,000", "SAR 10,000 – 25,000", "SAR 25,000 – 50,000", "SAR 50,000 – 100,000", "Over SAR 100,000", "Not sure yet"]);
const INQUIRY_CONTACT = new Set(["WhatsApp", "Call", "Email"]);
const INQUIRY_STATUSES = new Set(["new", "contacted", "quoted", "done"]);
// Basic anti-spam for the public inquiry form: 8 submissions per IP / 15 min.
const inquiryAttempts = new Map();
function inquiryRateLimited(req) {
  const key = req.socket?.remoteAddress || "unknown";
  const nowMs = Date.now();
  const list = (inquiryAttempts.get(key) || []).filter(t => nowMs - t < 15 * 60 * 1000);
  inquiryAttempts.set(key, list);
  return list.length >= 8;
}
function recordInquiryAttempt(req) {
  const key = req.socket?.remoteAddress || "unknown";
  const list = inquiryAttempts.get(key) || []; list.push(Date.now()); inquiryAttempts.set(key, list);
}

const SITE_URL = String(process.env.SITE_URL || "").replace(/\/+$/, "");
function siteOrigin(req) {
  if (/^https?:\/\/[^\s]+$/i.test(SITE_URL)) return SITE_URL;
  const proto = req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
  return `${proto}://${req.headers.host || "localhost"}`;
}
function securityHeaders() {
  return {
    "Content-Security-Policy": [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://cdn.jsdelivr.net",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Cross-Origin-Opener-Policy": "same-origin",
  };
}
function sendJson(res, status, value, extraHeaders = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...securityHeaders(), ...extraHeaders });
  res.end(JSON.stringify(value));
}
const sendError = (res, status, message) => sendJson(res, status, { error: message });

function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0) { try { out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim()); } catch {} }
  }
  return out;
}
function currentSession(req) {
  const s = sessions.get(parseCookies(req).aqiq_session || "");
  return s && s.expiresAt > Date.now() ? s : null;
}
function currentUser(req) {
  const sess = currentSession(req);
  if (!sess) return null;
  if (sess.userId) { const u = userById(sess.userId); return u && u.active ? u : null; }
  return null;
}
function isAuthenticated(req) { return Boolean(currentUser(req)); }
function requireAuth(req, res) {
  if (isAuthenticated(req)) return true;
  sendError(res, 401, "Sign in to manage AQIQ.");
  return false;
}
function requireAdmin(req, res) {
  const u = currentUser(req);
  if (!u) { sendError(res, 401, "Sign in to manage AQIQ."); return null; }
  if (u.role !== "admin") { sendError(res, 403, "Only admins can do this. Employees can use Mail and Inquiries."); return null; }
  return u;
}
function safeEqual(a, b) {
  const ba = Buffer.from(String(a)); const bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}
const clean = (v, max = 500) => String(v ?? "").trim().slice(0, max);
function cleanUrl(v) {
  const s = clean(v, 1000);
  if (!s) return null;
  if (s.startsWith("/data/uploads/")) return s;
  try { const u = new URL(s); return ["http:", "https:"].includes(u.protocol) ? s : null; } catch { return null; }
}
function safeFileName(v) {
  return String(v || "file").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 160) || "file";
}
async function readBody(req) {
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBodyBytes) throw Object.assign(new Error("The upload exceeds the 120 MB server limit."), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
async function parseJson(req) {
  const body = await readBody(req);
  if (!body.length) return {};
  try { return JSON.parse(body.toString("utf8")); }
  catch { throw Object.assign(new Error("Invalid JSON request."), { status: 400 }); }
}
async function parseMultipart(req) {
  const body = await readBody(req);
  const m = (req.headers["content-type"] || "").match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!m) throw Object.assign(new Error("Invalid multipart form."), { status: 400 });
  const boundary = Buffer.from(`--${m[1] || m[2]}`);
  const fields = {}; let cursor = 0;
  while (cursor < body.length) {
    const bi = body.indexOf(boundary, cursor);
    if (bi < 0) break;
    cursor = bi + boundary.length;
    if (body[cursor] === 45 && body[cursor + 1] === 45) break;
    if (body[cursor] === 13 && body[cursor + 1] === 10) cursor += 2;
    const headerEnd = body.indexOf(Buffer.from("\r\n\r\n"), cursor);
    if (headerEnd < 0) break;
    const headers = body.toString("utf8", cursor, headerEnd);
    const dataStart = headerEnd + 4;
    const next = body.indexOf(Buffer.from(`\r\n${boundary.toString()}`), dataStart);
    if (next < 0) break;
    const data = body.subarray(dataStart, next);
    const nameMatch = headers.match(/name="([^"]+)"/i);
    if (nameMatch) {
      const filenameMatch = headers.match(/filename="([^"]*)"/i);
      const typeMatch = headers.match(/content-type:\s*([^\r\n]+)/i);
      if (filenameMatch) {
        if (filenameMatch[1]) {
          const file = { filename: filenameMatch[1], contentType: (typeMatch?.[1] || "").trim(), data };
          const key = nameMatch[1];
          // Repeated file fields (e.g. multiple 3D renders) collect into an array.
          if (fields[key] === undefined) fields[key] = file;
          else if (Array.isArray(fields[key])) fields[key].push(file);
          else fields[key] = [fields[key], file];
        }
      } else fields[nameMatch[1]] = data.toString("utf8");
    }
    cursor = next + 2;
  }
  return fields;
}
const MODEL_FORMATS = new Set(["glb", "gltf", "obj", "stl", "ply", "fbx", "dae", "3ds", "usdz", "zip"]);
const MODEL_ASSET_EXTS = new Set([".mtl", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".tga", ".ktx2", ".bin"]);
const MODEL_FORMAT_LIST = "GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ or a ZIP package";
const modelFormatOf = (name) => {
  const ext = path.extname(String(name || "")).toLowerCase().replace(".", "");
  return MODEL_FORMATS.has(ext) ? ext : "";
};
function validateModelFile(field) {
  const ext = path.extname(field.filename).toLowerCase();
  const format = ext.replace(".", "");
  const data = field.data;
  const head = data.subarray(0, 512).toString("utf8");
  const bad = (msg) => { throw Object.assign(new Error(msg), { status: 400 }); };
  if (data.length > 50 * 1024 * 1024) {
    throw Object.assign(new Error("3D file must be under 50 MB. Optimize it or export a smaller GLB."), { status: 413 });
  }
  switch (format) {
    case "glb":
      if (data.subarray(0, 4).toString("ascii") !== "glTF") bad("That file is not a valid binary glTF (.GLB) model.");
      break;
    case "gltf": {
      let json = null;
      try { json = JSON.parse(data.toString("utf8")); } catch {}
      if (!json || typeof json !== "object" || !json.asset) bad("That file is not a valid glTF (.gltf) model. For external textures, upload a ZIP package or a .GLB.");
      break;
    }
    case "obj":
      if (!/(^|\n)\s*(v|vn|vt|f|o|g|mtllib)\s/.test(head) && !data.subarray(0, 65536).toString("utf8").includes("\nv ")) {
        bad("That file does not look like a Wavefront OBJ model.");
      }
      break;
    case "stl": {
      const binarySizeOk = data.length >= 84 && 84 + data.readUInt32LE(80) * 50 === data.length;
      if (!binarySizeOk && !head.trimStart().toLowerCase().startsWith("solid")) {
        bad("That file does not look like an STL model.");
      }
      break;
    }
    case "ply":
      if (!head.startsWith("ply")) bad("That file does not look like a PLY model.");
      break;
    case "fbx":
      if (!head.startsWith("Kaydara FBX Binary") && !head.includes("FBXHeaderExtension") && !head.includes("FBXVersion")) {
        bad("That file does not look like an FBX model.");
      }
      break;
    case "dae":
      if (!head.includes("COLLADA") && !data.subarray(0, 8192).toString("utf8").includes("COLLADA")) {
        bad("That file does not look like a Collada (.dae) model.");
      }
      break;
    case "3ds":
      if (!(data[0] === 0x4d && data[1] === 0x4d)) bad("That file does not look like a 3DS model.");
      break;
    case "usdz":
    case "zip":
      if (!(data[0] === 0x50 && data[1] === 0x4b)) bad(`That file is not a valid ${format.toUpperCase()} package.`);
      break;
    default:
      bad(`3D file must be ${MODEL_FORMAT_LIST}. CAD formats such as STEP, SKP, MAX or BLEND need converting first — GLB is recommended.`);
  }
}
async function writeUpload(field, kind) {
  if (!field?.filename || !field.data?.length) return null;
  const ext = path.extname(field.filename).toLowerCase();
  if (kind === "image") {
    if (!IMAGE_EXTS.has(ext)) throw Object.assign(new Error("Photo must be JPG, PNG, WebP, GIF or AVIF."), { status: 400 });
    if (field.data.length > 8 * 1024 * 1024) throw Object.assign(new Error("Photo must be under 8 MB."), { status: 413 });
  } else if (kind === "model") {
    validateModelFile(field);
  } else if (kind === "modelAsset") {
    if (!MODEL_ASSET_EXTS.has(ext)) {
      throw Object.assign(new Error("Companion files must be .mtl or texture images (PNG/JPG/WebP/GIF/BMP/TGA/KTX2) or .bin."), { status: 400 });
    }
    if (field.data.length > 50 * 1024 * 1024) throw Object.assign(new Error("Each 3D companion file must be under 50 MB."), { status: 413 });
    if (ext === ".mtl" && !field.data.subarray(0, 65536).toString("utf8").includes("newmtl")) {
      throw Object.assign(new Error("That .mtl file does not look like an OBJ material file."), { status: 400 });
    }
  }
  const filename = `${crypto.randomUUID()}-${safeFileName(field.filename)}`;
  await fsp.writeFile(path.join(uploadRoot, filename), field.data);
  return `/data/uploads/${filename}`;
}
// A 3D upload may be one model file, a .zip package, or several files
// together (OBJ + .mtl + textures, glTF + .bin + textures). Returns
// { url, format, assets } or null when no model file was sent.
async function writeModelUpload(field) {
  const files = (Array.isArray(field) ? field : field ? [field] : []).filter(f => f?.filename && f.data?.length);
  if (!files.length) return null;
  if (files.length > 40) throw Object.assign(new Error("Upload at most 40 files for one 3D model (or send a single ZIP package)."), { status: 400 });
  const mains = files.filter(f => modelFormatOf(f.filename));
  if (!mains.length) {
    throw Object.assign(new Error(`Choose a 3D file: ${MODEL_FORMAT_LIST}. CAD formats such as STEP, SKP, MAX or BLEND need converting first — GLB is recommended.`), { status: 400 });
  }
  if (mains.length > 1 && !(mains.length === 1)) {
    // Several model files at once is ambiguous unless one is a ZIP package.
    const zip = mains.find(f => modelFormatOf(f.filename) === "zip");
    if (!zip || files.length > 1) {
      throw Object.assign(new Error("Upload one main 3D file (plus its .mtl/textures), or one ZIP package containing the model."), { status: 400 });
    }
  }
  const main = mains[0];
  const companions = files.filter(f => f !== main);
  for (const companion of companions) {
    if (!MODEL_ASSET_EXTS.has(path.extname(companion.filename).toLowerCase())) {
      throw Object.assign(new Error("Companion files must be .mtl or texture images. Upload one main 3D file, or a ZIP package."), { status: 400 });
    }
  }
  const written = [];
  try {
    const url = await writeUpload(main, "model");
    written.push(url);
    const assets = [];
    for (const companion of companions) {
      const assetUrl = await writeUpload(companion, "modelAsset");
      written.push(assetUrl);
      assets.push(assetUrl);
    }
    return { url, format: modelFormatOf(main.filename), assets };
  } catch (error) {
    for (const url of written) await removeUpload(url);
    throw error;
  }
}
function parseModelAssets(row) {
  try {
    const parsed = JSON.parse(row?.model_assets_json || "[]");
    return Array.isArray(parsed) ? parsed.map(cleanUrl).filter(Boolean) : [];
  } catch { return []; }
}
function withModel(row) {
  if (!row) return row;
  return { ...row, model_format: row.model_format || modelFormatOf(row.model_url || "") || null, model_assets: parseModelAssets(row) };
}
async function removeModelFiles(row) {
  if (!row) return;
  await removeUpload(row.model_url);
  for (const asset of parseModelAssets(row)) await removeUpload(asset);
}
async function writeUploads(field, kind, maxFiles = 12) {
  const files = (Array.isArray(field) ? field : field ? [field] : []).filter(f => f?.filename && f.data?.length);
  if (files.length > maxFiles) throw Object.assign(new Error(`Upload at most ${maxFiles} render images at a time.`), { status: 400 });
  const urls = [];
  try {
    for (const file of files) urls.push(await writeUpload(file, kind));
  } catch (error) {
    for (const url of urls) await removeUpload(url);
    throw error;
  }
  return urls;
}
async function removeUpload(url) {
  if (typeof url === "string" && url.startsWith("/data/uploads/")) {
    const p = path.resolve(uploadRoot, path.basename(url));
    if (p.startsWith(path.resolve(uploadRoot) + path.sep)) await fsp.unlink(p).catch(() => {});
  }
}
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif", ".svg": "image/svg+xml", ".glb": "model/gltf-binary", ".gltf": "model/gltf+json", ".obj": "model/obj", ".mtl": "model/mtl", ".stl": "model/stl", ".ply": "application/octet-stream", ".fbx": "application/octet-stream", ".dae": "model/vnd.collada+xml", ".3ds": "application/octet-stream", ".usdz": "model/vnd.usdz+zip", ".zip": "application/zip", ".bin": "application/octet-stream", ".bmp": "image/bmp", ".tga": "image/x-tga", ".ktx2": "image/ktx2", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8" };
const PUBLIC_FILES = new Set(["index.html", "dashboard.html", "admin.html", "privacy.html", "terms.html", "404.html", "robots.txt", "sitemap.xml", "favicon.svg", "styles.css", "app.js", "admin.js", "favicon.ico", "prefs.js", "viewer3d.js", "assets/three.min.js", "assets/model-loaders.js", "assets/aqiq.css", "assets/aqiq-app.js", "assets/aqiq-assets.js", "assets/imported-images.js", "assets/aqiq-logo.js", "assets/product-details.js", "assets/product-gallery.js"]);
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function jsonLd(req) {
  const c = contactSettings();
  const origin = siteOrigin(req);
  const data = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: c.businessName || "AQIQ Furniture & Designs",
    url: origin + "/",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    priceRange: "SAR",
    currenciesAccepted: "SAR",
  };
  if (c.phone) data.telephone = c.phone;
  if (c.email) data.email = c.email;
  if (c.address || c.city) {
    data.address = { "@type": "PostalAddress", addressCountry: "SA" };
    if (c.address) data.address.streetAddress = c.address;
    if (c.city) data.address.addressLocality = c.city;
  }
  if (c.workingHours) data.openingHours = c.workingHours;
  const socials = [c.instagramUrl, c.tiktokUrl, c.xUrl, c.facebookUrl].filter(Boolean);
  if (socials.length) data.sameAs = socials;
  if (c.mapsUrl) data.hasMap = c.mapsUrl;
  return `<script type="application/ld+json" id="aqiq-jsonld">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}
async function sendFile(req, res, filePath, relative, status = 200) {
  const stat = await fsp.stat(filePath);
  if (!stat.isFile()) throw new Error("not file");
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const etag = `W/"${stat.size}-${Math.floor(stat.mtimeMs)}"`;
  const isUpload = relative.startsWith("data/uploads/");
  const cache = isUpload ? "public, max-age=86400, immutable"
    : [".css", ".js", ".svg"].includes(ext) ? "public, max-age=3600, must-revalidate"
    : "no-cache";
  const headers = {
    "Content-Type": type,
    "Cache-Control": cache,
    ETag: etag,
    "Last-Modified": stat.mtime.toUTCString(),
    Vary: "Accept-Encoding",
    ...securityHeaders(),
    ...(isUpload ? { "Content-Disposition": "inline" } : {}),
  };
  if (req.headers["if-none-match"] === etag && status === 200) {
    res.writeHead(304, headers); res.end(); return;
  }
  const compressible = /^(text\/|application\/(json|xml|javascript))/.test(type) || [".html", ".css", ".js", ".svg", ".txt", ".xml"].includes(ext);
  const wantsGzip = compressible && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  // HTML/text templates get the canonical origin + structured data injected.
  if ([".html", ".txt", ".xml"].includes(ext) && stat.size < 2 * 1024 * 1024) {
    let body = await fsp.readFile(filePath, "utf8");
    // Static files carry the GitHub Pages URL so canonical/OG/sitemap work
    // there; on the Node server, rewrite it (and the legacy token) to the
    // configured SITE_URL / request origin so a custom domain stays correct.
    // The 404 page uses absolute /aqiq-furniture/ asset paths (Pages serves it
    // at any depth); strip that prefix when serving from the server root.
    body = body.split("https://kamalfarazkhan-cpu.github.io/aqiq-furniture").join(siteOrigin(req));
    body = body.split("__SITE_URL__").join(siteOrigin(req));
    body = body.split('"/aqiq-furniture/').join('"/');
    if (relative === "index.html") body = body.replace("<!--__JSON_LD__-->", jsonLd(req));
    let payload = Buffer.from(body, "utf8");
    if (wantsGzip && payload.length > 512) {
      payload = zlib.gzipSync(payload, { level: 6 });
      headers["Content-Encoding"] = "gzip";
    }
    headers["Content-Length"] = payload.length;
    res.writeHead(status, headers);
    res.end(req.method === "HEAD" ? undefined : payload);
    return;
  }
  headers["Content-Length"] = stat.size;
  if (wantsGzip && stat.size > 512) {
    delete headers["Content-Length"];
    headers["Content-Encoding"] = "gzip";
    res.writeHead(status, headers);
    if (req.method === "HEAD") res.end();
    else fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
    return;
  }
  res.writeHead(status, headers);
  if (req.method === "HEAD") res.end(); else fs.createReadStream(filePath).pipe(res);
}
async function serveStatic(req, res, pathname) {
  let relative;
  try { relative = pathname === "/" ? "index.html" : decodeURIComponent(pathname).replace(/^\/+/, ""); }
  catch { return sendError(res, 400, "Bad request."); }
  if (relative === "healthz") {
    let dbOk = false;
    try { dbOk = db.prepare("SELECT 1 AS ok").get()?.ok === 1; } catch {}
    return sendJson(res, dbOk ? 200 : 503, { ok: dbOk, service: "aqiq-furniture", time: new Date().toISOString() });
  }
  let filePath;
  if (relative.startsWith("data/uploads/mail/")) return sendError(res, 403, "Mail attachments are private. Sign in and open them from your inbox.");
  if (relative.startsWith("data/uploads/")) {
    filePath = path.resolve(uploadRoot, relative.slice("data/uploads/".length));
    if (!filePath.startsWith(path.resolve(uploadRoot) + path.sep)) return sendError(res, 403, "Forbidden.");
  } else if (PUBLIC_FILES.has(relative) || /^assets\/imported\/[a-z0-9-]+\.jpg$/.test(relative)) {
    filePath = path.join(root, relative);
  } else {
    // Friendly 404 for browsers, JSON for API-like requests.
    if ((req.headers.accept || "").includes("text/html")) {
      try { return await sendFile(req, res, path.join(root, "404.html"), "404.html", 404); } catch {}
    }
    return sendError(res, 404, "Not found.");
  }
  try { await sendFile(req, res, filePath, relative); }
  catch { sendError(res, 404, "Not found."); }
}
const now = () => new Date().toISOString();
const publicProducts = () => db.prepare("SELECT * FROM products WHERE status='active' ORDER BY rowid ASC").all().map(withModel);
function parseRenders(row) {
  let renders = [];
  try { const parsed = JSON.parse(row?.images_json || "[]"); if (Array.isArray(parsed)) renders = parsed.map(cleanUrl).filter(Boolean); } catch {}
  if (!renders.length && row?.image_url) renders = [row.image_url];
  return [...new Set(renders)].slice(0, 24);
}
function withRenders(row) {
  if (!row) return row;
  const renders = parseRenders(row);
  return { ...withModel(row), image_url: row.image_url || renders[0] || null, renders };
}
const publicProjects = () => db.prepare("SELECT * FROM projects WHERE status='active' ORDER BY rowid DESC").all().map(withRenders);
const adminProjects = () => db.prepare("SELECT * FROM projects WHERE status != 'deleted' ORDER BY rowid DESC").all().map(withRenders);

function productValues(fields, current = {}) {
  const name = clean(fields.name, 120) || current.name;
  if (!name) throw Object.assign(new Error("Add a piece name."), { status: 400 });
  const price = fields.price === undefined || fields.price === "" ? (current.price ?? 0) : Number(fields.price);
  if (!Number.isFinite(price) || price < 0) throw Object.assign(new Error("Add a valid price."), { status: 400 });
  return {
    name,
    category: fields.category === undefined || fields.category === "" ? (current.category || "living") : slugCategory(clean(fields.category, 60)),
    detail: fields.detail === undefined ? (current.detail || "") : clean(fields.detail, 160),
    description: fields.description === undefined ? (current.description || "") : clean(fields.description, 1200),
    price: Math.round(price),
    status: STATUSES.has(fields.status) ? fields.status : (current.status === "hidden" ? "hidden" : "active"),
  };
}
function projectValues(fields, current = {}) {
  const title = clean(fields.title, 140) || current.title;
  if (!title) throw Object.assign(new Error("Add a project title."), { status: 400 });
  return {
    title,
    type: fields.type === undefined || fields.type === "" ? (current.type || "living") : slugCategory(clean(fields.type, 60)),
    location: fields.location === undefined ? (current.location || "") : clean(fields.location, 160),
    summary: fields.summary === undefined ? (current.summary || "") : clean(fields.summary, 1200),
    status: STATUSES.has(fields.status) ? fields.status : (current.status === "hidden" ? "hidden" : "active"),
  };
}

function keptRenders(fields, current) {
  // Dashboard sends the renders to keep, in display order, as JSON.
  if (fields.existing_renders === undefined) return current ? parseRenders(current) : [];
  let parsed;
  try { parsed = JSON.parse(fields.existing_renders || "[]"); }
  catch { throw Object.assign(new Error("The render list could not be read. Please try again."), { status: 400 }); }
  if (!Array.isArray(parsed)) throw Object.assign(new Error("The render list could not be read. Please try again."), { status: 400 });
  const allowed = new Set(current ? parseRenders(current) : []);
  // Only renders already attached to this design may be kept (no arbitrary URLs
  // injected through the keep-list; new images arrive as uploads or cover URL).
  return [...new Set(parsed.map(cleanUrl).filter(url => url && allowed.has(url)))].slice(0, 24);
}

// ---------- Internal mail (free, stored in this site's database) ----------
// This is company-internal mail between dashboard accounts. It is NOT an
// external mailbox: receiving email from the internet needs a provider
// (see FREE-GO-LIVE.md). Sending to outside addresses works when free SMTP
// env vars are configured (SMTP_HOST/PORT/USER/PASS/FROM).
const smtpConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
const MAIL_ATTACH_MAX = 10 * 1024 * 1024;
const MAIL_ATTACH_EXTS = new Set([".pdf",".jpg",".jpeg",".png",".webp",".gif",".txt",".csv",".doc",".docx",".xls",".xlsx",".ppt",".pptx",".zip",".glb",".obj",".stl"]);
function mailCounts(userId) {
  const unread = db.prepare("SELECT COUNT(*) c FROM mail_recipients WHERE user_id=? AND is_read=0 AND deleted=0 AND archived=0").get(userId).c;
  const inbox = db.prepare("SELECT COUNT(*) c FROM mail_recipients WHERE user_id=? AND deleted=0 AND archived=0").get(userId).c;
  const sent = db.prepare("SELECT COUNT(*) c FROM mail_messages WHERE sender_id=? AND sender_deleted=0").get(userId).c;
  return { unread, inbox, sent };
}
function mailRowFor(user, row) {
  const recips = db.prepare(`SELECT u.name,u.email FROM mail_recipients r JOIN users u ON u.id=r.user_id WHERE r.message_id=?`).all(row.id);
  const atts = db.prepare("SELECT id,filename,mime,size FROM mail_attachments WHERE message_id=?").all(row.id);
  let external = []; try { external = JSON.parse(row.external_to_json || "[]"); } catch {}
  const mine = row._is_read !== undefined
    ? { isRead: Boolean(row._is_read), starred: Boolean(row._starred), archived: Boolean(row._archived) }
    : { isRead: Boolean(row.sender_read), starred: Boolean(row.sender_starred), archived: Boolean(row.sender_archived) };
  return { id: row.id, subject: row.subject, body: row.body, senderName: row.sender_name, senderEmail: row.sender_email,
    senderId: row.sender_id, recipients: recips, externalTo: external, attachments: atts,
    replyToId: row.reply_to_id, createdAt: row.created_at, ...mine };
}
function createInternalMail({ sender, senderName, senderEmail, recipientIds, externalTo, subject, body, replyToId, attachments }) {
  const id = crypto.randomUUID(); const ts = now();
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("INSERT INTO mail_messages (id,sender_id,sender_name,sender_email,subject,body,external_to_json,reply_to_id,created_at) VALUES (?,?,?,?,?,?,?,?,?)")
      .run(id, sender?.id || null, senderName, senderEmail, subject, body, JSON.stringify(externalTo || []), replyToId || null, ts);
    const ins = db.prepare("INSERT OR IGNORE INTO mail_recipients (message_id,user_id) VALUES (?,?)");
    for (const uid of recipientIds) if (uid !== sender?.id) ins.run(id, uid);
    const att = db.prepare("INSERT INTO mail_attachments (id,message_id,filename,stored_name,mime,size) VALUES (?,?,?,?,?,?)");
    for (const a of attachments || []) att.run(crypto.randomUUID(), id, a.filename, a.storedName, a.mime || "application/octet-stream", a.size);
    db.exec("COMMIT");
  } catch (e) { try { db.exec("ROLLBACK"); } catch {} throw e; }
  return id;
}
function notifyAdminsByMail(subject, body) {
  try {
    const admins = db.prepare("SELECT id FROM users WHERE role='admin' AND active=1").all().map(r => r.id);
    if (admins.length) createInternalMail({ sender: null, senderName: "AQIQ Website", senderEmail: `website@${COMPANY_DOMAIN}`, recipientIds: admins, subject, body });
  } catch (e) { console.error("AQIQ mail notify failed:", e.message); }
}
// Minimal SMTP client (no dependencies): AUTH LOGIN, STARTTLS or implicit TLS.
function smtpSend({ to, subject, body, attachments, fromName }) {
  return new Promise((resolve, reject) => {
    const hostName = process.env.SMTP_HOST, portNum = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER || "", pass = process.env.SMTP_PASS || "";
    const from = process.env.SMTP_FROM;
    const boundary = "aqiq-" + crypto.randomBytes(12).toString("hex");
    const headers = [`From: ${fromName ? `"${String(fromName).replace(/"/g, "")}" ` : ""}<${from}>`,
      `To: ${to.join(", ")}`, `Subject: =?UTF-8?B?${Buffer.from(subject).toString("base64")}?=`,
      `Date: ${new Date().toUTCString()}`, "MIME-Version: 1.0"];
    let payload;
    if (attachments?.length) {
      const parts = [`--${boundary}`, 'Content-Type: text/plain; charset="utf-8"', "Content-Transfer-Encoding: base64", "", Buffer.from(body).toString("base64")];
      for (const a of attachments) {
        parts.push(`--${boundary}`, `Content-Type: ${a.mime || "application/octet-stream"}; name="${a.filename.replace(/"/g, "")}"`,
          "Content-Transfer-Encoding: base64", `Content-Disposition: attachment; filename="${a.filename.replace(/"/g, "")}"`, "",
          fs.readFileSync(path.join(uploadRoot, "mail", a.storedName)).toString("base64").replace(/(.{76})/g, "$1\r\n"));
      }
      parts.push(`--${boundary}--`, "");
      payload = [...headers, `Content-Type: multipart/mixed; boundary="${boundary}"`, "", ...parts].join("\r\n");
    } else {
      payload = [...headers, 'Content-Type: text/plain; charset="utf-8"', "Content-Transfer-Encoding: base64", "", Buffer.from(body).toString("base64")].join("\r\n");
    }
    payload = payload.replace(/\r\n\./g, "\r\n..");
    let socket, buffer = "", step = 0, upgraded = false;
    const useTls = portNum === 465 || process.env.SMTP_SECURE === "1";
    const commands = [];
    const fail = e => { try { socket?.destroy(); } catch {} reject(e instanceof Error ? e : new Error(String(e))); };
    const timer = setTimeout(() => fail(new Error("SMTP connection timed out. Check SMTP_HOST/PORT.")), 20000);
    function queue() {
      commands.length = 0;
      commands.push(`EHLO ${COMPANY_DOMAIN}`);
      if (!useTls && process.env.SMTP_STARTTLS !== "0") commands.push("STARTTLS");
      if (user) commands.push("AUTH LOGIN", Buffer.from(user).toString("base64"), Buffer.from(pass).toString("base64"));
      commands.push(`MAIL FROM:<${from}>`, ...to.map(t => `RCPT TO:<${t}>`), "DATA", payload + "\r\n.", "QUIT");
    }
    function sendNext() {
      if (step >= commands.length) { clearTimeout(timer); resolve(true); return; }
      const cmd = commands[step++];
      socket.write(cmd + "\r\n");
      if (cmd === "STARTTLS") upgraded = "pending";
    }
    function onData(chunk) {
      buffer += chunk.toString("utf8");
      let idx;
      while ((idx = buffer.indexOf("\r\n")) >= 0) {
        const line = buffer.slice(0, idx); buffer = buffer.slice(idx + 2);
        if (/^\d{3}-/.test(line)) continue; // multiline
        const code = Number(line.slice(0, 3));
        if (code >= 400) { clearTimeout(timer); return fail(new Error(`SMTP error ${code}: ${line.slice(4, 200)}`)); }
        if (upgraded === "pending") {
          upgraded = true;
          socket.removeAllListeners("data");
          socket = tls.connect({ socket, servername: hostName }, () => { socket.on("data", onData); socket.on("error", fail); queue(); step = 0; sendNext(); });
          socket.on("error", fail);
          return;
        }
        sendNext();
        if (step > commands.length) { clearTimeout(timer); resolve(true); }
      }
    }
    queue();
    socket = useTls ? tls.connect(portNum, hostName, { servername: hostName }) : net.connect(portNum, hostName);
    socket.on("data", onData); socket.on("error", fail);
  });
}

async function handleApi(req, res, pathname) {
  const method = req.method;
  if (pathname === "/api/admin/setup" && method === "POST") {
    if (adminConfigured()) return sendError(res, 409, "A dashboard account already exists. Sign in instead.");
    if (authRateLimited(req)) return sendError(res, 429, "Too many attempts. Wait 15 minutes and try again.");
    const body = await parseJson(req);
    const username = clean(body.username, 40);
    const password = String(body.password || "");
    if (!/^[A-Za-z0-9_.@-]{3,40}$/.test(username)) { recordAuthFailure(req); return sendError(res, 400, "Choose a username of 3–40 letters, numbers, dots, dashes or underscores."); }
    if (password.length < 8) { recordAuthFailure(req); return sendError(res, 400, "Choose a password of at least 8 characters."); }
    if (body.confirmPassword !== undefined && String(body.confirmPassword) !== password) { recordAuthFailure(req); return sendError(res, 400, "The two passwords do not match."); }
    // Re-check inside a transaction so two simultaneous setups cannot both win.
    db.exec("BEGIN IMMEDIATE");
    try {
      if (storedAdmin()) { db.exec("ROLLBACK"); return sendError(res, 409, "A dashboard account already exists. Sign in instead."); }
      const ins = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
      const hash = hashPassword(password);
      ins.run("admin_username", username);
      ins.run("admin_password_hash", hash);
      db.exec("COMMIT");
      var ownerUser = ensureOwnerUser(username, hash, clean(body.name, 80) || username);
    } catch (error) { try { db.exec("ROLLBACK"); } catch {} throw error; }
    clearAuthFailures(req);
    console.log(`AQIQ: dashboard account "${username}" created via first-run setup.`);
    return createSession(req, res, username, "database", ownerUser);
  }
  if (pathname === "/api/admin/login" && method === "POST") {
    if (!adminConfigured()) return sendError(res, 503, "No dashboard account yet. Create your username and password first.");
    if (authRateLimited(req)) return sendError(res, 429, "Too many attempts. Wait 15 minutes and try again.");
    const body = await parseJson(req);
    const loginId = clean(body.username, 160).toLowerCase();
    let user = db.prepare("SELECT * FROM users WHERE lower(username)=? OR lower(email)=?").get(loginId, loginId);
    let ok = false, source = "database";
    if (user) {
      if (!user.active) { recordAuthFailure(req); return sendError(res, 403, "This account is deactivated. Ask your admin to reactivate it."); }
      ok = verifyPassword(body.password || "", user.password_hash);
    }
    if (!ok && envAdminConfigured && safeEqual(body.username || "", envAdminUser) && safeEqual(body.password || "", envAdminPassword)) {
      user = ensureOwnerUser(envAdminUser, hashPassword(envAdminPassword));
      ok = true; source = "environment";
    }
    if (!ok && !user) {
      const stored = storedAdmin();
      if (stored && safeEqual(body.username || "", stored.username) && verifyPassword(body.password || "", stored.passwordHash)) {
        user = ensureOwnerUser(stored.username, stored.passwordHash); ok = true;
      }
    }
    if (!ok || !user) { recordAuthFailure(req); return sendError(res, 401, "Incorrect username or password."); }
    clearAuthFailures(req);
    return createSession(req, res, user.username, source, user);
  }
  if (pathname === "/api/admin/change-password" && method === "POST") {
    const me = currentUser(req);
    if (!me) return sendError(res, 401, "Sign in to manage AQIQ.");
    if (authRateLimited(req)) return sendError(res, 429, "Too many attempts. Wait 15 minutes and try again.");
    const body = await parseJson(req);
    if (!verifyPassword(body.currentPassword || "", me.password_hash)) { recordAuthFailure(req); return sendError(res, 401, "Current password is incorrect."); }
    const next = String(body.newPassword || "");
    if (next.length < 8) return sendError(res, 400, "Choose a new password of at least 8 characters.");
    if (body.confirmPassword !== undefined && String(body.confirmPassword) !== next) return sendError(res, 400, "The two passwords do not match.");
    const hash = hashPassword(next);
    db.prepare("UPDATE users SET password_hash=?, must_change_password=0, updated_at=? WHERE id=?").run(hash, now(), me.id);
    if (me.is_owner) db.prepare("UPDATE settings SET value=? WHERE key='admin_password_hash'").run(hash);
    // Sign out this user's other sessions; keep the current one.
    const keep = parseCookies(req).aqiq_session;
    for (const [token, sess] of sessions) if (token !== keep && sess.userId === me.id) sessions.delete(token);
    clearAuthFailures(req);
    return sendJson(res, 200, { ok: true });
  }
  if (pathname === "/api/admin/logout" && method === "POST") {
    sessions.delete(parseCookies(req).aqiq_session || "");
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": "aqiq_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
  }
  if (pathname === "/api/admin/session" && method === "GET") {
    const user = currentUser(req);
    return sendJson(res, 200, {
      authenticated: Boolean(user),
      configured: adminConfigured(),
      needsSetup: !adminConfigured(),
      authSource: adminSource(),
      username: user ? user.username : null,
      user: publicUser(user),
      mailUnread: user ? mailCounts(user.id).unread : 0,
      smtpConfigured: smtpConfigured(),
      companyDomain: COMPANY_DOMAIN,
    });
  }
  if (pathname === "/api/content" && method === "GET") {
    return sendJson(res, 200, { currency: "SAR", products: publicProducts(), projects: publicProjects(), content: siteContent(), contact: contactSettings(), categories: categorySettings(), offers: offerSettings(), reviews: reviewSettings().filter(r => r.status === "published"), faqs: faqSettings().filter(f => f.status !== "hidden"), tour: tourSettings().filter(x => x.status !== "hidden") });
  }
  if (pathname === "/api/reviews" && method === "POST") {
    if (inquiryRateLimited(req)) return sendError(res, 429, "Too many requests. Please wait a little and try again.");
    const body = await parseJson(req);
    if (clean(body?.website, 200)) return sendJson(res, 200, { ok: true });
    recordInquiryAttempt(req);
    const name = cleanPlainText(body?.name, 80), text = cleanPlainText(body?.text, 800);
    if (!name || !text) return sendError(res, 400, "Please add your name and your review.");
    const reviews = reviewSettings();
    reviews.unshift({ id: `review-${Date.now()}`, name, rating: Math.min(5, Math.max(1, Math.round(+body?.rating || 5))), productId: cleanPlainText(body?.productId || "", 80), text, textAr: "", status: "pending" });
    db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run("reviews_json", JSON.stringify(sanitizeReviews(reviews)));
    return sendJson(res, 201, { ok: true, status: "pending" });
  }

  if (pathname === "/api/admin/site-settings" && method === "GET") {
    if (!requireAuth(req, res)) return;
    return sendJson(res, 200, { content: siteContent(), contact: contactSettings(), categories: categorySettings(), offers: offerSettings(), reviews: reviewSettings(), faqs: faqSettings(), tour: tourSettings(), documents: documentSettings(), docSettings: docSettings() });
  }
  if (pathname === "/api/admin/site-settings" && ["PUT", "PATCH"].includes(method)) {
    if (!requireAdmin(req, res)) return;
    const { content, contact, categories, offers, reviews, faqs, tour, documents, docSettings: docCfg } = validateSiteSettings(await parseJson(req));
    const upsert = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value");
    db.exec("BEGIN IMMEDIATE");
    try {
      upsert.run("site_content_json", JSON.stringify(content));
      upsert.run("contact_settings_json", JSON.stringify(contact));
      upsert.run("categories_json", JSON.stringify(categories));
      upsert.run("offers_json", JSON.stringify(offers));
      upsert.run("reviews_json", JSON.stringify(reviews));
      upsert.run("faqs_json", JSON.stringify(faqs));
      upsert.run("tour_json", JSON.stringify(tour));
      upsert.run("documents_json", JSON.stringify(documents));
      upsert.run("doc_settings_json", JSON.stringify(docCfg));
      db.exec("COMMIT");
    } catch (error) { try { db.exec("ROLLBACK"); } catch {} throw error; }
    return sendJson(res, 200, { ok: true, content: siteContent(), contact: contactSettings(), categories: categorySettings(), offers: offerSettings(), reviews: reviewSettings(), faqs: faqSettings(), tour: tourSettings(), documents: documentSettings(), docSettings: docSettings() });
  }
  if (pathname === "/api/admin/site-settings/reset" && method === "POST") {
    if (!requireAdmin(req, res)) return;
    db.prepare("DELETE FROM settings WHERE key IN ('site_content_json','contact_settings_json','categories_json')").run();
    return sendJson(res, 200, { ok: true, content: siteContent(), contact: contactSettings(), categories: categorySettings() });
  }
  if (pathname === "/api/inquiries" && method === "POST") {
    if (inquiryRateLimited(req)) return sendError(res, 429, "Too many requests. Please wait a little and try again, or contact us on WhatsApp.");
    const fields = await parseMultipart(req);
    // Honeypot: real visitors never fill this hidden field. Pretend success.
    if (clean(fields.website, 200)) return sendJson(res, 200, { ok: true });
    recordInquiryAttempt(req);
    const name = clean(fields.name, 100);
    const phone = clean(fields.phone, 30);
    const email = clean(fields.email, 160);
    const service = clean(fields.service, 60);
    const roomType = clean(fields.room_type, 40);
    const budget = clean(fields.budget, 60);
    const contactMethod = clean(fields.contact_method, 20) || "WhatsApp";
    if (name.length < 2) return sendError(res, 400, "Please add your name.");
    if (!/^[+()\-\s\d]{7,30}$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
      return sendError(res, 400, "Please add a valid phone / WhatsApp number.");
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return sendError(res, 400, "Please check the email address, or leave it empty.");
    if (!INQUIRY_SERVICES.has(service)) return sendError(res, 400, "Please choose the service you need.");
    if (roomType && !INQUIRY_ROOMS.has(roomType)) return sendError(res, 400, "Please choose a room type.");
    if (budget && !INQUIRY_BUDGETS.has(budget)) return sendError(res, 400, "Please choose a budget range.");
    if (!INQUIRY_CONTACT.has(contactMethod)) return sendError(res, 400, "Please choose how we should contact you.");
    const photoUrl = await writeUpload(fields.photo, "image");
    const id = crypto.randomUUID(); const ts = now();
    try {
      db.prepare(`INSERT INTO inquiries
        (id,name,phone,email,service,room_type,city,budget,room_size,message,contact_method,photo_url,status,notes,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'new','',?,?)`)
        .run(id, name, phone, email || null, service, roomType || null,
          clean(fields.city, 100) || null, budget || null,
          clean(fields.room_size, 60) || null, clean(fields.message, 2000) || null,
          contactMethod, photoUrl, ts, ts);
    } catch (error) { await removeUpload(photoUrl); throw error; }
    notifyAdminsByMail(`New inquiry: ${service} — ${name}`,
      `A new client inquiry arrived on the website.\n\nName: ${name}\nPhone/WhatsApp: ${phone}${email ? `\nEmail: ${email}` : ""}\nService: ${service}${roomType ? `\nRoom: ${roomType}` : ""}${clean(fields.city,100) ? `\nCity: ${clean(fields.city,100)}` : ""}${budget ? `\nBudget: ${budget}` : ""}\nPreferred contact: ${contactMethod}${clean(fields.message,2000) ? `\n\nMessage:\n${clean(fields.message,2000)}` : ""}\n\nOpen Dashboard → Inquiries to reply and update the status.`);
    return sendJson(res, 201, { ok: true, id });
  }
  const inquiryIdMatch = pathname.match(/^\/api\/admin\/inquiries\/([^/]+)$/);
  if (pathname === "/api/admin/inquiries" && method === "GET") {
    if (!requireAuth(req, res)) return;
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const status = url.searchParams.get("status") || "";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    let rows = db.prepare("SELECT * FROM inquiries ORDER BY created_at DESC").all();
    if (INQUIRY_STATUSES.has(status)) rows = rows.filter(r => r.status === status);
    if (q) rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(q));
    const counts = { new: 0, contacted: 0, quoted: 0, done: 0 };
    for (const r of db.prepare("SELECT status FROM inquiries").all()) {
      if (counts[r.status] !== undefined) counts[r.status]++;
    }
    return sendJson(res, 200, { inquiries: rows, counts });
  }
  if (inquiryIdMatch && ["PATCH", "DELETE"].includes(method)) {
    if (!requireAuth(req, res)) return;
    const id = decodeURIComponent(inquiryIdMatch[1]);
    const current = db.prepare("SELECT * FROM inquiries WHERE id=?").get(id);
    if (!current) return sendError(res, 404, "Inquiry not found.");
    if (method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      db.prepare("DELETE FROM inquiries WHERE id=?").run(id);
      await removeUpload(current.photo_url);
      return sendJson(res, 200, { ok: true });
    }
    const body = await parseJson(req);
    const status = body.status === undefined ? current.status : clean(body.status, 20);
    if (!INQUIRY_STATUSES.has(status)) return sendError(res, 400, "Choose a valid inquiry status.");
    const notes = body.notes === undefined ? (current.notes || "") : clean(body.notes, 2000);
    db.prepare("UPDATE inquiries SET status=?, notes=?, updated_at=? WHERE id=?").run(status, notes, now(), id);
    return sendJson(res, 200, { inquiry: db.prepare("SELECT * FROM inquiries WHERE id=?").get(id) });
  }

  const productIdMatch = pathname.match(/^\/api\/admin\/products\/([^/]+)$/);
  if (pathname === "/api/admin/products" && ["GET", "POST"].includes(method)) {
    if (!requireAdmin(req, res)) return;
    if (method === "GET") return sendJson(res, 200, { products: db.prepare("SELECT * FROM products WHERE status != 'deleted' ORDER BY rowid ASC").all().map(withModel) });
    const fields = await parseMultipart(req);
    const v = productValues(fields);
    const imageUrl = (await writeUpload(fields.image, "image")) || cleanUrl(fields.image_url);
    const model = await writeModelUpload(fields.model);
    const roomModel = await writeModelUpload(fields.roomModel);
    const id = crypto.randomUUID(); const ts = now();
    db.prepare("INSERT INTO products (id,name,category,detail,description,price,image_url,model_url,model_format,model_assets_json,room_model_url,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .run(id, v.name, v.category, v.detail, v.description, v.price, imageUrl,
        model?.url || null, model?.format || null, JSON.stringify(model?.assets || []),
        roomModel?.url || null, v.status, ts, ts);
    return sendJson(res, 201, { product: withModel(db.prepare("SELECT * FROM products WHERE id=?").get(id)) });
  }
  if (productIdMatch && ["PUT", "DELETE"].includes(method)) {
    if (!requireAdmin(req, res)) return;
    const id = decodeURIComponent(productIdMatch[1]);
    const current = db.prepare("SELECT * FROM products WHERE id=? AND status != 'deleted'").get(id);
    if (!current) return sendError(res, 404, "Product not found.");
    if (method === "DELETE") {
      db.prepare("UPDATE products SET status='deleted', updated_at=? WHERE id=?").run(now(), id);
      return sendJson(res, 200, { ok: true });
    }
    const fields = await parseMultipart(req);
    const v = productValues(fields, current);
    let imageUrl = current.image_url, modelUrl = current.model_url, roomModelUrl = current.room_model_url;
    const newImage = await writeUpload(fields.image, "image");
    if (newImage) { await removeUpload(imageUrl); imageUrl = newImage; }
    else if (fields.image_url !== undefined && clean(fields.image_url)) imageUrl = cleanUrl(fields.image_url);
    else if (fields.remove_image === "1") { await removeUpload(imageUrl); imageUrl = null; }
    let modelFormat = current.model_format || modelFormatOf(modelUrl || "") || null;
    let modelAssets = parseModelAssets(current);
    const newModel = await writeModelUpload(fields.model);
    if (newModel) {
      await removeModelFiles(current);
      modelUrl = newModel.url; modelFormat = newModel.format; modelAssets = newModel.assets;
    } else if (fields.remove_model === "1") {
      await removeModelFiles(current);
      modelUrl = null; modelFormat = null; modelAssets = [];
    }
    const newRoom = await writeModelUpload(fields.roomModel);
    if (newRoom) { await removeUpload(roomModelUrl); roomModelUrl = newRoom.url; }
    else if (fields.remove_room_model === "1") { await removeUpload(roomModelUrl); roomModelUrl = null; }
    db.prepare("UPDATE products SET name=?,category=?,detail=?,description=?,price=?,image_url=?,model_url=?,model_format=?,model_assets_json=?,room_model_url=?,status=?,updated_at=? WHERE id=?")
      .run(v.name, v.category, v.detail, v.description, v.price, imageUrl, modelUrl, modelFormat, JSON.stringify(modelAssets), roomModelUrl, v.status, now(), id);
    return sendJson(res, 200, { product: withModel(db.prepare("SELECT * FROM products WHERE id=?").get(id)) });
  }

  const projectIdMatch = pathname.match(/^\/api\/admin\/projects\/([^/]+)$/);
  if (pathname === "/api/admin/projects" && ["GET", "POST"].includes(method)) {
    if (!requireAdmin(req, res)) return;
    if (method === "GET") return sendJson(res, 200, { projects: adminProjects() });
    const fields = await parseMultipart(req);
    const v = projectValues(fields);
    const renderUrls = await writeUploads(fields.renders, "image");
    let coverUpload = null;
    try { coverUpload = await writeUpload(fields.image, "image"); }
    catch (error) { for (const url of renderUrls) await removeUpload(url); throw error; }
    const renders = [...new Set([...(coverUpload ? [coverUpload] : []), ...renderUrls])].slice(0, 24);
    const imageUrl = coverUpload || cleanUrl(fields.cover_url) || cleanUrl(fields.image_url) || renders[0] || null;
    if (imageUrl && !renders.includes(imageUrl)) renders.unshift(imageUrl);
    let model = null;
    try { model = await writeModelUpload(fields.model); }
    catch (error) { for (const url of renders) await removeUpload(url); throw error; }
    const id = crypto.randomUUID(); const ts = now();
    db.prepare("INSERT INTO projects (id,title,type,location,summary,image_url,images_json,model_url,model_format,model_assets_json,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .run(id, v.title, v.type, v.location, v.summary, imageUrl, JSON.stringify(renders.slice(0, 24)),
        model?.url || null, model?.format || null, JSON.stringify(model?.assets || []), v.status, ts, ts);
    return sendJson(res, 201, { project: withRenders(db.prepare("SELECT * FROM projects WHERE id=?").get(id)) });
  }
  if (projectIdMatch && ["PUT", "DELETE"].includes(method)) {
    if (!requireAdmin(req, res)) return;
    const id = decodeURIComponent(projectIdMatch[1]);
    const current = db.prepare("SELECT * FROM projects WHERE id=? AND status != 'deleted'").get(id);
    if (!current) return sendError(res, 404, "Project not found.");
    if (method === "DELETE") {
      db.prepare("UPDATE projects SET status='deleted', updated_at=? WHERE id=?").run(now(), id);
      return sendJson(res, 200, { ok: true });
    }
    const fields = await parseMultipart(req);
    const v = projectValues(fields, current);
    const previousRenders = parseRenders(current);
    let renders = keptRenders(fields, current);
    const newRenders = await writeUploads(fields.renders, "image");
    renders = [...new Set([...renders, ...newRenders])].slice(0, 24);
    let imageUrl = current.image_url;
    let coverUpload = null;
    try { coverUpload = await writeUpload(fields.image, "image"); }
    catch (error) { for (const url of newRenders) await removeUpload(url); throw error; }
    if (coverUpload) {
      imageUrl = coverUpload;
      if (!renders.includes(imageUrl)) renders.unshift(imageUrl);
    } else if (fields.cover_url !== undefined && clean(fields.cover_url) && renders.includes(cleanUrl(fields.cover_url))) {
      imageUrl = cleanUrl(fields.cover_url);
    } else if (fields.image_url !== undefined && clean(fields.image_url)) {
      imageUrl = cleanUrl(fields.image_url);
      if (imageUrl && !renders.includes(imageUrl)) renders.unshift(imageUrl);
    } else if (fields.remove_image === "1") {
      imageUrl = renders.find(url => url !== current.image_url) || null;
      renders = renders.filter(url => url !== current.image_url);
    }
    if (!imageUrl || !renders.includes(imageUrl)) imageUrl = renders[0] || null;
    renders = renders.slice(0, 24);
    let modelUrl = current.model_url || null;
    let modelFormat = current.model_format || modelFormatOf(modelUrl || "") || null;
    let modelAssets = parseModelAssets(current);
    const newModel = await writeModelUpload(fields.model);
    if (newModel) {
      await removeModelFiles(current);
      modelUrl = newModel.url; modelFormat = newModel.format; modelAssets = newModel.assets;
    } else if (fields.remove_model === "1") {
      await removeModelFiles(current);
      modelUrl = null; modelFormat = null; modelAssets = [];
    }
    db.prepare("UPDATE projects SET title=?,type=?,location=?,summary=?,image_url=?,images_json=?,model_url=?,model_format=?,model_assets_json=?,status=?,updated_at=? WHERE id=?")
      .run(v.title, v.type, v.location, v.summary, imageUrl, JSON.stringify(renders), modelUrl, modelFormat, JSON.stringify(modelAssets), v.status, now(), id);
    // Delete uploaded files that were removed from the gallery / cover.
    const kept = new Set([...renders, imageUrl].filter(Boolean));
    for (const url of [...previousRenders, current.image_url]) {
      if (url && !kept.has(url)) await removeUpload(url);
    }
    return sendJson(res, 200, { project: withRenders(db.prepare("SELECT * FROM projects WHERE id=?").get(id)) });
  }

  // ---------- Employees & internal mail ----------
  if (pathname === "/api/admin/directory" && method === "GET") {
    if (!requireAuth(req, res)) return;
    const users = db.prepare("SELECT id,name,username,email,role FROM users WHERE active=1 ORDER BY name").all();
    return sendJson(res, 200, { users, companyDomain: COMPANY_DOMAIN, smtpConfigured: smtpConfigured() });
  }
  const employeeIdMatch = pathname.match(/^\/api\/admin\/employees\/([^/]+)$/);
  if (pathname === "/api/admin/employees" && ["GET", "POST"].includes(method)) {
    const me = requireAdmin(req, res); if (!me) return;
    if (method === "GET") {
      const users = db.prepare("SELECT * FROM users ORDER BY is_owner DESC, name").all().map(publicUser);
      return sendJson(res, 200, { employees: users, companyDomain: COMPANY_DOMAIN });
    }
    const body = await parseJson(req);
    const name = clean(body.name, 80);
    const username = clean(body.username, 60).toLowerCase().replace(/@.*$/, "");
    const role = body.role === "admin" ? "admin" : "employee";
    const password = String(body.password || "");
    if (name.length < 2) return sendError(res, 400, "Add the employee's name.");
    if (!/^[a-z0-9_. -]{2,60}$/.test(username) || /\s/.test(username)) return sendError(res, 400, "Username: letters, numbers, dots, dashes or underscores (no spaces).");
    if (password.length < 8) return sendError(res, 400, "Give a temporary password of at least 8 characters. They will be asked to change it.");
    const email = `${username}@${COMPANY_DOMAIN}`;
    if (db.prepare("SELECT id FROM users WHERE lower(username)=? OR lower(email)=?").get(username, email))
      return sendError(res, 409, "That username/email already exists. Choose another.");
    const id = crypto.randomUUID(); const ts = now();
    db.prepare("INSERT INTO users (id,name,username,email,role,password_hash,active,must_change_password,is_owner,created_at,updated_at) VALUES (?,?,?,?,?,?,1,1,0,?,?)")
      .run(id, name, username, email, role, hashPassword(password), ts, ts);
    return sendJson(res, 201, { employee: publicUser(userById(id)) });
  }
  if (employeeIdMatch && ["PATCH", "DELETE"].includes(method)) {
    const me = requireAdmin(req, res); if (!me) return;
    const id = decodeURIComponent(employeeIdMatch[1]);
    const target = userById(id);
    if (!target) return sendError(res, 404, "Employee not found.");
    if (target.is_owner) return sendError(res, 400, "The owner account cannot be edited or deleted here.");
    if (method === "DELETE") {
      db.prepare("DELETE FROM mail_recipients WHERE user_id=?").run(id);
      db.prepare("DELETE FROM users WHERE id=?").run(id);
      for (const [token, sess] of sessions) if (sess.userId === id) sessions.delete(token);
      return sendJson(res, 200, { ok: true });
    }
    const body = await parseJson(req);
    const name = body.name === undefined ? target.name : clean(body.name, 80);
    const role = body.role === undefined ? target.role : (body.role === "admin" ? "admin" : "employee");
    const active = body.active === undefined ? target.active : (body.active ? 1 : 0);
    if (name.length < 2) return sendError(res, 400, "Add the employee's name.");
    let hash = target.password_hash, mustChange = target.must_change_password;
    if (body.password) {
      if (String(body.password).length < 8) return sendError(res, 400, "Temporary password must be at least 8 characters.");
      hash = hashPassword(String(body.password)); mustChange = 1;
    }
    db.prepare("UPDATE users SET name=?,role=?,active=?,password_hash=?,must_change_password=?,updated_at=? WHERE id=?")
      .run(name, role, active, hash, mustChange, now(), id);
    if (!active) for (const [token, sess] of sessions) if (sess.userId === id) sessions.delete(token);
    return sendJson(res, 200, { employee: publicUser(userById(id)) });
  }
  const mailAttachMatch = pathname.match(/^\/api\/admin\/mail\/attachments\/([^/]+)$/);
  if (mailAttachMatch && method === "GET") {
    const me = currentUser(req); if (!me) return sendError(res, 401, "Sign in to manage AQIQ.");
    const att = db.prepare("SELECT * FROM mail_attachments WHERE id=?").get(decodeURIComponent(mailAttachMatch[1]));
    if (!att) return sendError(res, 404, "Attachment not found.");
    const msg = db.prepare("SELECT sender_id FROM mail_messages WHERE id=?").get(att.message_id);
    const isRecip = db.prepare("SELECT 1 x FROM mail_recipients WHERE message_id=? AND user_id=?").get(att.message_id, me.id);
    if (!msg || (msg.sender_id !== me.id && !isRecip)) return sendError(res, 403, "This attachment is not in your mailbox.");
    const filePath = path.join(uploadRoot, "mail", path.basename(att.stored_name));
    try {
      const stat = await fsp.stat(filePath);
      res.writeHead(200, { "Content-Type": att.mime || "application/octet-stream", "Content-Length": stat.size,
        "Content-Disposition": `attachment; filename="${att.filename.replace(/"/g, "")}"`, "Cache-Control": "no-store", ...securityHeaders() });
      fs.createReadStream(filePath).pipe(res);
    } catch { return sendError(res, 404, "Attachment file is missing."); }
    return;
  }
  const mailIdMatch = pathname.match(/^\/api\/admin\/mail\/([^/]+)$/);
  if (pathname === "/api/admin/mail" && method === "GET") {
    const me = currentUser(req); if (!me) return sendError(res, 401, "Sign in to manage AQIQ.");
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const folder = url.searchParams.get("folder") || "inbox";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    let rows;
    if (folder === "sent") {
      rows = db.prepare("SELECT * FROM mail_messages WHERE sender_id=? AND sender_deleted=0 ORDER BY created_at DESC LIMIT 200").all(me.id);
    } else if (folder === "starred") {
      rows = db.prepare(`SELECT m.*, r.is_read _is_read, r.starred _starred, r.archived _archived FROM mail_messages m
        JOIN mail_recipients r ON r.message_id=m.id AND r.user_id=? WHERE r.deleted=0 AND r.starred=1
        UNION SELECT m.*, m.sender_read, m.sender_starred, m.sender_archived FROM mail_messages m
        WHERE m.sender_id=? AND m.sender_deleted=0 AND m.sender_starred=1 ORDER BY created_at DESC LIMIT 200`).all(me.id, me.id);
    } else {
      const archived = folder === "archive" ? 1 : 0;
      rows = db.prepare(`SELECT m.*, r.is_read _is_read, r.starred _starred, r.archived _archived FROM mail_messages m
        JOIN mail_recipients r ON r.message_id=m.id AND r.user_id=? WHERE r.deleted=0 AND r.archived=?
        ORDER BY m.created_at DESC LIMIT 200`).all(me.id, archived);
    }
    let messages = rows.map(r => mailRowFor(me, r));
    if (q) messages = messages.filter(m => JSON.stringify(m).toLowerCase().includes(q));
    return sendJson(res, 200, { messages, counts: mailCounts(me.id), smtpConfigured: smtpConfigured(), companyDomain: COMPANY_DOMAIN });
  }
  if (pathname === "/api/admin/mail" && method === "POST") {
    const me = currentUser(req); if (!me) return sendError(res, 401, "Sign in to manage AQIQ.");
    const isMultipart = (req.headers["content-type"] || "").includes("multipart/form-data");
    const fields = isMultipart ? await parseMultipart(req) : await parseJson(req);
    const subject = clean(fields.subject, 200) || "(no subject)";
    const bodyText = clean(fields.body, 20000);
    if (!bodyText) return sendError(res, 400, "Write a message first.");
    let toList = fields.to;
    if (typeof toList === "string") { try { toList = JSON.parse(toList); } catch { toList = toList.split(/[,\s]+/).filter(Boolean); } }
    if (!Array.isArray(toList)) toList = [];
    const recipientIds = new Set(); const external = [];
    for (const raw of toList.map(v => clean(v, 160).toLowerCase()).filter(Boolean)) {
      if (raw === "all" || raw === "everyone" || raw === `all@${COMPANY_DOMAIN}`) {
        for (const u of db.prepare("SELECT id FROM users WHERE active=1").all()) recipientIds.add(u.id);
        continue;
      }
      const u = db.prepare("SELECT * FROM users WHERE active=1 AND (lower(username)=? OR lower(email)=?)").get(raw, raw);
      if (u) { recipientIds.add(u.id); continue; }
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) && !raw.endsWith("@" + COMPANY_DOMAIN)) { external.push(raw); continue; }
      return sendError(res, 400, `Recipient not found: ${raw}. Pick an employee, or use a full external email address.`);
    }
    recipientIds.delete(me.id);
    if (!recipientIds.size && !external.length) return sendError(res, 400, "Choose at least one recipient (or “All employees”).");
    if (external.length && !smtpConfigured())
      return sendError(res, 400, "External email is not set up yet. Internal mail to employees works free now. To email outside addresses, add free SMTP settings (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM — e.g. Brevo or Resend free tier) in the server environment. See FREE-GO-LIVE.md.");
    // Attachments (multipart field "attachments", max 5 files / 10 MB total)
    const files = (Array.isArray(fields.attachments) ? fields.attachments : fields.attachments ? [fields.attachments] : []).filter(f => f?.filename && f.data?.length);
    if (files.length > 5) return sendError(res, 400, "Attach at most 5 files.");
    let total = 0; const saved = [];
    try {
      for (const f of files) {
        total += f.data.length;
        if (total > MAIL_ATTACH_MAX) throw Object.assign(new Error("Attachments must total under 10 MB."), { status: 413 });
        if (!MAIL_ATTACH_EXTS.has(path.extname(f.filename).toLowerCase()))
          throw Object.assign(new Error("That attachment type is not allowed. Use PDF, images, Office files, ZIP or 3D files."), { status: 400 });
        const storedName = `${crypto.randomUUID()}-${safeFileName(f.filename)}`;
        await fsp.writeFile(path.join(uploadRoot, "mail", storedName), f.data);
        saved.push({ filename: safeFileName(f.filename), storedName, mime: f.contentType || "application/octet-stream", size: f.data.length });
      }
    } catch (e) { for (const a of saved) await fsp.unlink(path.join(uploadRoot, "mail", a.storedName)).catch(() => {}); throw e; }
    let externalError = null;
    if (external.length) {
      try { await smtpSend({ to: external, subject, body: bodyText, attachments: saved, fromName: `${me.name} (AQIQ)` }); }
      catch (e) { externalError = e.message; }
    }
    if (externalError && !recipientIds.size) {
      for (const a of saved) await fsp.unlink(path.join(uploadRoot, "mail", a.storedName)).catch(() => {});
      return sendError(res, 502, `External email could not be sent: ${externalError}`);
    }
    const id = createInternalMail({ sender: me, senderName: me.name, senderEmail: me.email,
      recipientIds: [...recipientIds], externalTo: external, subject, body: bodyText,
      replyToId: clean(fields.replyToId, 80) || null, attachments: saved });
    return sendJson(res, 201, { ok: true, id, counts: mailCounts(me.id),
      ...(externalError ? { warning: `Saved to Sent and delivered internally, but external sending failed: ${externalError}` } : {}) });
  }
  if (mailIdMatch && ["GET", "PATCH"].includes(method)) {
    const me = currentUser(req); if (!me) return sendError(res, 401, "Sign in to manage AQIQ.");
    const id = decodeURIComponent(mailIdMatch[1]);
    const msg = db.prepare("SELECT * FROM mail_messages WHERE id=?").get(id);
    if (!msg) return sendError(res, 404, "Message not found.");
    const recip = db.prepare("SELECT * FROM mail_recipients WHERE message_id=? AND user_id=?").get(id, me.id);
    const isSender = msg.sender_id === me.id;
    if (!recip && !isSender) return sendError(res, 403, "This message is not in your mailbox.");
    if (method === "GET") {
      if (recip && !recip.is_read) db.prepare("UPDATE mail_recipients SET is_read=1 WHERE message_id=? AND user_id=?").run(id, me.id);
      const row = recip ? { ...msg, _is_read: 1, _starred: recip.starred, _archived: recip.archived } : msg;
      return sendJson(res, 200, { message: mailRowFor(me, row), counts: mailCounts(me.id) });
    }
    const body = await parseJson(req);
    if (recip) {
      const cur = recip;
      db.prepare("UPDATE mail_recipients SET is_read=?,starred=?,archived=?,deleted=? WHERE message_id=? AND user_id=?").run(
        body.read === undefined ? cur.is_read : (body.read ? 1 : 0),
        body.starred === undefined ? cur.starred : (body.starred ? 1 : 0),
        body.archived === undefined ? cur.archived : (body.archived ? 1 : 0),
        body.deleted === undefined ? cur.deleted : (body.deleted ? 1 : 0), id, me.id);
    } else {
      db.prepare("UPDATE mail_messages SET sender_read=?,sender_starred=?,sender_archived=?,sender_deleted=? WHERE id=?").run(
        body.read === undefined ? msg.sender_read : (body.read ? 1 : 0),
        body.starred === undefined ? msg.sender_starred : (body.starred ? 1 : 0),
        body.archived === undefined ? msg.sender_archived : (body.archived ? 1 : 0),
        body.deleted === undefined ? msg.sender_deleted : (body.deleted ? 1 : 0), id);
    }
    return sendJson(res, 200, { ok: true, counts: mailCounts(me.id) });
  }

  return sendError(res, 404, "API route not found.");
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) await handleApi(req, res, url.pathname);
    else if (["GET", "HEAD"].includes(req.method)) await serveStatic(req, res, url.pathname);
    else sendError(res, 405, "Method not allowed.");
  } catch (error) {
    console.error("AQIQ server error:", error.message);
    if (!res.headersSent) sendError(res, error.status || 500, error.status ? error.message : "The server could not complete the request.");
  }
});
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => {
    console.log(`AQIQ: ${signal} received, shutting down gracefully…`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 8000).unref();
  });
}
server.on("error", error => console.error("AQIQ server error:", error.message));
server.listen(port, host, () => {
  console.log(`AQIQ is running at http://localhost:${port}`);
  console.log(`Admin dashboard: http://localhost:${port}/admin.html`);
});
