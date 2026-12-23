/* AQIQ shared app (shop + dashboard page) */
window.__aqiqVersion="20261223-16";var AQIQ_VERSION="20261223-16";
var DASH_PAGE=!!(document.body&&document.body.classList.contains("dash-page"));
function aqiqEl(id){var e=document.getElementById(id);if(e)return e;if(!aqiqEl._d)aqiqEl._d={};return aqiqEl._d[id]||(aqiqEl._d[id]=document.createElement("div"));}
function goShop(hash){window.location.href="index.html"+(hash||"");}
/* Imported images: stored data keeps "assets/imported/<file>.jpg"; render resolves to the embedded data URI (assets/imported-images.js) so GitHub Pages needs no binary JPGs. */
function importedSrc(src){return window.__aqiqImportedSrc?window.__aqiqImportedSrc(src):src;}

var PRODUCTS=[{"id": "classic-sofa", "name": "Classic Sofa", "nameAr": "كنبة كلاسيكية", "category": "Sofas", "detail": "Elegant and comfortable", "detailAr": "أنيقة ومريحة", "description": "Elegant and comfortable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "أنيقة ومريحة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2499, "image": "assets/imported/classic-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "modern-sofa", "name": "Modern Sofa", "nameAr": "كنبة عصرية", "category": "Sofas", "detail": "Luxurious and durable", "detailAr": "فاخرة ومتينة", "description": "Luxurious and durable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "فاخرة ومتينة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 3299, "image": "assets/imported/modern-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "neo-classic", "name": "Neo Classic", "nameAr": "نيو كلاسيك", "category": "Sofas", "detail": "Soft and inviting", "detailAr": "ناعمة ومرحّبة", "description": "Soft and inviting. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "ناعمة ومرحّبة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1899, "image": "assets/imported/neo-classic.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "l-shaped-corner-sofa", "name": "L-Shaped Corner Sofa", "nameAr": "كنبة زاوية على شكل L", "category": "Sofas", "detail": "Maximize your space", "detailAr": "تستغل المساحة بأفضل شكل", "description": "Maximize your space. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "تستغل المساحة بأفضل شكل. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 3799, "image": "assets/imported/l-shaped-corner-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "luxury-velvet-sofa", "name": "Luxury Velvet Sofa", "nameAr": "كنبة مخملية فاخرة", "category": "Sofas", "detail": "Elegant and sophisticated", "detailAr": "أنيقة وراقية", "description": "Elegant and sophisticated. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "أنيقة وراقية. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2999, "image": "assets/imported/luxury-velvet-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "modular-sofa-set", "name": "Modular Sofa Set", "nameAr": "طقم كنب قابل للتركيب", "category": "Sofas", "detail": "Customizable configuration", "detailAr": "تكوين قابل للتخصيص", "description": "Customizable configuration. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "تكوين قابل للتخصيص. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 4299, "image": "assets/imported/modular-sofa-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "chaise-lounge-sofa", "name": "Chaise Lounge Sofa", "nameAr": "كرسي استرخاء شيزلونج", "category": "Sofas", "detail": "Perfect for relaxation", "detailAr": "مثالي للاسترخاء", "description": "Perfect for relaxation. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مثالي للاسترخاء. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 3499, "image": "assets/imported/chaise-lounge-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "convertible-sleeper-sofa", "name": "Convertible Sleeper Sofa", "nameAr": "كنبة سرير قابلة للتحويل", "category": "Sofas", "detail": "Comfort for guests", "detailAr": "راحة للضيوف", "description": "Comfort for guests. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "راحة للضيوف. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2799, "image": "assets/imported/convertible-sleeper-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "king-size-platform-bed", "name": "King Size Platform Bed", "nameAr": "سرير كينغ بقاعدة", "category": "Beds", "detail": "Modern and minimalist", "detailAr": "عصري وبسيط", "description": "Modern and minimalist. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "عصري وبسيط. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1899, "image": "assets/imported/king-size-platform-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "queen-upholstered-bed", "name": "Queen Upholstered Bed", "nameAr": "سرير كوين منجّد", "category": "Beds", "detail": "Plush and comfortable", "detailAr": "فخم ومريح", "description": "Plush and comfortable. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "فخم ومريح. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2299, "image": "assets/imported/queen-upholstered-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "luxury-canopy-bed", "name": "Luxury Canopy Bed", "nameAr": "سرير مظلة فاخر", "category": "Beds", "detail": "Elegant and dramatic", "detailAr": "أنيق ومميز", "description": "Elegant and dramatic. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "أنيق ومميز. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 3499, "image": "assets/imported/luxury-canopy-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "queen-size-bed", "name": "Queen Size Bed", "nameAr": "سرير كوين", "category": "Beds", "detail": "Practical and spacious", "detailAr": "عملي وواسع", "description": "Practical and spacious. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "عملي وواسع. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2599, "image": "assets/imported/queen-size-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "kids-bunk-bed", "name": "Kids Bunk Bed", "nameAr": "سرير أطفال بطابقين", "category": "Beds", "detail": "Fun and space-saving", "detailAr": "ممتع وموفر للمساحة", "description": "Fun and space-saving. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "ممتع وموفر للمساحة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1299, "image": "assets/imported/kids-bunk-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "classic-sleigh-bed", "name": "Classic Sleigh Bed", "nameAr": "سرير كلاسيكي", "category": "Beds", "detail": "Timeless elegance", "detailAr": "أناقة خالدة", "description": "Timeless elegance. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "أناقة خالدة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2899, "image": "assets/imported/classic-sleigh-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "double-bed", "name": "Double Bed", "nameAr": "سرير مزدوج", "category": "Beds", "detail": "Statement piece", "detailAr": "قطعة لافتة", "description": "Statement piece. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "قطعة لافتة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 3799, "image": "assets/imported/double-bed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "versatile-daybed", "name": "Versatile Daybed", "nameAr": "سرير نهاري متعدد الاستخدام", "category": "Beds", "detail": "Sofa by day, bed by night", "detailAr": "كنبة نهاراً وسرير ليلاً", "description": "Sofa by day, bed by night. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "كنبة نهاراً وسرير ليلاً. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1599, "image": "assets/imported/versatile-daybed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "extendable-dining-table", "name": "Extendable Dining Table", "nameAr": "طاولة طعام قابلة للتمديد", "category": "Dining", "detail": "Perfect for gatherings", "detailAr": "مثالية للتجمعات", "description": "Perfect for gatherings. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مثالية للتجمعات. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1799, "image": "assets/imported/extendable-dining-table.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "upholstered-dining-chairs", "name": "Upholstered Dining Chairs", "nameAr": "كراسي طعام منجّدة", "category": "Dining", "detail": "Set of 6 elegant chairs", "detailAr": "طقم من ٦ كراسٍ أنيقة", "description": "Set of 6 elegant chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طقم من ٦ كراسٍ أنيقة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1299, "image": "assets/imported/upholstered-dining-chairs.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "modern-bar-stools", "name": "Modern Bar Stools", "nameAr": "كراسي بار عصرية", "category": "Dining", "detail": "Set of 4 counter stools", "detailAr": "طقم من ٤ كراسي بار", "description": "Set of 4 counter stools. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طقم من ٤ كراسي بار. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 899, "image": "assets/imported/modern-bar-stools.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "sideboard-buffet-cabinet", "name": "Sideboard Buffet Cabinet", "nameAr": "خزانة بوفيه جانبية", "category": "Dining", "detail": "Ample storage space", "detailAr": "مساحة تخزين واسعة", "description": "Ample storage space. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مساحة تخزين واسعة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1499, "image": "assets/imported/sideboard-buffet-cabinet.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "round-dining-table", "name": "Round Dining Table", "nameAr": "طاولة طعام دائرية", "category": "Dining", "detail": "Intimate dining experience", "detailAr": "تجربة طعام حميمة", "description": "Intimate dining experience. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "تجربة طعام حميمة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1599, "image": "assets/imported/round-dining-table.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "dining-bench", "name": "Dining Bench", "nameAr": "مقعد طعام", "category": "Dining", "detail": "Seats 3 comfortably", "detailAr": "يتسع لثلاثة أشخاص براحة", "description": "Seats 3 comfortably. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "يتسع لثلاثة أشخاص براحة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 699, "image": "assets/imported/dining-bench.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "kitchen-island", "name": "Kitchen Island", "nameAr": "جزيرة مطبخ", "category": "Dining", "detail": "With storage and seating", "detailAr": "مع تخزين ومقاعد", "description": "With storage and seating. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مع تخزين ومقاعد. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2299, "image": "assets/imported/kitchen-island.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "china-display-cabinet", "name": "China Display Cabinet", "nameAr": "خزانة عرض الصيني", "category": "Dining", "detail": "Showcase your fine china", "detailAr": "اعرض الصيني الفاخر", "description": "Showcase your fine china. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "اعرض الصيني الفاخر. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1899, "image": "assets/imported/china-display-cabinet.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "executive-desk", "name": "Executive Desk", "nameAr": "مكتب تنفيذي", "category": "Office", "detail": "Spacious and professional", "detailAr": "واسع واحترافي", "description": "Spacious and professional. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "واسع واحترافي. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1299, "image": "assets/imported/executive-desk.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "ergonomic-office-chair", "name": "Ergonomic Office Chair", "nameAr": "كرسي مكتب مريح", "category": "Office", "detail": "All-day comfort", "detailAr": "راحة طوال اليوم", "description": "All-day comfort. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "راحة طوال اليوم. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 599, "image": "assets/imported/ergonomic-office-chair.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "modular-bookshelf", "name": "Modular Bookshelf", "nameAr": "مكتبة قابلة للتركيب", "category": "Office", "detail": "Organize in style", "detailAr": "نظّم بأناقة", "description": "Organize in style. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "نظّم بأناقة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 899, "image": "assets/imported/modular-bookshelf.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "lateral-filing-cabinet", "name": "Lateral Filing Cabinet", "nameAr": "خزانة ملفات جانبية", "category": "Office", "detail": "4-drawer storage solution", "detailAr": "تخزين بأربعة أدراج", "description": "4-drawer storage solution. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "تخزين بأربعة أدراج. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 499, "image": "assets/imported/lateral-filing-cabinet.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "adjustable-standing-desk", "name": "Adjustable Standing Desk", "nameAr": "مكتب وقوف قابل للتعديل", "category": "Office", "detail": "Electric height adjustment", "detailAr": "تعديل كهربائي للارتفاع", "description": "Electric height adjustment. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "تعديل كهربائي للارتفاع. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1099, "image": "assets/imported/adjustable-standing-desk.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "conference-table", "name": "Conference Table", "nameAr": "طاولة اجتماعات", "category": "Office", "detail": "Seats 8 comfortably", "detailAr": "يتسع لثمانية أشخاص براحة", "description": "Seats 8 comfortably. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "يتسع لثمانية أشخاص براحة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2499, "image": "assets/imported/conference-table.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "office-credenza", "name": "Office Credenza", "nameAr": "خزانة مكتب", "category": "Office", "detail": "Elegant storage solution", "detailAr": "حل تخزين أنيق", "description": "Elegant storage solution. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "حل تخزين أنيق. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1199, "image": "assets/imported/office-credenza.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "visitor-chair-set", "name": "Visitor Chair Set", "nameAr": "طقم كراسي زوار", "category": "Office", "detail": "Set of 2 comfortable chairs", "detailAr": "طقم من كرسيين مريحين", "description": "Set of 2 comfortable chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طقم من كرسيين مريحين. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 799, "image": "assets/imported/visitor-chair-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "7-piece-patio-set", "name": "7-Piece Patio Set", "nameAr": "طقم فناء من ٧ قطع", "category": "Outdoor", "detail": "Table, 6 chairs, and umbrella", "detailAr": "طاولة و٦ كراسٍ ومظلة", "description": "Table, 6 chairs, and umbrella. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طاولة و٦ كراسٍ ومظلة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1599, "image": "assets/imported/7-piece-patio-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "outdoor-sectional-sofa", "name": "Outdoor Sectional Sofa", "nameAr": "كنبة خارجية قطاعية", "category": "Outdoor", "detail": "Weather-resistant fabric", "detailAr": "قماش مقاوم للعوامل الجوية", "description": "Weather-resistant fabric. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "قماش مقاوم للعوامل الجوية. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 2299, "image": "assets/imported/outdoor-sectional-sofa.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "outdoor-dining-set", "name": "Outdoor Dining Set", "nameAr": "طقم طعام خارجي", "category": "Outdoor", "detail": "Rattan table and chairs", "detailAr": "طاولة وكراسٍ من الروطان", "description": "Rattan table and chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طاولة وكراسٍ من الروطان. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1299, "image": "assets/imported/outdoor-dining-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "adjustable-sun-lounger", "name": "Adjustable Sun Lounger", "nameAr": "كرسي تشميس قابل للتعديل", "category": "Outdoor", "detail": "Perfect for poolside", "detailAr": "مثالي بجانب المسبح", "description": "Perfect for poolside. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مثالي بجانب المسبح. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 499, "image": "assets/imported/adjustable-sun-lounger.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "outdoor-fire-pit-set", "name": "Outdoor Fire Pit Set", "nameAr": "طقم موقد خارجي", "category": "Outdoor", "detail": "With 4 comfortable chairs", "detailAr": "مع ٤ كراسٍ مريحة", "description": "With 4 comfortable chairs. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مع ٤ كراسٍ مريحة. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1199, "image": "assets/imported/outdoor-fire-pit-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "hanging-swing-chair", "name": "Hanging Swing Chair", "nameAr": "كرسي أرجوحة معلّق", "category": "Outdoor", "detail": "Relaxing cocoon style", "detailAr": "أسلوب شرنقة مريح", "description": "Relaxing cocoon style. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "أسلوب شرنقة مريح. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 399, "image": "assets/imported/hanging-swing-chair.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "outdoor-bar-set", "name": "Outdoor Bar Set", "nameAr": "طقم بار خارجي", "category": "Outdoor", "detail": "Bar table with 4 stools", "detailAr": "طاولة بار مع ٤ كراسٍ", "description": "Bar table with 4 stools. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "طاولة بار مع ٤ كراسٍ. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 899, "image": "assets/imported/outdoor-bar-set.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}, {"id": "outdoor-daybed", "name": "Outdoor Daybed", "nameAr": "سرير نهاري خارجي", "category": "Outdoor", "detail": "With canopy and cushions", "detailAr": "مع مظلة ووسائد", "description": "With canopy and cushions. Crafted in Saudi Arabia by AQIQ — premium quality, custom design options and professional delivery & installation.", "descAr": "مع مظلة ووسائد. صُنع في المملكة العربية السعودية بواسطة عقيق — جودة عالية وخيارات تصميم مخصصة وتوصيل وتركيب احترافي.", "price": 1499, "image": "assets/imported/outdoor-daybed.jpg", "badge": "Made in Saudi Arabia", "imported": true, "custom": true}];

/* ---------- Language, theme, dashboard-managed products ---------- */
var I18N={en:{"topbar": "Complimentary white-glove delivery &nbsp;·&nbsp; <b>The Collection</b> &nbsp;·&nbsp; Private showroom appointments", "logoSub": "Furniture", "navRooms": "Rooms", "navCollection": "Collection", "navStory": "Our Story", "navShowroom": "Showroom", "bag": "Bag", "dashboard": "Dashboard", "light": "Light", "dark": "Dark", "heroEyebrow": "A.QIQ · The Home Tour", "heroLine1": "Make room", "heroLine2": "for <em>living.</em>", "heroLede": "Step inside. Scroll, and the camera glides from room to room — furniture composed like architecture, finished in charcoal and brushed gold.", "explore": "Explore the Collection", "statPieces": "Signature Pieces", "statRooms": "Rooms, Composed", "statWarranty": "Craft Warranty", "catEyebrow": "Explore Our Furniture Categories", "catTitle": "Five collections,<br><em>one Saudi craft.</em>", "catText": "Every AQIQ piece begins as a sketch of how a room should feel at golden hour — then it is built, by hand, to hold that feeling for decades.", "living": "Living", "bedroom": "Bedroom", "dining": "Dining", "livingDesc": "Sofas & chairs for long afternoons", "bedroomDesc": "Rest, composed in soft light", "diningDesc": "Room for one more, always", "discover": "Discover →", "colEyebrow": "The Collection", "colTitle": "Signature <em>pieces</em>", "colText": "Deep seats, honest timber and upholstery that holds its calm for years. Add to your bag, or order any piece directly on WhatsApp.", "allPieces": "All", "searchPh": "Search products…", "storyEyebrow": "Made in Saudi Arabia · Our Story", "storyTitle": "Transforming spaces with <em>Saudi craftsmanship.</em>", "storyP1": "Discover furniture and interiors designed to inspire and built to last — the perfect blend of traditional craftsmanship and modern design excellence, made in Saudi Arabia.", "storyP2": "Aligned with Saudi Vision 2030, we create spaces that reflect progress, heritage and innovation: vibrant society, thriving economy and an ambitious nation — sustainable, culturally rich and built for the future. Visit our Riyadh showroom to sit, linger and see the finishes in real light.", "sign": "— The AQIQ Atelier", "book": "Book a Private Viewing", "svc1t": "Delivery & installation", "svc1p": "Delivered, placed and styled in your room by our own team — packaging taken away, nothing left but the piece.", "svc2t": "Ten-Year Craft Warranty", "svc2p": "Made-to-measure sizes, fabrics and finishes for your room, with in-home measuring. If it ever falters, we repair it — quietly and free.", "svc3t": "Design Consultation", "svc3p": "A complimentary session with an AQIQ designer to compose your room — layout, palette and finishing touches.", "newsEyebrow": "The Private List", "newsTitle": "First sight of <em>new pieces,</em> before anyone else.", "newsText": "One letter a month — new designs, showroom evenings and pieces made in small numbers. Never more.", "emailPh": "Your email address", "join": "Join the List", "newsOk": "Welcome to the private list — your first letter arrives soon. ✦", "footText": "Furniture composed like architecture — charcoal, timber and brushed gold, designed for Saudi homes.", "footCollection": "Collection", "footHouse": "The House", "footConcierge": "Concierge", "privateList": "Private List", "showroomAppt": "Showroom — by appointment", "hours": "Sat – Thu 9am – 9pm · Fri 4pm – 9pm", "sarNote": "All prices in Saudi Riyal (SAR).", "rights": "© 2026 AQIQ Furniture & Designs", "makeRoom": "Make room for living. ✦", "yourBag": "Your Bag", "subtotal": "Subtotal", "drawerNote": "White-glove delivery & placement included. Taxes calculated at confirmation.", "checkout": "Request These Pieces", "piece": "piece", "pieces": "pieces", "bagEmptyTitle": "Your bag is empty.", "bagEmptyText": "Beautiful rooms start with a single piece.", "each": "each", "remove": "Remove", "addedToast": "added to your bag", "conciergeToast": "Opening your email to send the request to our <b>concierge</b> ✦", "newsToast": "Welcome to the <b>private list</b> ✦", "addBag": "Add to bag", "modalNote": "White-glove delivery · 10-year craft warranty", "emptyTitle": "Nothing here — yet.", "emptyText": "Try another room, or a different word.", "preview": "Preview", "marquee": ["Make room for living", "Hand-finished in the atelier", "White-glove delivery", "Ten-year craft warranty", "Dark · Gold · Unhurried"], "slideKicker1": "Nº 01 · Living", "slideTitle1": "The Signature Living Room", "slideText1": "Deep tones and brushed gold, composed for long afternoons.", "slideKicker2": "Nº 02 · Bedroom", "slideTitle2": "The Slow Morning Bedroom", "slideText2": "Rest, composed in soft light — wake up a little slower.", "slideKicker3": "Nº 03 · Dining", "slideTitle3": "The Gather Dining Room", "slideText3": "Honest wood and gentle curves. Room for one more, always.", "slideKicker4": "Nº 04 · The Showroom", "slideTitle4": "Inside the AQIQ Showroom", "slideText4": "Sit, linger, and see the finishes in real light.", "slideAlt1": "A luxurious dark living room with gold accents and elegant furniture", "slideAlt2": "Serene luxury bedroom with a dressed bed", "slideAlt3": "Refined dining room set for gathering", "slideAlt4": "Inside the AQIQ showroom — dark walls, warm light, curated furniture", "slideshowLabel": "AQIQ rooms slideshow", "chooseRoom": "Choose a room", "showRoom": "Show room", "prevRoom": "Previous room", "nextRoom": "Next room", "pauseShow": "Pause slideshow", "playShow": "Play slideshow", "createTitle": "Create your login", "createText": "First visit? Choose a username and password for this preview dashboard. They are saved only in this browser.", "loginTitle": "Welcome back", "loginText": "Log in with the username and password you created for this preview.", "username": "Username", "password": "Password", "confirmPassword": "Confirm password", "createBtn": "Create login & open dashboard", "loginBtn": "Log in to dashboard", "resetLogin": "Forgot it? Reset preview login", "resetLoginConfirm": "Tap again to reset login", "previewNote": "<b>Preview only:</b> this login lives in your browser (localStorage), not on a server. Your downloadable real website has the full secure dashboard.", "manageTitle": "Manage your website", "welcome": "Welcome", "manageText": "Changes appear in the shop instantly and are saved in this browser.", "viewShop": "View shop",
    "backShop": "← Back to shop", "logout": "Log out", "addProduct": "Add a product", "addProductText": "Name, room, price in SAR and a photo link. It will appear in the shop right away.", "prodName": "Product name", "category": "Category", "priceSar": "Price (SAR)", "photoUrl": "Photo URL (optional)", "photoUrlPh": "https://… (leave empty to use a sample photo)", "addBtn": "Add to shop", "realSiteNote": "<b>Preview dashboard:</b> designs, renders and product edits here are saved only in this browser. Your downloadable real website has the full secure dashboard.", "resetProducts": "Restore original products", "resetProductsConfirm": "Tap again to restore originals", "statProducts": "Products", "statPublished": "Published", "statHidden": "Hidden", "published": "Published", "hidden": "Hidden", "delete": "Delete", "customDetail": "New piece from the dashboard", "customDesc": "Added from the AQIQ dashboard preview.", "errFill": "Please fill in every field.", "errMatch": "The two passwords do not match.", "errShort": "Password must be at least 4 characters.", "errLogin": "Wrong username or password. Try again.", "errProduct": "Please add a name and a price above 0.", "createdToast": "Login created — welcome to your <b>dashboard</b> ✦", "loggedToast": "Welcome back to the <b>dashboard</b> ✦", "loggedOutToast": "Logged out. See you soon ✦", "savedToast": "Saved — the shop is updated ✦", "addedProductToast": "added to the shop ✦", "resetDoneToast": "Original products restored ✦", "loginResetToast": "Preview login reset — create a new one ✦"},ar:{"topbar": "توصيل فاخر مجاني &nbsp;·&nbsp; <b>المجموعة المميزة</b> &nbsp;·&nbsp; مواعيد خاصة في صالة العرض", "logoSub": "للأثاث", "navRooms": "الغرف", "navCollection": "المجموعة", "navStory": "قصتنا", "navShowroom": "صالة العرض", "bag": "الحقيبة", "dashboard": "لوحة التحكم", "light": "فاتح", "dark": "داكن", "heroEyebrow": "عقيق · جولة المنزل", "heroLine1": "اصنع مساحة", "heroLine2": "لـ<em>الحياة.</em>", "heroLede": "قطع منحوتة بألوان عميقة وذهب مصقول — أثاث يُصاغ كالمجوهرات للمنزل، ليُعاش به بجمال كل يوم.", "explore": "اكتشف المجموعة", "statPieces": "قطعة مميزة", "statRooms": "غرف مصممة", "statWarranty": "ضمان الحرفية", "catEyebrow": "استكشف فئات الأثاث", "catTitle": "خمس مجموعات،<br><em>حرفية سعودية واحدة.</em>", "catText": "تبدأ كل قطعة من عقيق كرسم لشعور الغرفة عند الغروب — ثم تُصنع يدوياً لتحفظ هذا الشعور لعقود.", "living": "المعيشة", "bedroom": "النوم", "dining": "الطعام", "livingDesc": "كنب وكراسٍ لأمسيات طويلة", "bedroomDesc": "راحة تتشكل في ضوء ناعم", "diningDesc": "مكان لشخص آخر دائماً", "discover": "اكتشف ←", "colEyebrow": "المجموعة المميزة", "colTitle": "قطع<br><em>تبقى مدى الحياة.</em>", "colText": "خشب صادق، وسائد عميقة، ومنحنيات لطيفة — بلمسة خفيفة من الذهب. اضغط أي قطعة لمعاينتها عن قرب.", "allPieces": "كل القطع", "searchPh": "ابحث في المجموعة…", "storyEyebrow": "صُنع في السعودية · قصتنا", "storyTitle": "نحوّل المساحات <em>بحرفية سعودية.</em>", "storyP1": "اكتشف أثاثاً وتصاميم داخلية تُلهم وتدوم — مزيج مثالي من الحرفية التقليدية والتصميم العصري، صُنع في المملكة العربية السعودية.", "storyP2": "بما يتماشى مع رؤية السعودية 2030، نصمم مساحات تعكس التقدم والتراث والابتكار: مجتمع حيوي واقتصاد مزدهر ووطن طموح. زر معرضنا في الرياض لترى التشطيبات على الطبيعة.", "sign": "— مشغل عقيق", "book": "احجز زيارة خاصة", "svc1t": "توصيل فاخر", "svc1p": "يُسلّم ويُوضع ويُنسّق في غرفتك بواسطة فريقنا — ونأخذ التغليف معنا، فلا يبقى إلا القطعة.", "svc2t": "ضمان حرفية لعشر سنوات", "svc2p": "الهياكل والوصلات والتشطيبات مضمونة لعقد كامل. وإن حدث أي خلل، نصلحه بهدوء ومجاناً.", "svc3t": "استشارة تصميم", "svc3p": "جلسة مجانية مع مصمم من عقيق لتكوين غرفتك — التوزيع والألوان واللمسات الأخيرة.", "newsEyebrow": "القائمة الخاصة", "newsTitle": "شاهد <em>القطع الجديدة</em> قبل الجميع.", "newsText": "رسالة واحدة شهرياً — تصاميم جديدة، وأمسيات في صالة العرض، وقطع تُصنع بأعداد صغيرة. لا أكثر.", "emailPh": "بريدك الإلكتروني", "join": "انضم إلى القائمة", "newsOk": "أهلاً بك في القائمة الخاصة — رسالتك الأولى قادمة قريباً. ✦", "footText": "داكن، ذهبي، وعلى مهل. أثاث مصمم للغرف التي تحدث فيها الحياة فعلاً.", "footCollection": "المجموعة", "footHouse": "الدار", "footConcierge": "خدمة العملاء", "privateList": "القائمة الخاصة", "showroomAppt": "صالة العرض — بموعد مسبق", "hours": "الاثنين – السبت · 10 صباحاً – 8 مساءً", "sarNote": "جميع الأسعار بالريال السعودي (SAR).", "rights": "© 2026 عقيق للأثاث والتصميم", "makeRoom": "اصنع مساحة للحياة. ✦", "yourBag": "حقيبتك", "subtotal": "المجموع الفرعي", "drawerNote": "التوصيل الفاخر والتركيب مشمولان. تُحسب الضريبة عند التأكيد.", "checkout": "اطلب هذه القطع", "piece": "قطعة", "pieces": "قطع", "bagEmptyTitle": "حقيبتك فارغة.", "bagEmptyText": "الغرف الجميلة تبدأ بقطعة واحدة.", "each": "للواحدة", "remove": "إزالة", "addedToast": "أُضيفت إلى حقيبتك", "conciergeToast": "جارٍ فتح بريدك لإرسال الطلب إلى <b>خدمة العملاء</b> ✦", "newsToast": "أهلاً بك في <b>القائمة الخاصة</b> ✦", "addBag": "أضف إلى الحقيبة", "modalNote": "توصيل فاخر · ضمان حرفية 10 سنوات", "emptyTitle": "لا شيء هنا — بعد.", "emptyText": "جرّب غرفة أخرى، أو كلمة مختلفة.", "preview": "معاينة", "marquee": ["اصنع مساحة للحياة", "تشطيب يدوي في المشغل", "توصيل فاخر", "ضمان حرفية لعشر سنوات", "داكن · ذهبي · على مهل"], "slideKicker1": "رقم ٠١ · المعيشة", "slideTitle1": "غرفة المعيشة المميزة", "slideText1": "ألوان عميقة وذهب مصقول، مصممة لأمسيات طويلة.", "slideKicker2": "رقم ٠٢ · النوم", "slideTitle2": "غرفة نوم الصباح الهادئ", "slideText2": "راحة تتشكل في ضوء ناعم — استيقظ على مهل أكثر.", "slideKicker3": "رقم ٠٣ · الطعام", "slideTitle3": "غرفة طعام للاجتماع", "slideText3": "خشب صادق ومنحنيات لطيفة. مكان لشخص آخر دائماً.", "slideKicker4": "رقم ٠٤ · صالة العرض", "slideTitle4": "داخل صالة عرض عقيق", "slideText4": "اجلس وتأمل وشاهد التشطيبات في ضوء حقيقي.", "slideAlt1": "غرفة معيشة فاخرة داكنة بلمسات ذهبية وأثاث أنيق", "slideAlt2": "غرفة نوم فاخرة هادئة بسرير مرتب", "slideAlt3": "غرفة طعام راقية مجهزة للاجتماع", "slideAlt4": "داخل صالة عرض عقيق — جدران داكنة وضوء دافئ وأثاث مختار بعناية", "slideshowLabel": "عرض غرف عقيق", "chooseRoom": "اختر غرفة", "showRoom": "عرض الغرفة", "prevRoom": "الغرفة السابقة", "nextRoom": "الغرفة التالية", "pauseShow": "إيقاف العرض مؤقتاً", "playShow": "تشغيل العرض", "createTitle": "أنشئ حساب الدخول", "createText": "زيارتك الأولى؟ اختر اسم مستخدم وكلمة مرور للوحة تحكم المعاينة هذه. تُحفظ في هذا المتصفح فقط.", "loginTitle": "أهلاً بعودتك", "loginText": "سجّل الدخول باسم المستخدم وكلمة المرور اللذين أنشأتهما لهذه المعاينة.", "username": "اسم المستخدم", "password": "كلمة المرور", "confirmPassword": "تأكيد كلمة المرور", "createBtn": "أنشئ الدخول وافتح لوحة التحكم", "loginBtn": "الدخول إلى لوحة التحكم", "resetLogin": "نسيتها؟ إعادة تعيين دخول المعاينة", "resetLoginConfirm": "اضغط مرة أخرى لإعادة التعيين", "previewNote": "<b>معاينة فقط:</b> هذا الدخول محفوظ في متصفحك (localStorage) وليس على خادم. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة.", "manageTitle": "إدارة موقعك", "welcome": "أهلاً", "manageText": "تظهر التغييرات في المتجر فوراً وتُحفظ في هذا المتصفح.", "viewShop": "عرض المتجر",
    "backShop": "العودة إلى المتجر →", "logout": "تسجيل الخروج", "addProduct": "إضافة منتج", "addProductText": "الاسم والغرفة والسعر بالريال السعودي ورابط صورة. سيظهر في المتجر فوراً.", "prodName": "اسم المنتج", "category": "الفئة", "priceSar": "السعر (SAR)", "photoUrl": "رابط الصورة (اختياري)", "photoUrlPh": "https://… (اتركه فارغاً لاستخدام صورة تجريبية)", "addBtn": "أضف إلى المتجر", "realSiteNote": "<b>لوحة تحكم المعاينة:</b> التصاميم والصور وتعديلات المنتجات هنا تُحفظ في هذا المتصفح فقط. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة.", "resetProducts": "استعادة المنتجات الأصلية", "resetProductsConfirm": "اضغط مرة أخرى للاستعادة", "statProducts": "المنتجات", "statPublished": "المنشورة", "statHidden": "المخفية", "published": "منشور", "hidden": "مخفي", "delete": "حذف", "customDetail": "قطعة جديدة من لوحة التحكم", "customDesc": "أُضيفت من معاينة لوحة تحكم عقيق.", "errFill": "يرجى تعبئة كل الحقول.", "errMatch": "كلمتا المرور غير متطابقتين.", "errShort": "يجب أن تكون كلمة المرور 4 أحرف على الأقل.", "errLogin": "اسم المستخدم أو كلمة المرور غير صحيحة. حاول مجدداً.", "errProduct": "يرجى إضافة اسم وسعر أكبر من 0.", "createdToast": "تم إنشاء الدخول — أهلاً بك في <b>لوحة التحكم</b> ✦", "loggedToast": "أهلاً بعودتك إلى <b>لوحة التحكم</b> ✦", "loggedOutToast": "تم تسجيل الخروج. إلى اللقاء قريباً ✦", "savedToast": "تم الحفظ — المتجر محدّث ✦", "addedProductToast": "أُضيف إلى المتجر ✦", "resetDoneToast": "تمت استعادة المنتجات الأصلية ✦", "loginResetToast": "أُعيد تعيين دخول المعاينة — أنشئ دخولاً جديداً ✦"}};

Object.assign(I18N.en,{"design":"design","designs":"designs","navDesigns":"Designs","viewDesigns":"View Room Designs","designsEyebrow":"Room Designs","designsTitle":"Designed <em>rooms</em>","designsText":"Whole-room compositions from the tour. Love one? Request it and our team will adapt it to your space and budget.","allDesigns":"All Designs","kitchen":"Kitchen","office":"Office","render":"render","renders":"renders","viewRenders":"View Renders","previewDesign":"Preview design","closePreview":"Close preview","prevRender":"Previous render","nextRender":"Next render","noDesignsTitle":"No designs here — yet.","noDesignsText":"Try another room, or upload a new design from the dashboard.","uploadDesign":"Upload a new design","uploadDesignText":"Add a title, room and summary, then upload your 3D render images. The design appears in the gallery on the website right away.","designTitle":"Design title","designTitlePh":"e.g. Marble & Gold Living Room","roomType":"Room type","summary":"Summary","summaryPh":"A few words about this design — materials, mood, finishes…","status":"Status","renderImages":"3D render images","chooseImages":"Tap to upload render images","renderImagesHint":"You can choose several images at once (JPG, PNG, WebP). They are resized for the website automatically.","renderUrls":"…or paste image URLs (optional)","renderUrlsPh":"One image link per line — https://…","publishDesign":"Publish design","saveDesign":"Save design","editDesign":"Edit design","edit":"Edit","cancelEdit":"Cancel editing","designsManage":"Your designs","designsManageText":"Preview, edit, publish, hide or delete designs. Published designs show in the gallery.","manageProducts":"Products","statDesigns":"Designs","errDesign":"Please add a design title.","errDesignImages":"Please upload at least one render image, or paste an image URL.","errImageType":"Only image files can be uploaded.","errImageSize":"That image is too large — please choose one under 15 MB.","errTooMany":"A design can have up to 12 render images.","errStorage":"This browser's storage is full. Delete an older design or use smaller images, then try again.","processingImages":"Preparing images…","addedDesignToast":"published in the designs gallery ✦","savedHiddenToast":"saved — hidden from the gallery for now ✦","updatedDesignToast":"Design updated — the gallery is refreshed ✦","deletedDesignToast":"Design deleted ✦","resetDesigns":"Restore sample designs","resetDesignsConfirm":"Tap again to restore samples","resetDesignsDoneToast":"Sample designs restored ✦","removeImage":"Remove image","viewGallery":"View gallery"});
Object.assign(I18N.ar,{"design":"تصميم","designs":"تصاميم","navDesigns":"التصاميم والعروض","viewDesigns":"شاهد التصاميم والعروض ثلاثية الأبعاد","designsEyebrow":"التصاميم والعروض ثلاثية الأبعاد","designsTitle":"تصاميم جديدة،<br><em>بعرضٍ يليق بها.</em>","designsText":"تصفح تصاميم داخلية وعروضاً ثلاثية الأبعاد من مشغل عقيق — غرف معيشة ونوم ومطابخ ومكاتب. اضغط أي تصميم لمعاينة كل صورة عن قرب.","allDesigns":"كل التصاميم","kitchen":"المطبخ","office":"المكتب","render":"صورة","renders":"صور","viewRenders":"شاهد الصور","previewDesign":"معاينة التصميم","closePreview":"إغلاق المعاينة","prevRender":"الصورة السابقة","nextRender":"الصورة التالية","noDesignsTitle":"لا توجد تصاميم هنا — بعد.","noDesignsText":"جرّب غرفة أخرى، أو ارفع تصميماً جديداً من لوحة التحكم.","uploadDesign":"رفع تصميم جديد","uploadDesignText":"أضف العنوان والغرفة والملخص، ثم ارفع صور العرض ثلاثي الأبعاد. سيظهر التصميم في معرض الموقع فوراً.","designTitle":"عنوان التصميم","designTitlePh":"مثال: غرفة معيشة بالرخام والذهب","roomType":"نوع الغرفة","summary":"الملخص","summaryPh":"كلمات قليلة عن هذا التصميم — الخامات والأجواء والتشطيبات…","status":"الحالة","renderImages":"صور العرض ثلاثي الأبعاد","chooseImages":"اضغط لرفع صور العرض","renderImagesHint":"يمكنك اختيار عدة صور دفعة واحدة (JPG أو PNG أو WebP). تُصغّر تلقائياً لتناسب الموقع.","renderUrls":"…أو الصق روابط الصور (اختياري)","renderUrlsPh":"رابط صورة واحد في كل سطر — https://…","publishDesign":"نشر التصميم","saveDesign":"حفظ التصميم","editDesign":"تعديل التصميم","edit":"تعديل","cancelEdit":"إلغاء التعديل","designsManage":"تصاميمك","designsManageText":"عاين التصاميم أو عدّلها أو انشرها أو أخفها أو احذفها. التصاميم المنشورة تظهر في المعرض.","manageProducts":"المنتجات","statDesigns":"التصاميم","errDesign":"يرجى إضافة عنوان للتصميم.","errDesignImages":"يرجى رفع صورة عرض واحدة على الأقل، أو لصق رابط صورة.","errImageType":"يمكن رفع ملفات الصور فقط.","errImageSize":"هذه الصورة كبيرة جداً — اختر صورة أقل من 15 ميغابايت.","errTooMany":"يمكن أن يحتوي التصميم على 12 صورة كحد أقصى.","errStorage":"مساحة تخزين هذا المتصفح ممتلئة. احذف تصميماً قديماً أو استخدم صوراً أصغر ثم حاول مجدداً.","processingImages":"جارٍ تجهيز الصور…","addedDesignToast":"نُشر في معرض التصاميم ✦","savedHiddenToast":"حُفظ — مخفي عن المعرض حالياً ✦","updatedDesignToast":"تم تحديث التصميم — المعرض محدّث ✦","deletedDesignToast":"تم حذف التصميم ✦","resetDesigns":"استعادة التصاميم التجريبية","resetDesignsConfirm":"اضغط مرة أخرى لاستعادة التجريبية","resetDesignsDoneToast":"تمت استعادة التصاميم التجريبية ✦","removeImage":"إزالة الصورة","viewGallery":"عرض المعرض"});

Object.assign(I18N.en,{"navServices":"Services","svcEyebrow":"Services","svcTitle":"We design, <em>you live</em>","svcText":"From a single corner to the full home — measured, designed, delivered and installed by one team.","requestService":"Request this service","svcLivingT":"Living Room Design","svcLivingP":"Layout, sofa, lighting and storage composed around how you actually live.","svcBedroomT":"Bedroom Design","svcBedroomP":"Beds, wardrobes and calm palettes for deeper sleep.","svcKitchenT":"Kitchen Design","svcKitchenP":"Islands, cabinetry and stone — measured and installed by our team.","svcOfficeT":"Office Design","svcOfficeP":"Home offices and workspaces with presence and focus.","svcFullT":"Full Home Design","svcFullP":"Every room, one language — from first sketch to final cushion.","svcCustomT":"Custom Furniture","svcCustomP":"A piece made only for you — sketched, rendered in 3D, then hand-finished in our atelier.","inqEyebrow":"Start a project","inqTitle":"Tell us about <em>your room.</em>","inqText":"Send a design inquiry and our team will reply with next steps, ideas and a quotation in SAR.","inqStep1":"Share your room, budget and what you dream of.","inqStep2":"We reply on your preferred channel to discuss details.","inqStep3":"You preview the design and 3D renders before we build.","inqName":"Your name *","inqPhone":"Phone / WhatsApp *","inqEmail":"Email (optional)","inqCity":"City","inqService":"Service needed *","inqChoose":"Choose a service…","roomFullHome":"Full home","roomOther":"Other","inqBudget":"Budget (SAR)","budget1":"Under SAR 10,000","budget2":"SAR 10,000 – 25,000","budget3":"SAR 25,000 – 50,000","budget4":"SAR 50,000 – 100,000","budget5":"Over SAR 100,000","budget6":"Not sure yet","inqSize":"Room size","inqSizePh":"e.g. 5 × 4 m","inqContact":"Preferred contact method","contactWhats":"WhatsApp","contactPhone":"Phone call","contactEmail":"Email","inqMessage":"Message / details","inqMessagePh":"Tell us about the space, the style you love, colours, timing…","inqSend":"Send design inquiry","inqOkTitle":"Thank you — inquiry received ✦","inqOkText":"Our design team will contact you soon on your preferred channel.","inqAgain":"Send another inquiry","inqErrRequired":"Please add your name, phone / WhatsApp and the service you need.","inqErrPhone":"Please enter a valid phone / WhatsApp number.","inqErrEmail":"That email address does not look right.","inqToast":"Inquiry sent — <b>thank you</b> ✦","tabMain":"Designs & Products","tabInquiries":"Inquiries","inqManage":"Client inquiries","inqManageText":"Design inquiries sent from the website. Update the status as you work with each client.","inqEmptyTitle":"No inquiries yet.","inqEmptyText":"When a client sends a design inquiry from the website, it will appear here.","statInquiries":"Inquiries","statNewInquiries":"New inquiries","statusNew":"New","statusContacted":"Contacted","statusQuoted":"Quoted","statusDone":"Done","inqClient":"Client","inqPrefers":"Prefers","inqStatusSaved":"Inquiry status saved ✦","inqDeleted":"Inquiry deleted ✦"});
Object.assign(I18N.ar,{"navServices":"الخدمات","svcEyebrow":"خدمات التصميم الداخلي","svcTitle":"نصمم الغرفة،<br><em>وأنت تعيش فيها.</em>","svcText":"من ركن واحد إلى منزل كامل — يصمم فريق عقيق التوزيع والألوان والأثاث واللمسات الأخيرة، ثم يعرض عليك الصور ثلاثية الأبعاد قبل صناعة أي شيء.","requestService":"اطلب هذه الخدمة","svcLivingT":"تصميم غرفة المعيشة","svcLivingP":"غرفة معيشة مصممة لأمسيات طويلة — الجلوس والإضاءة والألوان والقطع التي تجعلها غرفتك.","svcBedroomT":"تصميم غرفة النوم","svcBedroomP":"راحة تتشكل في ضوء ناعم — السرير والتخزين وألوان هادئة لصباحات أبطأ.","svcKitchenT":"تصميم المطبخ","svcKitchenP":"مطبخ دافئ للاجتماع — التوزيع والخزائن والحجر وتفاصيل ذهبية تعمل بجمال.","svcOfficeT":"تصميم المكتب","svcOfficeP":"مكتب هادئ بمساحة للتركيز — مكتب وتخزين وضوء يُبقي الأفكار متدفقة.","svcFullT":"تصميم منزل كامل","svcFullP":"كل الغرف، وفخامة هادئة واحدة — منزل كامل يصممه عقيق ويعرضه ويفرشه.","svcCustomT":"أثاث حسب الطلب","svcCustomP":"قطعة تُصنع لك وحدك — تُرسم وتُعرض ثلاثية الأبعاد ثم تُشطّب يدوياً في مشغلنا.","inqEyebrow":"ابدأ مشروعاً","inqTitle":"أخبرنا عن <em>غرفتك.</em>","inqText":"أرسل طلب تصميم وسيرد فريقنا بالخطوات التالية والأفكار وعرض سعر بالريال السعودي.","inqStep1":"شاركنا غرفتك وميزانيتك وما تحلم به.","inqStep2":"نرد عليك عبر قناتك المفضلة لمناقشة التفاصيل.","inqStep3":"تعاين التصميم والصور ثلاثية الأبعاد قبل أن نصنع.","inqName":"اسمك *","inqPhone":"الهاتف / واتساب *","inqEmail":"البريد الإلكتروني (اختياري)","inqCity":"المدينة","inqService":"الخدمة المطلوبة *","inqChoose":"اختر خدمة…","roomFullHome":"منزل كامل","roomOther":"أخرى","inqBudget":"الميزانية (SAR)","budget1":"أقل من SAR 10,000","budget2":"SAR 10,000 – 25,000","budget3":"SAR 25,000 – 50,000","budget4":"SAR 50,000 – 100,000","budget5":"أكثر من SAR 100,000","budget6":"لست متأكداً بعد","inqSize":"حجم الغرفة","inqSizePh":"مثال: 5 × 4 م","inqContact":"طريقة التواصل المفضلة","contactWhats":"واتساب","contactPhone":"مكالمة هاتفية","contactEmail":"البريد الإلكتروني","inqMessage":"الرسالة / التفاصيل","inqMessagePh":"أخبرنا عن المساحة والطراز الذي تحبه والألوان والتوقيت…","inqSend":"أرسل طلب التصميم","inqOkTitle":"شكراً — تم استلام طلبك ✦","inqOkText":"سيتواصل معك فريق التصميم قريباً عبر قناتك المفضلة.","inqAgain":"أرسل طلباً آخر","inqErrRequired":"يرجى إضافة اسمك ورقم الهاتف / واتساب والخدمة التي تحتاجها.","inqErrPhone":"يرجى إدخال رقم هاتف / واتساب صحيح.","inqErrEmail":"يبدو أن البريد الإلكتروني غير صحيح.","inqToast":"تم إرسال الطلب — <b>شكراً لك</b> ✦","tabMain":"التصاميم والمنتجات","tabInquiries":"الطلبات","inqManage":"طلبات العملاء","inqManageText":"طلبات التصميم المرسلة من الموقع. حدّث الحالة أثناء عملك مع كل عميل.","inqEmptyTitle":"لا توجد طلبات بعد.","inqEmptyText":"عندما يرسل عميل طلب تصميم من الموقع، سيظهر هنا.","statInquiries":"الطلبات","statNewInquiries":"طلبات جديدة","statusNew":"جديد","statusContacted":"تم التواصل","statusQuoted":"تم التسعير","statusDone":"منجز","inqClient":"العميل","inqPrefers":"يفضل","inqStatusSaved":"تم حفظ حالة الطلب ✦","inqDeleted":"تم حذف الطلب ✦"});

Object.assign(I18N.en,{"navContact":"Contact","contactEyebrow":"Contact","contactTitle":"Talk to <em>A.QIQ</em>","contactText":"Fastest on WhatsApp. Call us, or come see the pieces in person.","contactSideText":"Private showroom appointments, design consultations and white-glove delivery across the city. Get directions, call, or start a WhatsApp chat with the AQIQ team.","getDirections":"Get Directions","callUs":"Call Us","whatsUs":"WhatsApp Us","cBusiness":"Business","cAddressLbl":"Address","cHoursLbl":"Working hours","tabContent":"Website Text & Contact","editTextTitle":"Edit website text","editTextText":"Change the words on the website in English and Arabic. Saving updates the website immediately in both languages. Tip: wrap words in <em>…</em> for gold italic.","saveText":"Save website text","resetText":"Reset text to default","resetTextConfirm":"Tap again to reset all text","textSavedToast":"Website text saved — the site is updated ✦","textResetToast":"Website text restored to default ✦","contactSettingsTitle":"Contact & location settings","contactSettingsText":"Your business details for the Contact section and footer. The Get Directions button uses your Google Maps link, or builds one from your address.","bizName":"Business name","cPhone":"Phone","cWhats":"WhatsApp number","cEmail":"Email","cAddress":"Address","cAddressPh":"Street, district","cHours":"Working hours","cHoursPh":"Mon – Sat · 10am – 8pm","cMaps":"Google Maps link / directions URL","saveContact":"Save contact settings","cLogo":"Website logo","cLogoRemove":"Use default AQIQ logo","cLogoHint":"Shown in the website header, footer and invoices. Transparent PNG works best. Leave empty to use the AQIQ logo.","cLogoReady":"Logo ready — press Save contact settings to apply it.","contactSavedToast":"Contact settings saved — the site is updated ✦","tfTopbar":"Announcement bar","tfHeroEyebrow":"Hero — small line","tfHeroLine1":"Hero — headline line 1","tfHeroLine2":"Hero — headline line 2","tfHeroLede":"Hero — description","tfExplore":"Hero — first button","tfViewDesigns":"Hero — second button","tfCatTitle":"Rooms heading","tfColEyebrow":"Collection — small line","tfColTitle":"Pieces heading","tfColText":"Collection — description","tfDesignsEyebrow":"Designs — small line","tfDesignsTitle":"Designs & renders heading","tfDesignsText":"Designs — description","tfSvcEyebrow":"Services — small line","tfSvcTitle":"Services heading","tfSvcText":"Services — description","tfStoryEyebrow":"Story / showroom — small line","tfStoryTitle":"Story heading","tfStoryP1":"Story — paragraph 1","tfStoryP2":"Showroom — paragraph 2","tfNewsEyebrow":"Newsletter — small line","tfNewsTitle":"Newsletter heading","tfNewsText":"Newsletter — description","tfFootText":"Footer text"});
Object.assign(I18N.ar,{"navContact":"تواصل معنا","contactEyebrow":"زورونا","contactTitle":"تفضلوا <em>واجلسوا قليلاً.</em>","contactText":"زوروا صالة العرض، أو اتصلوا بنا، أو راسلونا على واتساب — يسعدنا مساعدتكم في تكوين غرفتكم.","contactSideText":"مواعيد خاصة في صالة العرض، واستشارات تصميم، وتوصيل فاخر في أنحاء المدينة. احصلوا على الاتجاهات، أو اتصلوا، أو ابدأوا محادثة واتساب مع فريق عقيق.","getDirections":"احصل على الاتجاهات","callUs":"اتصل بنا","whatsUs":"واتساب","cBusiness":"النشاط","cAddressLbl":"العنوان","cHoursLbl":"ساعات العمل","tabContent":"نصوص الموقع والتواصل","editTextTitle":"تعديل نصوص الموقع","editTextText":"غيّر كلمات الموقع بالإنجليزية والعربية. الحفظ يحدّث الموقع فوراً باللغتين. تلميح: ضع الكلمات بين <em>…</em> لتظهر بذهبي مائل.","saveText":"حفظ نصوص الموقع","resetText":"استعادة النصوص الافتراضية","resetTextConfirm":"اضغط مرة أخرى لاستعادة كل النصوص","textSavedToast":"تم حفظ نصوص الموقع — الموقع محدّث ✦","textResetToast":"تمت استعادة نصوص الموقع الافتراضية ✦","contactSettingsTitle":"إعدادات التواصل والموقع","contactSettingsText":"بيانات نشاطك لقسم التواصل وتذييل الموقع. زر الاتجاهات يستخدم رابط خرائط Google الخاص بك، أو يبنيه من عنوانك.","bizName":"اسم النشاط","cPhone":"الهاتف","cWhats":"رقم واتساب","cEmail":"البريد الإلكتروني","cAddress":"العنوان","cAddressPh":"الشارع، الحي","cHours":"ساعات العمل","cHoursPh":"الاثنين – السبت · 10 صباحاً – 8 مساءً","cMaps":"رابط خرائط Google / الاتجاهات","saveContact":"حفظ إعدادات التواصل","cLogo":"شعار الموقع","cLogoRemove":"استخدام شعار عقيق الافتراضي","cLogoHint":"يظهر في ترويسة الموقع وتذييله والفواتير. يُفضّل PNG بخلفية شفافة. اتركه فارغاً لاستخدام شعار عقيق.","cLogoReady":"الشعار جاهز — اضغط حفظ إعدادات التواصل لتطبيقه.","contactSavedToast":"تم حفظ إعدادات التواصل — الموقع محدّث ✦","tfTopbar":"شريط الإعلان","tfHeroEyebrow":"الرئيسية — السطر الصغير","tfHeroLine1":"الرئيسية — العنوان سطر 1","tfHeroLine2":"الرئيسية — العنوان سطر 2","tfHeroLede":"الرئيسية — الوصف","tfExplore":"الرئيسية — الزر الأول","tfViewDesigns":"الرئيسية — الزر الثاني","tfCatTitle":"عنوان الغرف","tfColEyebrow":"المجموعة — السطر الصغير","tfColTitle":"عنوان القطع","tfColText":"المجموعة — الوصف","tfDesignsEyebrow":"التصاميم — السطر الصغير","tfDesignsTitle":"عنوان التصاميم والعروض","tfDesignsText":"التصاميم — الوصف","tfSvcEyebrow":"الخدمات — السطر الصغير","tfSvcTitle":"عنوان الخدمات","tfSvcText":"الخدمات — الوصف","tfStoryEyebrow":"قصتنا / صالة العرض — السطر الصغير","tfStoryTitle":"عنوان القصة","tfStoryP1":"قصتنا — فقرة 1","tfStoryP2":"صالة العرض — فقرة 2","tfNewsEyebrow":"النشرة — السطر الصغير","tfNewsTitle":"عنوان النشرة","tfNewsText":"النشرة — الوصف","tfFootText":"نص التذييل"});
Object.assign(I18N.en,{"view3d": "View in 3D", "upload3d": "Upload 3D file (optional)", "choose3d": "Tap to upload a 3D file — or drop it here", "modelHelp": "Supported: GLB, glTF, OBJ, STL, PLY, FBX, DAE (Collada), 3DS and USDZ. STEP, IGES, SKP, MAX and BLEND files need conversion to GLB, FBX or OBJ first. For glTF with separate texture files, upload a single GLB instead. The model previews here immediately, before you save.", "modelHelpShort": "Designs and furniture with a 3D file show a “View in 3D” button — drag to rotate the piece, pinch or scroll to zoom, and preview it against a living room, bedroom, kitchen or office backdrop.", "modelStorageNote": "In this preview, 3D files are saved in this browser (IndexedDB) — best under 50 MB. Larger files preview and stay for this session only.", "remove3d": "Remove 3D file", "add3d": "Add 3D file", "preview3d": "Preview 3D", "viewerEyebrow": "3D Preview", "viewerHint": "Drag to rotate · Scroll or pinch to zoom · Right-drag to pan", "autoRotate": "Auto-rotate", "resetView": "Reset view", "fullscreen": "Fullscreen", "backdrop": "Room backdrop", "loading3d": "Loading 3D model…", "err3dTitle": "This 3D file could not be opened", "err3dFormat": "Unsupported file type. Please upload GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS or USDZ.", "err3dTooLarge": "That 3D file is too large for the preview (max 120 MB). Please export a smaller, optimised version — ideally GLB.", "err3dMissing": "The 3D file is no longer saved in this browser. Please upload it again from the dashboard.", "err3dGeneric": "The file may be damaged, or it may need separate texture files. A single GLB file works best.", "err3dGltfExternal": "This glTF file needs separate .bin / texture files, which a single upload cannot include. Please export it as one GLB file and upload that instead.", "errFullscreen": "Fullscreen is not available in this browser.", "closeViewer": "Close 3D viewer", "modelSavedSession": "this session only", "modelAttached": "3D file attached", "modelRemoved": "3D file removed"});
Object.assign(I18N.ar,{"view3d": "عرض ثلاثي الأبعاد", "upload3d": "رفع ملف ثلاثي الأبعاد (اختياري)", "choose3d": "اضغط لرفع ملف ثلاثي الأبعاد — أو اسحبه إلى هنا", "modelHelp": "الصيغ المدعومة: GLB وglTF وOBJ وSTL وPLY وFBX وDAE (Collada) و3DS وUSDZ. ملفات STEP وIGES وSKP وMAX وBLEND تحتاج أولاً إلى التحويل إلى GLB أو FBX أو OBJ. وإذا كان ملف glTF يعتمد على ملفات خامات منفصلة، فارفع ملف GLB واحداً بدلاً منه. تظهر معاينة النموذج هنا فوراً قبل الحفظ.", "modelHelpShort": "التصاميم وقطع الأثاث التي لها ملف ثلاثي الأبعاد يظهر عليها زر «عرض ثلاثي الأبعاد» — اسحب لتدوير القطعة، وقرّب بإصبعين أو بعجلة الفأرة، وعاينها على خلفية غرفة معيشة أو نوم أو مطبخ أو مكتب.", "modelStorageNote": "في هذه المعاينة، تُحفظ الملفات ثلاثية الأبعاد في هذا المتصفح (IndexedDB) — والأفضل أن تكون أقل من 50 ميغابايت. الملفات الأكبر تُعاين وتبقى لهذه الجلسة فقط.", "remove3d": "إزالة الملف ثلاثي الأبعاد", "add3d": "إضافة ملف ثلاثي الأبعاد", "preview3d": "معاينة ثلاثية الأبعاد", "viewerEyebrow": "معاينة ثلاثية الأبعاد", "viewerHint": "اسحب للتدوير · قرّب بعجلة الفأرة أو بإصبعين · اسحب بالزر الأيمن للتحريك", "autoRotate": "تدوير تلقائي", "resetView": "إعادة العرض", "fullscreen": "ملء الشاشة", "backdrop": "خلفية الغرفة", "loading3d": "جارٍ تحميل النموذج ثلاثي الأبعاد…", "err3dTitle": "تعذّر فتح هذا الملف ثلاثي الأبعاد", "err3dFormat": "نوع ملف غير مدعوم. يرجى رفع GLB أو glTF أو OBJ أو STL أو PLY أو FBX أو DAE أو 3DS أو USDZ.", "err3dTooLarge": "هذا الملف ثلاثي الأبعاد كبير جداً للمعاينة (الحد الأقصى 120 ميغابايت). يرجى تصدير نسخة أصغر ومحسّنة — ويفضل GLB.", "err3dMissing": "لم يعد الملف ثلاثي الأبعاد محفوظاً في هذا المتصفح. يرجى رفعه مجدداً من لوحة التحكم.", "err3dGeneric": "قد يكون الملف تالفاً، أو قد يحتاج إلى ملفات خامات منفصلة. ملف GLB واحد يعمل بشكل أفضل.", "err3dGltfExternal": "يحتاج ملف glTF هذا إلى ملفات .bin / خامات منفصلة لا يمكن أن يشملها رفع واحد. يرجى تصديره كملف GLB واحد ورفعه بدلاً منه.", "errFullscreen": "وضع ملء الشاشة غير متاح في هذا المتصفح.", "closeViewer": "إغلاق العارض ثلاثي الأبعاد", "modelSavedSession": "لهذه الجلسة فقط", "modelAttached": "تم إرفاق الملف ثلاثي الأبعاد", "modelRemoved": "تمت إزالة الملف ثلاثي الأبعاد"});
Object.assign(I18N.en,{"skipContent": "Skip to collection", "trustLabel": "Why Choose AQIQ Furniture?", "trustDeliveryT": "Premium Quality", "trustDeliveryP": "We use only the finest materials sourced locally and internationally, ensuring durability and timeless beauty.", "trustInstallT": "Custom Designs", "trustInstallP": "Tailor every detail to match your unique style and needs with our bespoke design service.", "trustWarrantyT": "Fast Delivery", "trustWarrantyP": "Quick and reliable delivery across Saudi Arabia with professional installation services.", "trustConsultT": "Expert Team", "trustConsultP": "Professional designers and craftsmen with years of experience dedicated to excellence.", "footLabel": "Footer", "footQuick": "Quick Links", "footLegal": "Legal", "privacy": "Privacy Policy", "terms": "Terms & Conditions", "close": "Close", "legalReview": "Draft for review — please review and replace this text with your final policy before launch.", "backTop": "Back to top", "loadingCollection": "Loading the collection…", "loadingDesigns": "Loading designs…", "clearSearch": "Clear search", "clearFilters": "Clear search & filters", "viewAllDesigns": "View all designs", "browseCollection": "Browse the collection", "quickTitle": "Quick actions", "quickUploadT": "Upload a new design", "quickUploadP": "Add render images and a 3D file", "quickInquiriesT": "Review inquiries", "quickInquiriesP": "Client requests and their status", "quickTextT": "Edit website text", "quickTextP": "English and Arabic wording", "quickContactT": "Contact & location", "quickContactP": "Phone, WhatsApp and directions", "overviewSummary": "Published designs: {designs} · Products: {products} · New inquiries: {inquiries}", "statModels": "3D Models", "inqSending": "Sending…", "saving": "Saving…", "newsInvalid": "Please enter a valid email address.", "contactSideTitle": "Showroom & concierge", "rightsReserved": "All rights reserved.", "logoHome": "AQIQ Furniture and Designs — home"});
Object.assign(I18N.ar,{"skipContent": "تخطَّ إلى المحتوى", "trustLabel": "لماذا تختار عقيق للأثاث؟", "trustDeliveryT": "جودة عالية", "trustDeliveryP": "نستخدم أجود المواد المحلية والعالمية لضمان المتانة والجمال الدائم.", "trustInstallT": "تصاميم مخصصة", "trustInstallP": "صمّم كل التفاصيل بما يناسب أسلوبك واحتياجاتك مع خدمة التصميم الخاصة بنا.", "trustWarrantyT": "توصيل سريع", "trustWarrantyP": "توصيل سريع وموثوق في أنحاء السعودية مع خدمات تركيب احترافية.", "trustConsultT": "فريق خبير", "trustConsultP": "مصممون وحرفيون محترفون بخبرة سنوات ملتزمون بالتميز.", "footLabel": "تذييل الصفحة", "footQuick": "روابط سريعة", "footLegal": "قانوني", "privacy": "سياسة الخصوصية", "terms": "الشروط والأحكام", "close": "إغلاق", "legalReview": "مسودة للمراجعة — يرجى مراجعة هذا النص واستبداله بسياستك النهائية قبل الإطلاق.", "backTop": "العودة إلى الأعلى", "loadingCollection": "جارٍ تحميل المجموعة…", "loadingDesigns": "جارٍ تحميل التصاميم…", "clearSearch": "مسح البحث", "clearFilters": "مسح البحث والفلاتر", "viewAllDesigns": "عرض كل التصاميم", "browseCollection": "تصفح المجموعة", "quickTitle": "إجراءات سريعة", "quickUploadT": "رفع تصميم جديد", "quickUploadP": "أضف صور العرض وملفاً ثلاثي الأبعاد", "quickInquiriesT": "مراجعة الاستفسارات", "quickInquiriesP": "طلبات العملاء وحالاتها", "quickTextT": "تحرير نص الموقع", "quickTextP": "الصياغة بالإنجليزية والعربية", "quickContactT": "التواصل والموقع", "quickContactP": "الهاتف وواتساب والاتجاهات", "overviewSummary": "التصاميم المنشورة: {designs} · المنتجات: {products} · الاستفسارات الجديدة: {inquiries}", "statModels": "نماذج ثلاثية الأبعاد", "inqSending": "جارٍ الإرسال…", "saving": "جارٍ الحفظ…", "newsInvalid": "يرجى إدخال بريد إلكتروني صحيح.", "contactSideTitle": "صالة العرض وخدمة العملاء", "rightsReserved": "جميع الحقوق محفوظة.", "logoHome": "عقيق للأثاث والتصميم — الرئيسية"});
Object.assign(I18N.en,{"dashNavHome":"Overview","dashBack":"← Back","dashSectionsTitle":"Dashboard sections","secDescMain":"Upload designs, renders, 3D files and products","secDescCategories":"Create filter tabs and subcategories","secDescOffers":"Discounts, sale prices and offer dates","secDescReviews":"Approve and manage customer reviews","secDescFaq":"Questions and answers on the website","secDescDocs":"Create, download and send documents","secDescInquiries":"Client requests and their status","secDescMail":"Inbox, sent and new messages","secDescEmployees":"Staff logins, roles and access","secDescContent":"Wording, phone, WhatsApp and directions"});
Object.assign(I18N.ar,{"dashNavHome":"نظرة عامة","dashBack":"العودة →","dashSectionsTitle":"أقسام لوحة التحكم","secDescMain":"رفع التصاميم والصور والملفات ثلاثية الأبعاد والمنتجات","secDescCategories":"إنشاء تبويبات التصفية والفئات الفرعية","secDescOffers":"الخصومات وأسعار البيع وتواريخ العروض","secDescReviews":"اعتماد وإدارة تقييمات العملاء","secDescFaq":"الأسئلة والأجوبة على الموقع","secDescDocs":"إنشاء المستندات وتنزيلها وإرسالها","secDescInquiries":"طلبات العملاء وحالاتها","secDescMail":"الوارد والمرسل والرسائل الجديدة","secDescEmployees":"دخول الموظفين والأدوار والصلاحيات","secDescContent":"النصوص والهاتف وواتساب والاتجاهات"});
var AR_PRODUCTS={"sunday-sofa": {"detail": "مكانك المفضل للاسترخاء", "desc": "وسائد عميقة وسخية بشكل ناعم يسهل حبه. صُنعت لأمسيات طويلة وصحبة طيبة وقيلولة أحياناً."}, "stillwater-chair": {"detail": "مساحة صغيرة خاصة بك", "desc": "مكان منحوت للوقوف والتأمل، بمنحنيات مرحبة وراحة تجعل فصلاً آخر من الكتاب لا مفر منه."}, "slow-morning-bed": {"detail": "استيقظ على مهل أكثر", "desc": "هيكل دافئ وثابت بحضور مدروس. صُنع ليجعل غرفة نومك سببك المفضل للبقاء."}, "gather-table": {"detail": "مكان لشخص آخر", "desc": "خشب صادق ومنحنيات لطيفة ومساحة لمن تنوي دعوتهم منذ زمن. دائماً هناك مكان على الطاولة."}, "by-the-window": {"detail": "لأمسيات مشمسة", "desc": "استقر في شكل مدروس صُنع لطقوس يومية صغيرة: قهوة قبل استيقاظ الجميع وآخر ضوء العصر."}, "rest-easy-nightstand": {"detail": "مكان لأشيائك الصغيرة", "desc": "رفيق بسيط بجانب السرير فيه مكان للكتاب الذي تقرأه وكوب ماء وكل ما تحب أن يكون في متناولك."}, "long-lunch-chair": {"detail": "ابقَ لقصة أخرى", "desc": "مريحة بما يكفي للبقاء، ومدروسة بما يكفي لحبها لسنوات. هذه هي الكراسي التي تُبقي الأحاديث الجميلة مستمرة."}, "quiet-moments-dresser": {"detail": "اجعل الصباح لك", "desc": "بيت مدروس للأشياء الصغيرة التي تبدأ يومك وتنهيه، بشكل يليق بأي مكان."}};
var BADGE_AR={"Made in Saudi Arabia":"صُنع في السعودية","A new favorite": "المفضل الجديد", "Made for rest": "صُنع للراحة", "A slow-living pick": "اختيار للحياة الهادئة"};
Object.assign(I18N.en,{"tabMail": "Mail", "tabEmployees": "Employees", "quickMailT": "Company mail", "quickMailP": "Inbox, sent and new messages", "quickEmployeesT": "Employees", "quickEmployeesP": "Add staff logins and roles", "roleAdmin": "Admin", "roleEmployee": "Employee", "loginText": "Log in with your username and password. Employees: use the login your admin created for you.", "createText": "First visit? Create the admin login for this preview dashboard. Then add employee logins in Dashboard → Employees. Everything is saved only in this browser.", "previewNote": "<b>Preview only:</b> logins, employees and mail live in your browser (localStorage), not on a server. Your downloadable real website has the full secure dashboard.", "realSiteNote": "<b>Preview dashboard:</b> designs, products, employees and mail here are saved only in this browser. Your downloadable real website has the full secure dashboard — and it can run free (see the free launch + email guide in the download).", "freeLoginNote": "<span class=\"free-badge\">Free</span><b>Free company mail is built in.</b> The admin creates employee logins in Dashboard → Employees; each employee then signs in here with their own username and password to use Mail and Inquiries.", "mailTitle": "Company mail", "mailText": "Free built-in mail for your team — send to one employee, several, or everyone at once. New client inquiries also arrive here for the admin.", "freeMailNote": "<span class=\"free-badge\">Free</span><b>Free built-in company mail (preview).</b> Messages are saved in this browser, so try the full flow here: compose, send to all, sign out, and sign in as an employee to see it in their inbox. Sending/receiving external email (like Gmail addresses) needs the free SMTP / Zoho Mail setup in your real hosted website — the step-by-step guide is included in the download.", "mailCompose": "Compose", "mailSearchPh": "Search mail…", "mailTo": "To", "mailSubject": "Subject", "mailBody": "Message", "mailAttach": "Attachments (optional)", "mailAttachHint": "Small files (up to 1 MB each) are attached in this preview; larger files are listed by name and size only.", "mailSend": "Send", "mailCancel": "Cancel", "mailInbox": "Inbox", "mailSent": "Sent", "mailArchived": "Archived", "mailAll": "All employees / whole team", "mailYou": "you", "mailFrom": "From", "mailToLbl": "To", "mailDate": "Date", "mailReply": "Reply", "mailArchive": "Archive", "mailUnarchive": "Move to inbox", "mailMarkRead": "Mark as read", "mailMarkUnread": "Mark as unread", "mailBack": "← Back to list", "mailNoSubject": "(no subject)", "mailEmptyInboxTitle": "Your inbox is clear.", "mailEmptyInboxText": "New messages from your team will appear here.", "mailEmptySentTitle": "Nothing sent yet.", "mailEmptySentText": "Tap Compose to write to your team.", "mailEmptyArchivedTitle": "Nothing archived.", "mailEmptyArchivedText": "Archived messages will wait for you here.", "mailNoResultsTitle": "No messages match.", "mailNoResultsText": "Try a different search word.", "mailErrRecipients": "Please choose at least one recipient.", "mailErrBody": "Please write a subject or a message.", "mailSentToast": "Message sent ✦", "mailDeletedToast": "Message deleted ✦", "mailArchivedToast": "Message archived ✦", "mailUnarchivedToast": "Moved back to inbox ✦", "mailAttachNameOnly": "name & size only in preview", "mailDownload": "Download", "mailInquiryKind": "Client inquiry", "mailRe": "Re: ", "mailWrote": "wrote", "statUnreadMail": "Unread mail", "statEmployees": "Employees", "overviewEmployee": "Unread mail: {unread} · New client inquiries: {inquiries}", "empTitle": "Employees", "empText": "Create a login for each employee. Employees sign in with their own username and password and see Mail and Inquiries; admins see everything.", "freeEmpNote": "<span class=\"free-badge\">Free</span><b>Free employee accounts (preview).</b> Accounts and mail are saved in this browser for trying the system. In your real hosted website they live on your free hosting, and external email uses the free SMTP / Zoho Mail guide included in the download.", "empName": "Employee name", "empRole": "Role", "empAdd": "Add employee", "empListTitle": "Your team", "empActive": "Active", "empInactive": "Deactivated", "empMainAdmin": "Main admin", "empDeactivate": "Deactivate", "empActivate": "Activate", "empDeleteConfirm": "Tap again to delete", "empErrFill": "Please add a name, username and password.", "empErrUsername": "Username: 2–32 letters, numbers, dots, dashes or underscores — no spaces.", "empErrTaken": "That username is already taken. Choose another.", "empAddedToast": "employee login created ✦", "empDeletedToast": "Employee deleted ✦", "empDeactivatedToast": "Employee deactivated — they can no longer sign in ✦", "empActivatedToast": "Employee activated ✦", "empEmptyTitle": "No employees yet.", "empEmptyText": "Add your first employee above — they will get a welcome message in their inbox.", "errDeactivated": "This account is deactivated. Please ask your admin.", "welcomeMailSubject": "Welcome to AQIQ company mail ✦", "welcomeMailBody": "Welcome to the team!\n\nThis is your free built-in AQIQ company mail. From here you can:\n• Read messages in your Inbox\n• Compose and send to one colleague, several, or the whole team\n• Reply, search, archive and delete\n• See client design inquiries in the Inquiries tab\n\n— AQIQ", "welcomeAdminSubject": "Your free AQIQ mail + employee system is ready ✦", "welcomeAdminBody": "Welcome, admin!\n\nYour free built-in company mail is ready:\n1. Go to Dashboard → Employees and create a login for each employee.\n2. In Mail, tap Compose and send to one employee, several, or All employees / whole team.\n3. New client design inquiries arrive here in your inbox automatically.\n4. Employees sign in with their own username and password and see Mail + Inquiries; you see everything.\n\nThis preview saves everything in this browser. For the real website running free online — with external email via free SMTP / Zoho Mail — follow the free launch + email guide included in your download.\n\n— AQIQ", "inqMailSubject": "New design inquiry", "inqMailFrom": "AQIQ Website"});
Object.assign(I18N.ar,{"tabMail": "البريد", "tabEmployees": "الموظفون", "quickMailT": "بريد الشركة", "quickMailP": "الوارد والمرسل ورسائل جديدة", "quickEmployeesT": "الموظفون", "quickEmployeesP": "أضف حسابات الفريق وأدوارهم", "roleAdmin": "مدير", "roleEmployee": "موظف", "loginText": "سجّل الدخول باسم المستخدم وكلمة المرور. للموظفين: استخدموا الحساب الذي أنشأه المدير لكم.", "createText": "زيارتك الأولى؟ أنشئ حساب المدير للوحة تحكم المعاينة هذه، ثم أضف حسابات الموظفين من لوحة التحكم ← الموظفون. كل شيء يُحفظ في هذا المتصفح فقط.", "previewNote": "<b>معاينة فقط:</b> الحسابات والموظفون والبريد محفوظة في متصفحك (localStorage) وليس على خادم. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة.", "realSiteNote": "<b>لوحة تحكم المعاينة:</b> التصاميم والمنتجات والموظفون والبريد هنا تُحفظ في هذا المتصفح فقط. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة — ويمكن تشغيله مجاناً (راجع دليل الإطلاق والبريد المجاني في التنزيل).", "freeLoginNote": "<span class=\"free-badge\">مجاني</span><b>بريد الشركة المجاني مدمج.</b> ينشئ المدير حسابات الموظفين من لوحة التحكم ← الموظفون، ثم يسجّل كل موظف الدخول هنا باسم المستخدم وكلمة المرور الخاصين به لاستخدام البريد والطلبات.", "mailTitle": "بريد الشركة", "mailText": "بريد مجاني مدمج لفريقك — أرسل لموظف واحد أو عدة موظفين أو للجميع دفعة واحدة. طلبات العملاء الجديدة تصل هنا أيضاً للمدير.", "freeMailNote": "<span class=\"free-badge\">مجاني</span><b>بريد شركة مجاني مدمج (معاينة).</b> تُحفظ الرسائل في هذا المتصفح، فجرّب العملية كاملة هنا: اكتب رسالة، أرسلها للجميع، سجّل الخروج، ثم ادخل كموظف لتراها في بريده الوارد. إرسال واستقبال البريد الخارجي (مثل عناوين Gmail) يحتاج إعداد SMTP / Zoho Mail المجاني في موقعك الحقيقي — والدليل خطوة بخطوة موجود في التنزيل.", "mailCompose": "رسالة جديدة", "mailSearchPh": "ابحث في البريد…", "mailTo": "إلى", "mailSubject": "الموضوع", "mailBody": "الرسالة", "mailAttach": "المرفقات (اختياري)", "mailAttachHint": "الملفات الصغيرة (حتى 1 ميغابايت لكل ملف) تُرفق في هذه المعاينة؛ الملفات الأكبر تُذكر بالاسم والحجم فقط.", "mailSend": "إرسال", "mailCancel": "إلغاء", "mailInbox": "الوارد", "mailSent": "المرسل", "mailArchived": "المؤرشف", "mailAll": "كل الموظفين / الفريق كاملاً", "mailYou": "أنت", "mailFrom": "من", "mailToLbl": "إلى", "mailDate": "التاريخ", "mailReply": "رد", "mailArchive": "أرشفة", "mailUnarchive": "نقل إلى الوارد", "mailMarkRead": "تعليم كمقروء", "mailMarkUnread": "تعليم كغير مقروء", "mailBack": "العودة إلى القائمة ←", "mailNoSubject": "(بدون موضوع)", "mailEmptyInboxTitle": "بريدك الوارد فارغ.", "mailEmptyInboxText": "ستظهر هنا الرسائل الجديدة من فريقك.", "mailEmptySentTitle": "لا شيء مرسل بعد.", "mailEmptySentText": "اضغط «رسالة جديدة» للكتابة لفريقك.", "mailEmptyArchivedTitle": "لا شيء مؤرشف.", "mailEmptyArchivedText": "الرسائل المؤرشفة ستنتظرك هنا.", "mailNoResultsTitle": "لا توجد رسائل مطابقة.", "mailNoResultsText": "جرّب كلمة بحث مختلفة.", "mailErrRecipients": "يرجى اختيار مستلم واحد على الأقل.", "mailErrBody": "يرجى كتابة موضوع أو رسالة.", "mailSentToast": "تم إرسال الرسالة ✦", "mailDeletedToast": "تم حذف الرسالة ✦", "mailArchivedToast": "تمت أرشفة الرسالة ✦", "mailUnarchivedToast": "أُعيدت إلى الوارد ✦", "mailAttachNameOnly": "الاسم والحجم فقط في المعاينة", "mailDownload": "تنزيل", "mailInquiryKind": "طلب عميل", "mailRe": "رد: ", "mailWrote": "كتب", "statUnreadMail": "بريد غير مقروء", "statEmployees": "الموظفون", "overviewEmployee": "بريد غير مقروء: {unread} · طلبات عملاء جديدة: {inquiries}", "empTitle": "الموظفون", "empText": "أنشئ حساباً لكل موظف. يسجّل الموظفون الدخول باسم المستخدم وكلمة المرور الخاصين بهم ويرون البريد والطلبات؛ والمدير يرى كل شيء.", "freeEmpNote": "<span class=\"free-badge\">مجاني</span><b>حسابات موظفين مجانية (معاينة).</b> تُحفظ الحسابات والبريد في هذا المتصفح لتجربة النظام. في موقعك الحقيقي تعيش على استضافتك المجانية، والبريد الخارجي يستخدم دليل SMTP / Zoho Mail المجاني الموجود في التنزيل.", "empName": "اسم الموظف", "empRole": "الدور", "empAdd": "إضافة موظف", "empListTitle": "فريقك", "empActive": "نشط", "empInactive": "معطّل", "empMainAdmin": "المدير الرئيسي", "empDeactivate": "تعطيل", "empActivate": "تفعيل", "empDeleteConfirm": "اضغط مرة أخرى للحذف", "empErrFill": "يرجى إضافة الاسم واسم المستخدم وكلمة المرور.", "empErrUsername": "اسم المستخدم: 2–32 حرفاً أو رقماً أو نقطة أو شرطة — بدون مسافات.", "empErrTaken": "اسم المستخدم هذا مستخدم من قبل. اختر اسماً آخر.", "empAddedToast": "تم إنشاء حساب الموظف ✦", "empDeletedToast": "تم حذف الموظف ✦", "empDeactivatedToast": "تم تعطيل الموظف — لن يستطيع تسجيل الدخول ✦", "empActivatedToast": "تم تفعيل الموظف ✦", "empEmptyTitle": "لا يوجد موظفون بعد.", "empEmptyText": "أضف أول موظف من الأعلى — سيصله ترحيب في بريده الوارد.", "errDeactivated": "هذا الحساب معطّل. يرجى مراجعة المدير.", "welcomeMailSubject": "أهلاً بك في بريد شركة عقيق ✦", "welcomeMailBody": "أهلاً بك في الفريق!\n\nهذا بريد شركة عقيق المجاني المدمج. من هنا يمكنك:\n• قراءة الرسائل في البريد الوارد\n• كتابة وإرسال رسالة لزميل واحد أو عدة زملاء أو الفريق كاملاً\n• الرد والبحث والأرشفة والحذف\n• رؤية طلبات تصميم العملاء في تبويب الطلبات\n\n— عقيق", "welcomeAdminSubject": "نظام بريد وموظفي عقيق المجاني جاهز ✦", "welcomeAdminBody": "أهلاً بك أيها المدير!\n\nبريد شركتك المجاني المدمج جاهز:\n1. اذهب إلى لوحة التحكم ← الموظفون وأنشئ حساباً لكل موظف.\n2. في البريد، اضغط «رسالة جديدة» وأرسل لموظف واحد أو عدة موظفين أو كل الموظفين / الفريق كاملاً.\n3. طلبات تصميم العملاء الجديدة تصل هنا إلى بريدك الوارد تلقائياً.\n4. يسجّل الموظفون الدخول بحساباتهم ويرون البريد والطلبات؛ وأنت ترى كل شيء.\n\nهذه المعاينة تحفظ كل شيء في هذا المتصفح. لتشغيل الموقع الحقيقي مجاناً على الإنترنت — مع بريد خارجي عبر SMTP / Zoho Mail المجاني — اتبع دليل الإطلاق والبريد المجاني الموجود في التنزيل.\n\n— عقيق", "inqMailSubject": "طلب تصميم جديد", "inqMailFrom": "موقع عقيق"});
var SITE_TEXT={en:{},ar:{}};
try{var _st=JSON.parse(localStorage.getItem("aqiq-site-text-v1")||"null");if(_st&&_st.en&&_st.ar)SITE_TEXT=_st;}catch(e){}
/* Design migration: old saved hero text must not restore the old homepage */
try{if(localStorage.getItem("aqiq-design-version")!==AQIQ_VERSION){
 ["en","ar"].forEach(function(l){if(SITE_TEXT[l])["heroEyebrow","heroLine1","heroLine2","heroLede","topbar"].forEach(function(k){delete SITE_TEXT[l][k];});});
 try{localStorage.setItem("aqiq-site-text-v1",JSON.stringify(SITE_TEXT));}catch(e){}
}}catch(e){}
Object.assign(I18N.en,{"mailStarred":"Starred","mailStar":"Star","mailUnstar":"Unstar","mailForward":"Forward","mailFwd":"Fwd: ","mailEmptyStarredTitle":"No starred mail yet.","mailEmptyStarredText":"Tap the star on any message to keep it here.","mailStarredToast":"Message starred ★","mailUnstarredToast":"Star removed"});
Object.assign(I18N.ar,{"mailStarred":"المميزة بنجمة","mailStar":"تمييز بنجمة","mailUnstar":"إزالة النجمة","mailForward":"إعادة توجيه","mailFwd":"إعادة توجيه: ","mailEmptyStarredTitle":"لا بريد مميز بنجمة بعد.","mailEmptyStarredText":"اضغط النجمة على أي رسالة للاحتفاظ بها هنا.","mailStarredToast":"تم تمييز الرسالة بنجمة ★","mailUnstarredToast":"أُزيلت النجمة"});
var LANG=document.documentElement.lang==="ar"?"ar":"en";
var THEME=document.documentElement.dataset.theme==="light"?"light":"dark";
function t(k){if(SITE_TEXT[LANG]&&SITE_TEXT[LANG][k])return SITE_TEXT[LANG][k];return (I18N[LANG]&&I18N[LANG][k])||I18N.en[k]||k;}
function esc(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
/* ---------- Dashboard-managed categories + WhatsApp ordering ---------- */
Object.assign(I18N.en,{"sofas":"Sofas","beds":"Beds","outdoor":"Outdoor","sofasDesc":"Comfort and style for your living space","bedsDesc":"Restful sleep in stylish comfort","diningDesc2":"Gather around beautiful tables","officeDesc":"Productivity meets style","outdoorDesc":"Enjoy nature in comfort"});
Object.assign(I18N.ar,{"sofas":"الكنب","beds":"الأسرة","outdoor":"الخارجي","sofasDesc":"راحة وأناقة لمساحة معيشتك","bedsDesc":"نوم هانئ براحة أنيقة","diningDesc2":"اجتمعوا حول طاولات جميلة","officeDesc":"إنتاجية تلتقي بالأناقة","outdoorDesc":"استمتع بالطبيعة براحة"});
Object.assign(I18N.en,{"tabCategories":"Categories","catManageTitle":"Categories & subcategories","catManageText":"Create the filter tabs shown on the website. Add, rename, reorder or delete furniture and design categories in English and Arabic.","catFurniture":"Furniture categories","catFurnitureSub":"Tabs in the Collection section (All Pieces + these).","catDesigns":"Design categories","catDesignsSub":"Tabs in the Room Designs section (All Designs + these).","catNameEn":"Name (English)","catNameAr":"Name (Arabic)","catAdd":"Add category","catSave":"Save","catMoveUp":"Move up","catMoveDown":"Move down","catItems":"items","catItem":"item","catInUse":"In use — move its items to another category, then delete:","catMoveDelete":"Move items & delete","catDeleteConfirm":"Delete this category?","catErrName":"Please add an English category name.","catAddedToast":"Category added — its tab is now on the website ✦","catSavedToast":"Category saved ✦","catDeletedToast":"Category deleted ✦","catMovedToast":"Items moved and category deleted ✦","catLastErr":"Keep at least one category in each group.","orderWhats":"Order via WhatsApp","whatsNotSet":"WhatsApp number not set yet — add it in Dashboard → Contact settings.","cWhatsHint":"Used by the “Order via WhatsApp” buttons on every product and in the bag. Include country code, e.g. +966 5x xxx xxxx.","whatsHello":"Hello AQIQ, I would like to order:","whatsBagHello":"Hello AQIQ, I would like to order these pieces:","whatsCategory":"Category","whatsPrice":"Price","whatsTotal":"Total","whatsLink":"Product link","whatsConfirm":"Please confirm availability and delivery. Thank you."});
Object.assign(I18N.ar,{"tabCategories":"الفئات","catManageTitle":"الفئات والفئات الفرعية","catManageText":"أنشئ تبويبات التصفية الظاهرة في الموقع. أضف أو أعد تسمية أو رتّب أو احذف فئات الأثاث والتصاميم بالعربية والإنجليزية.","catFurniture":"فئات الأثاث","catFurnitureSub":"تبويبات قسم المجموعة (كل القطع + هذه الفئات).","catDesigns":"فئات التصاميم","catDesignsSub":"تبويبات قسم التصاميم والعروض ثلاثية الأبعاد (كل التصاميم + هذه الفئات).","catNameEn":"الاسم (بالإنجليزية)","catNameAr":"الاسم (بالعربية)","catAdd":"إضافة فئة","catSave":"حفظ","catMoveUp":"نقل لأعلى","catMoveDown":"نقل لأسفل","catItems":"عنصر","catItem":"عنصر","catInUse":"مستخدمة — انقل عناصرها إلى فئة أخرى ثم احذفها:","catMoveDelete":"نقل العناصر والحذف","catDeleteConfirm":"حذف هذه الفئة؟","catErrName":"يرجى إضافة اسم الفئة بالإنجليزية.","catAddedToast":"أُضيفت الفئة — تبويبها الآن في الموقع ✦","catSavedToast":"تم حفظ الفئة ✦","catDeletedToast":"تم حذف الفئة ✦","catMovedToast":"نُقلت العناصر وحُذفت الفئة ✦","catLastErr":"اترك فئة واحدة على الأقل في كل مجموعة.","orderWhats":"اطلب عبر واتساب","whatsNotSet":"رقم واتساب غير مضبوط بعد — أضفه من لوحة التحكم ← إعدادات التواصل.","cWhatsHint":"يُستخدم في أزرار «اطلب عبر واتساب» على كل منتج وفي الحقيبة. أضف رمز الدولة، مثل ‎+966 5x xxx xxxx‎.","whatsHello":"مرحباً عقيق، أود طلب:","whatsBagHello":"مرحباً عقيق، أود طلب هذه القطع:","whatsCategory":"الفئة","whatsPrice":"السعر","whatsTotal":"المجموع","whatsLink":"رابط المنتج","whatsConfirm":"يرجى تأكيد التوفر والتوصيل. شكراً لكم."});
var DEFAULT_CATEGORIES={
 furniture:[{id:"sofas",en:"Sofas",ar:"الكنب"},{id:"beds",en:"Beds",ar:"الأسرة"},{id:"dining",en:"Dining",ar:"الطعام"},{id:"office",en:"Office",ar:"المكتب"},{id:"outdoor",en:"Outdoor",ar:"الخارجي"}],
 designs:[{id:"commercial",en:"Commercial",ar:"تجاري"},{id:"residential",en:"Residential",ar:"سكني"},{id:"hospitality",en:"Hospitality",ar:"ضيافة"},{id:"living",en:"Living",ar:"المعيشة"},{id:"bedroom",en:"Bedroom",ar:"النوم"},{id:"kitchen",en:"Kitchen",ar:"المطبخ"},{id:"office",en:"Office",ar:"المكتب"}]};
var CATEGORIES=JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
function slugCat(v){return String(v||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"category";}
(function loadCategories(){try{var raw=JSON.parse(localStorage.getItem("aqiq-categories-v1")||"null");
 if(raw)["furniture","designs"].forEach(function(g){if(Array.isArray(raw[g])&&raw[g].length&&raw[g].every(function(c){return c&&c.id&&c.en;}))CATEGORIES[g]=raw[g].map(function(c){return{id:slugCat(c.id),en:String(c.en),ar:String(c.ar||c.en)};});});}catch(e){}})();
function saveCategories(){try{localStorage.setItem("aqiq-categories-v1",JSON.stringify(CATEGORIES));}catch(e){}}
function findCat(group,value){var id=slugCat(value);var list=CATEGORIES[group]||[];for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null;}
function catLabelFor(group,value){var c=findCat(group,value);if(c)return LANG==="ar"?(c.ar||c.en):c.en;
 var key=slugCat(value);var legacy={living:"living",bedroom:"bedroom",dining:"dining",kitchen:"kitchen",office:"office"}[key];
 return legacy?t(legacy):String(value||"");}
function catCount(group,id){
 if(group==="furniture")return (typeof PRODUCTS!=="undefined"?PRODUCTS:[]).filter(function(p){return slugCat(p.category)===id;}).length;
 return (typeof DESIGNS!=="undefined"?DESIGNS:[]).filter(function(d){return slugCat(d.room)===id;}).length;}
function renderFilterTabs(){
 var fc=document.getElementById("furnitureFilters"),dc=document.getElementById("designFilters");
 if(fc){var cur=(typeof filter!=="undefined"&&filter)?filter:"All";
  fc.innerHTML='<button class="chip'+(cur==="All"?" active":"")+'" type="button" aria-pressed="'+String(cur==="All")+'" data-filter="All">'+esc(t("allPieces"))+'</button>'+
   CATEGORIES.furniture.map(function(c){var on=cur===c.id;return '<button class="chip'+(on?" active":"")+'" type="button" aria-pressed="'+String(on)+'" data-filter="'+esc(c.id)+'">'+esc(catLabelFor("furniture",c.id))+'</button>';}).join("");}
 if(dc){var dcur=(typeof designFilter!=="undefined"&&designFilter)?designFilter:"All";
  dc.innerHTML='<button class="chip'+(dcur==="All"?" active":"")+'" type="button" aria-pressed="'+String(dcur==="All")+'" data-design-filter="All">'+esc(t("allDesigns"))+'</button>'+
   CATEGORIES.designs.map(function(c){var on=dcur===c.id;return '<button class="chip'+(on?" active":"")+'" type="button" aria-pressed="'+String(on)+'" data-design-filter="'+esc(c.id)+'">'+esc(catLabelFor("designs",c.id))+'</button>';}).join("");}
}
function populateCategorySelects(){
 [["addCat","furniture"],["designRoom","designs"]].forEach(function(pair){
  var sel=document.getElementById(pair[0]);if(!sel)return;
  var cur=slugCat(sel.value);
  sel.innerHTML=CATEGORIES[pair[1]].map(function(c){return '<option value="'+esc(c.id)+'">'+esc(catLabelFor(pair[1],c.id))+'</option>';}).join("");
  if(findCat(pair[1],cur))sel.value=cur;
 });
}
function catGroupHtml(group,titleKey,subKey){
 var rows=CATEGORIES[group].map(function(c,i){
  var n=catCount(group,c.id);
  var others=CATEGORIES[group].filter(function(x){return x.id!==c.id;});
  var reassign=n?'<span class="cat-reassign"><span>'+esc(t("catInUse"))+'</span><select data-cat-reassign-select="'+group+":"+c.id+'" aria-label="'+esc(t("catMoveDelete"))+'">'+others.map(function(o){return '<option value="'+esc(o.id)+'">'+esc(catLabelFor(group,o.id))+'</option>';}).join("")+'</select><button class="ctrl-btn" type="button" data-cat-move-delete="'+group+":"+c.id+'">'+esc(t("catMoveDelete"))+'</button></span>':"";
  return '<div class="cat-row" data-cat-row="'+group+":"+c.id+'">'+
   '<label><span>'+esc(t("catNameEn"))+'</span><input data-cat-en value="'+esc(c.en)+'" dir="ltr"></label>'+
   '<label><span>'+esc(t("catNameAr"))+'</span><input data-cat-ar value="'+esc(c.ar||"")+'" dir="rtl"></label>'+
   '<div class="cat-actions"><button class="ctrl-btn" type="button" data-cat-save="'+group+":"+c.id+'">'+esc(t("catSave"))+'</button>'+
   '<button class="ctrl-btn" type="button" data-cat-up="'+group+":"+c.id+'" aria-label="'+esc(t("catMoveUp"))+'" '+(i===0?"disabled":"")+'>↑</button>'+
   '<button class="ctrl-btn" type="button" data-cat-down="'+group+":"+c.id+'" aria-label="'+esc(t("catMoveDown"))+'" '+(i===CATEGORIES[group].length-1?"disabled":"")+'>↓</button>'+
   (n?"":'<button class="del-btn" type="button" data-cat-delete="'+group+":"+c.id+'">'+esc(t("delete"))+'</button>')+'</div>'+
   '<div class="cat-meta"><span><b>'+n+'</b> '+esc(n===1?t("catItem"):t("catItems"))+'</span>'+reassign+'</div></div>';
 }).join("");
 return '<section class="cat-group"><h5>'+esc(t(titleKey))+'</h5><p class="cat-sub">'+esc(t(subKey))+'</p>'+
  '<form class="cat-add" data-cat-add="'+group+'"><label><span>'+esc(t("catNameEn"))+'</span><input name="en" dir="ltr" placeholder="e.g. Office" required></label>'+
  '<label><span>'+esc(t("catNameAr"))+'</span><input name="ar" dir="rtl" placeholder="مثال: المكتب"></label>'+
  '<button class="btn btn-gold" type="submit">'+esc(t("catAdd"))+'</button></form>'+rows+'</section>';
}
function renderCategoryManager(){
 var box=document.getElementById("categoryManager");if(!box)return;
 box.innerHTML=catGroupHtml("furniture","catFurniture","catFurnitureSub")+catGroupHtml("designs","catDesigns","catDesignsSub");
}
function refreshCategoryUI(){
 saveCategories();renderFilterTabs();populateCategorySelects();renderCategoryManager();
 if(typeof renderGrid==="function")renderGrid();
 if(typeof renderDesigns==="function")renderDesigns();
 if(typeof renderDashboard==="function"&&!aqiqEl("dashCard").hidden)renderDashboard();
}
function catErr(msg){var e=document.getElementById("categoryErr");if(e)e.textContent=msg||"";if(msg)toast(esc(msg));}
document.addEventListener("submit",async function(e){
 var form=e.target.closest?e.target.closest("[data-cat-add]"):null;if(!form)return;
 e.preventDefault();
 var group=form.dataset.catAdd,en=form.elements.en.value.trim(),ar=form.elements.ar.value.trim();
 if(!en){catErr(t("catErrName"));return;}
 var base=slugCat(en),id=base,n=2;
 while(findCat(group,id)){id=base+"-"+n;n++;}
 var arAuto=false;
 if(!ar&&typeof translateEnAr==="function"){try{ar=await translateEnAr(en);arAuto=!!ar;}catch(err){ar="";}}
 CATEGORIES[group].push({id:id,en:en,ar:ar||en,arSource:arAuto?en:""});catErr("");
 refreshCategoryUI();toast(t("catAddedToast"));
});
document.addEventListener("click",async function(e){
 var btn=e.target.closest?e.target.closest("[data-cat-save],[data-cat-up],[data-cat-down],[data-cat-delete],[data-cat-move-delete]"):null;
 if(!btn)return;
 var attr=btn.hasAttribute("data-cat-save")?"data-cat-save":btn.hasAttribute("data-cat-up")?"data-cat-up":btn.hasAttribute("data-cat-down")?"data-cat-down":btn.hasAttribute("data-cat-delete")?"data-cat-delete":"data-cat-move-delete";
 var parts=btn.getAttribute(attr).split(":"),group=parts[0],id=parts[1];
 var list=CATEGORIES[group],idx=-1;
 list.forEach(function(c,i){if(c.id===id)idx=i;});
 if(idx<0)return;
 if(attr==="data-cat-save"){
  var row=btn.closest("[data-cat-row]");
  var en=row.querySelector("[data-cat-en]").value.trim(),ar=row.querySelector("[data-cat-ar]").value.trim();
  if(!en){catErr(t("catErrName"));return;}
  var oldEn=list[idx].en;list[idx].en=en;
  if((!ar||ar===oldEn||list[idx].arSource===oldEn)&&en!==oldEn&&typeof translateEnAr==="function"){try{var arNew=await translateEnAr(en);if(arNew){ar=arNew;list[idx].arSource=en;}}catch(err){}}
  list[idx].ar=ar||en;catErr("");refreshCategoryUI();toast(t("catSavedToast"));return;
 }
 if(attr==="data-cat-up"||attr==="data-cat-down"){
  var j=idx+(attr==="data-cat-up"?-1:1);
  if(j<0||j>=list.length)return;
  var tmp=list[idx];list[idx]=list[j];list[j]=tmp;refreshCategoryUI();return;
 }
 if(list.length<=1){catErr(t("catLastErr"));return;}
 if(attr==="data-cat-move-delete"){
  var sel=document.querySelector('[data-cat-reassign-select="'+group+":"+id+'"]');
  var target=sel?sel.value:(list.filter(function(c){return c.id!==id;})[0]||{}).id;
  if(!target)return;
  if(group==="furniture"){PRODUCTS.forEach(function(p){if(slugCat(p.category)===id)p.category=target;});saveProducts();}
  else{DESIGNS.forEach(function(d){if(slugCat(d.room)===id)d.room=target;});saveDesigns();}
  if(typeof filter!=="undefined"&&filter===id)filter="All";
  if(typeof designFilter!=="undefined"&&designFilter===id)designFilter="All";
  CATEGORIES[group]=list.filter(function(c){return c.id!==id;});
  refreshCategoryUI();toast(t("catMovedToast"));return;
 }
 if(catCount(group,id)>0)return;
 CATEGORIES[group]=list.filter(function(c){return c.id!==id;});
 if(typeof filter!=="undefined"&&filter===id)filter="All";
 if(typeof designFilter!=="undefined"&&designFilter===id)designFilter="All";
 refreshCategoryUI();toast(t("catDeletedToast"));
});
/* WhatsApp ordering */
function waDigits(){
 var num="";
 try{var c=JSON.parse(localStorage.getItem("aqiq-contact-v1")||"null");if(c&&c.whatsapp)num=c.whatsapp;}catch(e){}
 if(!num&&typeof CONTACT!=="undefined"&&CONTACT&&CONTACT.whatsapp)num=CONTACT.whatsapp;
 return String(num||"").replace(/\D/g,"");
}
function waOpen(message){
 var digits=waDigits();
 if(digits.length<7){
  toast(esc(t("whatsNotSet")));
  var contact=document.getElementById("contact");
  if(contact)contact.scrollIntoView({behavior:"smooth"});
  return false;
 }
 window.open("https://wa.me/"+digits+"?text="+encodeURIComponent(message),"_blank","noopener");
 return true;
}
function waProductMessage(p){
 return t("whatsHello")+"\n\n"+prodName(p)+"\n"+t("whatsCategory")+": "+catLabelFor("furniture",p.category)+"\n"+t("whatsPrice")+": "+money(salePrice(p))+"\n"+t("whatsLink")+": "+window.location.href.split("#")[0]+"#collection\n\n"+t("whatsConfirm");
}
function waBagMessage(){
 var lines=Object.keys(cart).map(function(id){var p=byId[id];return "• "+prodName(p)+" × "+cart[id]+" — "+money(salePrice(p)*cart[id])+" ("+catLabelFor("furniture",p.category)+")";});
 return t("whatsBagHello")+"\n\n"+lines.join("\n")+"\n\n"+t("whatsTotal")+": "+money(cartTotal())+"\n"+t("whatsLink")+": "+window.location.href.split("#")[0]+"\n\n"+t("whatsConfirm");
}
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-whats-product]"):null;
 if(b){var p=byId[b.dataset.whatsProduct];if(p)waOpen(waProductMessage(p));return;}
 if(e.target.closest&&e.target.closest("#mWhats")){var mp=byId[modalId];if(mp)waOpen(waProductMessage(mp));return;}
 if(e.target.closest&&e.target.closest("#orderWhatsBtn")){if(cartCount())waOpen(waBagMessage());}
});
/* ---------- Offers, reviews, auto-Arabic translation ---------- */
Object.assign(I18N.en,{"tabOffers":"Offers","tabReviews":"Reviews","offersEyebrow":"Offers","offersTitle":"Season <em>offers</em>","offersText":"Copy a code and mention it when you order on WhatsApp — we apply it to your invoice.","offersManage":"Offers & discounts","offersManageText":"Create offers in English — Arabic is auto-translated on save if left empty (needs internet; please review). Active offers show on the website with sale prices.","offerTitle":"Offer title (English) *","offerTitleAr":"Offer title (Arabic, auto)","offerDesc":"Description (English)","offerDescAr":"Description (Arabic, auto)","offerProduct":"Product","offerAllProducts":"All products","offerPercent":"Discount %","offerSalePrice":"…or sale price (SAR, single product)","offerBadge":"Badge text","offerCode":"Offer code (copyable, optional)","offerCopy":"Copy code","offerCopied":"Code copied ✦","menuOpen":"Open menu","menuClose":"Close menu","offerStart":"Start date (optional)","offerEnd":"End date (optional)","offerSave":"Save offer","offerErr":"Add a title and a discount % (1–90) or a sale price.","offerSavedToast":"Offer saved — the website is updated ✦","offerDeletedToast":"Offer deleted ✦","offerEndsIn":"Ends in","offerDay":"day","offerDays":"days","offerToday":"Ends today","reviewsEyebrow":"Reviews","reviewsTitle":"Homes that <em>speak</em>","reviewsAverage":"Average {avg} / 5 from {count} reviews","reviewsManage":"Customer reviews","reviewsManageText":"Approve client reviews before they show on the website. Add or edit reviews in English — Arabic auto-translates on save if empty.","reviewWrite":"Write a review","reviewName":"Your name *","reviewRating":"Rating *","reviewProduct":"Product (optional)","reviewText":"Your review *","reviewTextAr":"Review (Arabic, auto)","reviewSend":"Send review","reviewSave":"Save review","reviewErr":"Please add your name and your review.","reviewPendingOk":"Thank you — your review was received and will appear after approval ✦","reviewSavedToast":"Review saved ✦","reviewDeletedToast":"Review deleted ✦","reviewApprove":"Approve","reviewHide":"Hide","reviewPending":"Pending","autoTranslate":"Auto-translate to Arabic","translating":"Translating to Arabic…","translatedOk":"Arabic auto-translated — please review before publishing.","translateFail":"Auto-translation failed — check your internet connection, or type the Arabic manually.","designTitleAr":"Design title (Arabic, auto)","summaryAr":"Summary (Arabic, auto)","prodNameAr":"Product name (Arabic, auto)","prodDesc":"Description (English)","prodDescAr":"Description (Arabic, auto)"});
Object.assign(I18N.ar,{"tabOffers":"العروض","tabReviews":"التقييمات","offersEyebrow":"عروض محدودة","offersTitle":"عروض <em>خاصة.</em>","offersText":"توفير موسمي على القطع المميزة — أسعار مخفضة بالريال السعودي تُطبق تلقائياً في حقيبتك.","offersManage":"العروض والخصومات","offersManageText":"أنشئ العروض بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة (تحتاج إنترنت؛ يرجى المراجعة).","offerTitle":"عنوان العرض (بالإنجليزية) *","offerTitleAr":"عنوان العرض (بالعربية، تلقائي)","offerDesc":"الوصف (بالإنجليزية)","offerDescAr":"الوصف (بالعربية، تلقائي)","offerProduct":"المنتج","offerAllProducts":"كل المنتجات","offerPercent":"نسبة الخصم %","offerSalePrice":"…أو سعر البيع (SAR، لمنتج واحد)","offerBadge":"نص الشارة","offerCode":"رمز العرض (قابل للنسخ، اختياري)","offerCopy":"نسخ الرمز","offerCopied":"تم نسخ الرمز ✦","menuOpen":"فتح القائمة","menuClose":"إغلاق القائمة","offerStart":"تاريخ البدء (اختياري)","offerEnd":"تاريخ الانتهاء (اختياري)","offerSave":"حفظ العرض","offerErr":"أضف عنواناً ونسبة خصم (1–90) أو سعر بيع.","offerSavedToast":"تم حفظ العرض — الموقع محدّث ✦","offerDeletedToast":"تم حذف العرض ✦","offerEndsIn":"ينتهي خلال","offerDay":"يوم","offerDays":"أيام","offerToday":"ينتهي اليوم","reviewsEyebrow":"تقييمات العملاء","reviewsTitle":"محبوبة في <em>بيوت حقيقية.</em>","reviewsAverage":"المتوسط {avg} / 5 من {count} تقييم","reviewsManage":"تقييمات العملاء","reviewsManageText":"اعتمد تقييمات العملاء قبل ظهورها في الموقع. أضف أو عدّل بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا كانت فارغة.","reviewWrite":"اكتب تقييماً","reviewName":"اسمك *","reviewRating":"التقييم *","reviewProduct":"المنتج (اختياري)","reviewText":"تقييمك *","reviewTextAr":"التقييم (بالعربية، تلقائي)","reviewSend":"إرسال التقييم","reviewSave":"حفظ التقييم","reviewErr":"يرجى إضافة اسمك وتقييمك.","reviewPendingOk":"شكراً — استلمنا تقييمك وسيظهر بعد الاعتماد ✦","reviewSavedToast":"تم حفظ التقييم ✦","reviewDeletedToast":"تم حذف التقييم ✦","reviewApprove":"اعتماد","reviewHide":"إخفاء","reviewPending":"قيد المراجعة","autoTranslate":"ترجمة تلقائية إلى العربية","translating":"جارٍ الترجمة إلى العربية…","translatedOk":"تمت الترجمة التلقائية — يرجى المراجعة قبل النشر.","translateFail":"فشلت الترجمة التلقائية — تحقق من الإنترنت أو اكتب العربية يدوياً.","designTitleAr":"عنوان التصميم (بالعربية، تلقائي)","summaryAr":"الملخص (بالعربية، تلقائي)","prodNameAr":"اسم المنتج (بالعربية، تلقائي)","prodDesc":"الوصف (بالإنجليزية)","prodDescAr":"الوصف (بالعربية، تلقائي)"});
var DEFAULT_OFFERS=[
 {id:"offer-living-season",title:"Living Room Season",titleAr:"موسم غرفة المعيشة",desc:"20% off sofas and lounge chairs in the Living collection.",descAr:"خصم 20٪ على الأرائك وكراسي الاستراحة في مجموعة المعيشة.",productId:"all",percent:0,badge:"20% OFF",code:"AQIQ20",active:true,sample:true},
 {id:"offer-bedroom-refresh",title:"Bedroom Refresh",titleAr:"تجديد غرفة النوم",desc:"15% off beds, nightstands and dressers for a calmer night.",descAr:"خصم 15٪ على الأسرّة والكومودينو والتسريحات لليلة أهدأ.",productId:"all",percent:0,badge:"15% OFF",code:"SLEEP15",active:true,sample:true},
 {id:"offer-free-delivery",title:"Free Delivery & Installation",titleAr:"توصيل وتركيب مجاني",desc:"Free delivery and installation on orders over SAR 5,000.",descAr:"توصيل وتركيب مجاني للطلبات فوق 5,000 ريال.",productId:"all",percent:0,badge:"FREE",code:"DELIVER",active:true,sample:true}];
var OFFERS=JSON.parse(JSON.stringify(DEFAULT_OFFERS));
try{var _of=JSON.parse(localStorage.getItem("aqiq-offers-v1")||"null");if(Array.isArray(_of))OFFERS=_of.filter(function(o){return o&&o.id&&o.title;});}catch(e){}
function saveOffers(){try{localStorage.setItem("aqiq-offers-v1",JSON.stringify(OFFERS));}catch(e){}}
var DEFAULT_REVIEWS=[{"id": "review-aisha-al-malki", "name": "Aisha Al-Malki — Riyadh", "rating": 0, "productId": "", "text": "Aqiq Furniture transformed my living room into a luxurious and comfortable space. The quality and design are exceptional.", "textAr": "حوّلت عقيق للأثاث غرفة معيشتي إلى مساحة فاخرة ومريحة. الجودة والتصميم استثنائيان.", "status": "published", "imported": true, "custom": true}, {"id": "review-omar-al-faisal", "name": "Omar Al-Faisal — Jeddah", "rating": 0, "productId": "", "text": "I am very satisfied with the bedroom set. The delivery was fast, and the team was professional.", "textAr": "أنا راضٍ جداً عن طقم غرفة النوم. كان التوصيل سريعاً والفريق محترفاً.", "status": "published", "imported": true, "custom": true}, {"id": "review-layla-al-rashid", "name": "Layla Al-Rashid — Dammam", "rating": 0, "productId": "", "text": "The office furniture is both stylish and functional. It has greatly improved my workspace.", "textAr": "أثاث المكتب أنيق وعملي في آن واحد، وقد حسّن مساحة عملي كثيراً.", "status": "published", "imported": true, "custom": true}];
var REVIEWS=JSON.parse(JSON.stringify(DEFAULT_REVIEWS));
try{var _rv=JSON.parse(localStorage.getItem("aqiq-reviews-v1")||"null");if(Array.isArray(_rv))REVIEWS=_rv.filter(function(r){return r&&r.id&&r.name&&r.text;});}catch(e){}
function saveReviews(){try{localStorage.setItem("aqiq-reviews-v1",JSON.stringify(REVIEWS));}catch(e){}}
/* ---------- FAQ (dashboard-managed) ---------- */
Object.assign(I18N.en,{"navFaq":"FAQ","tabFaq":"FAQ","faqEyebrow":"FAQ","faqTitle":"Questions, <em>answered</em>","faqText":"Delivery, warranty, custom design and more — tap a question to open it.","faqSearchPh":"Search questions…","faqNoResults":"No questions match your search. Try another word, or message us on WhatsApp.","faqManage":"FAQ — questions & answers","faqManageText":"Add questions in English — Arabic auto-translates on save if left empty (needs internet; please review). Published questions show in the FAQ section on the website. Reorder, publish or hide them anytime.","faqQuestion":"Question (English) *","faqQuestionAr":"Question (Arabic, auto)","faqAnswer":"Answer (English) *","faqAnswerAr":"Answer (Arabic, auto)","faqSave":"Save question","faqErr":"Please add both a question and an answer.","faqSavedToast":"FAQ saved — the website is updated ✦","faqDeletedToast":"FAQ deleted ✦","faqPublish":"Publish","faqHide":"Hide","faqPublished":"Published","faqHidden":"Hidden","faqMoveUp":"Move up","faqMoveDown":"Move down"});
Object.assign(I18N.ar,{"navFaq":"الأسئلة الشائعة","tabFaq":"الأسئلة الشائعة","faqEyebrow":"أسئلة وإجابات","faqTitle":"كل ما <em>تسألنا عنه.</em>","faqText":"التوصيل والتركيب والضمان والتصاميم الخاصة والدفع — بإجابات بسيطة. ما زلت غير متأكد؟ راسلنا على واتساب.","faqSearchPh":"ابحث في الأسئلة…","faqNoResults":"لا توجد أسئلة مطابقة لبحثك. جرّب كلمة أخرى أو راسلنا على واتساب.","faqManage":"الأسئلة الشائعة — أسئلة وإجابات","faqManageText":"أضف الأسئلة بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة (تحتاج إنترنت؛ يرجى المراجعة). الأسئلة المنشورة تظهر في قسم الأسئلة الشائعة في الموقع. يمكنك إعادة ترتيبها أو نشرها أو إخفاؤها في أي وقت.","faqQuestion":"السؤال (بالإنجليزية) *","faqQuestionAr":"السؤال (بالعربية، تلقائي)","faqAnswer":"الإجابة (بالإنجليزية) *","faqAnswerAr":"الإجابة (بالعربية، تلقائي)","faqSave":"حفظ السؤال","faqErr":"يرجى إضافة السؤال والإجابة معاً.","faqSavedToast":"تم حفظ السؤال — الموقع محدّث ✦","faqDeletedToast":"تم حذف السؤال ✦","faqPublish":"نشر","faqHide":"إخفاء","faqPublished":"منشور","faqHidden":"مخفي","faqMoveUp":"نقل لأعلى","faqMoveDown":"نقل لأسفل"});
var DEFAULT_FAQS=[
 {id:"faq-delivery",q:"Do you deliver and install the furniture?",qAr:"هل تقومون بتوصيل الأثاث وتركيبه؟",a:"Yes. Our white-glove delivery team brings your piece to your room, places and styles it, and takes the packaging away. Delivery areas and timing are confirmed with you when you order — message us on WhatsApp with your city and we will confirm the details.",aAr:"نعم. يقوم فريق التوصيل الفاخر لدينا بإحضار القطعة إلى غرفتك ووضعها وتنسيقها وإزالة التغليف. يتم تأكيد مناطق التوصيل والمواعيد معك عند الطلب — راسلنا على واتساب مع اسم مدينتك وسنؤكد لك التفاصيل.",status:"published",sample:true},
 {id:"faq-warranty",q:"What warranty do I get?",qAr:"ما الضمان الذي أحصل عليه؟",a:"Our pieces carry a ten-year craft warranty on frames, joinery and finishes. If anything ever falters, contact us and we will arrange the repair. Keep your order details so we can find your piece quickly.",aAr:"تتمتع قطعنا بضمان حرفي لمدة عشر سنوات على الهياكل والوصلات والتشطيبات. إذا حدث أي خلل، تواصل معنا وسنرتب الإصلاح. احتفظ بتفاصيل طلبك حتى نجد قطعتك بسرعة.",status:"published",sample:true},
 {id:"faq-custom",q:"Can you design a custom piece or a full room for me?",qAr:"هل يمكنكم تصميم قطعة خاصة أو غرفة كاملة لي؟",a:"Yes — that is our favourite work. Start with the inquiry form on this page or a WhatsApp message: tell us the room, your city, budget range and the mood you love. A designer will reply, prepare ideas and 3D renders, and refine them with you before anything is made.",aAr:"نعم — هذا هو عملنا المفضل. ابدأ بنموذج الاستفسار في هذه الصفحة أو برسالة واتساب: أخبرنا بالغرفة ومدينتك ونطاق الميزانية والأجواء التي تحبها. سيرد عليك مصمم ويجهز الأفكار والتصاميم ثلاثية الأبعاد ويطورها معك قبل تنفيذ أي شيء.",status:"published",sample:true},
 {id:"faq-payment",q:"How do I pay, and are prices in Saudi Riyal?",qAr:"كيف أدفع، وهل الأسعار بالريال السعودي؟",a:"All prices on this website are in Saudi Riyal (SAR). When you order — in the showroom, by phone or on WhatsApp — our team will confirm the available payment methods and the total, including any delivery, before you pay.",aAr:"جميع الأسعار في هذا الموقع بالريال السعودي. عند الطلب — في المعرض أو بالهاتف أو عبر واتساب — سيؤكد لك فريقنا طرق الدفع المتاحة والمبلغ الإجمالي، بما في ذلك أي توصيل، قبل أن تدفع.",status:"published",sample:true},
 {id:"faq-returns",q:"What if the piece is not right for my room?",qAr:"ماذا لو لم تناسب القطعة غرفتي؟",a:"Talk to us first — we want the piece to live beautifully in your home. Contact our team as soon as you can after delivery and we will explain the exchange and return options for your order and help you find a better fit.",aAr:"تحدث معنا أولاً — نريد أن تعيش القطعة بجمال في منزلك. تواصل مع فريقنا في أقرب وقت بعد التوصيل وسنشرح لك خيارات الاستبدال والإرجاع لطلبك ونساعدك في إيجاد الأنسب.",status:"published",sample:true},
 {id:"faq-3d",q:"How does the 3D preview work?",qAr:"كيف تعمل المعاينة ثلاثية الأبعاد؟",a:"Designs and furniture with a 3D file show a “View in 3D” button — drag to rotate the piece, pinch or scroll to zoom, and preview it against a living room, bedroom, kitchen or office backdrop. You can also upload a photo of a piece to place it in a room scene before you decide.",aAr:"التصاميم والأثاث التي تحتوي على ملف ثلاثي الأبعاد تظهر زر «عرض ثلاثي الأبعاد» — اسحب لتدوير القطعة، وقرّب بالإصبعين أو بالتمرير، وعاينها أمام خلفية غرفة معيشة أو نوم أو مطبخ أو مكتب. يمكنك أيضاً رفع صورة قطعة لوضعها في مشهد غرفة قبل اتخاذ القرار.",status:"published",sample:true}];
var FAQS=JSON.parse(JSON.stringify(DEFAULT_FAQS));
try{var _fq=JSON.parse(localStorage.getItem("aqiq-faq-v1")||"null");if(Array.isArray(_fq))FAQS=_fq.filter(function(f){return f&&f.id&&f.q&&f.a;});}catch(e){}
function saveFaqs(){try{localStorage.setItem("aqiq-faq-v1",JSON.stringify(FAQS));}catch(e){}}
function faqQ(f){return LANG==="ar"&&f.qAr?f.qAr:f.q;}
function faqA(f){return LANG==="ar"&&f.aAr?f.aAr:f.a;}
var faqQuery="",faqOpenId=null;
function renderFaqs(){
 var list=document.getElementById("faqList");if(!list)return;
 var items=FAQS.filter(function(f){return f.status!=="hidden";}).filter(function(f){
  if(!faqQuery)return true;
  return (f.q+" "+f.a+" "+(f.qAr||"")+" "+(f.aAr||"")).toLowerCase().indexOf(faqQuery)>-1;});
 if(faqOpenId&&!items.some(function(f){return f.id===faqOpenId;}))faqOpenId=null;
 list.innerHTML=items.length?items.map(function(f){
  var open=f.id===faqOpenId;
  return '<div class="faq-item'+(open?" open":"")+'"><h3 style="margin:0"><button class="faq-q" type="button" data-faq-toggle="'+esc(f.id)+'" aria-expanded="'+open+'" aria-controls="faqPanel-'+esc(f.id)+'" id="faqBtn-'+esc(f.id)+'"><span>'+esc(faqQ(f))+'</span><span class="faq-ic" aria-hidden="true">+</span></button></h3>'+
   '<div class="faq-a" id="faqPanel-'+esc(f.id)+'" role="region" aria-labelledby="faqBtn-'+esc(f.id)+'"'+(open?' style="max-height:600px"':'')+'><p>'+esc(faqA(f))+'</p></div></div>';
 }).join(""):'<p class="faq-empty">'+esc(t("faqNoResults"))+'</p>';
}
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-faq-toggle]"):null;if(!b)return;
 faqOpenId=faqOpenId===b.dataset.faqToggle?null:b.dataset.faqToggle;
 renderFaqs();
 var nb=document.querySelector('[data-faq-toggle="'+faqOpenId+'"]');if(nb&&faqOpenId)nb.focus();
});
var faqSearchEl=document.getElementById("faqSearch");
if(faqSearchEl)faqSearchEl.addEventListener("input",function(){faqQuery=this.value.trim().toLowerCase();renderFaqs();});
var editingFaqId=null;
function renderFaqAdmin(){
 var box=document.getElementById("faqAdminList");if(!box)return;
 box.innerHTML=FAQS.length?FAQS.map(function(f,i){
  return '<div class="dash-row" style="grid-template-columns:1fr auto"><div><h4>'+esc(faqQ(f))+'</h4><p class="meta">'+esc(f.status==="hidden"?t("faqHidden"):t("faqPublished"))+(f.sample?" · sample — edit or delete":"")+'</p><p>'+esc(faqA(f))+'</p></div>'+
   '<span class="row-actions"><button class="ctrl-btn" type="button" data-faq-up="'+esc(f.id)+'" aria-label="'+esc(t("faqMoveUp"))+'" '+(i===0?"disabled":"")+'>↑</button>'+
   '<button class="ctrl-btn" type="button" data-faq-down="'+esc(f.id)+'" aria-label="'+esc(t("faqMoveDown"))+'" '+(i===FAQS.length-1?"disabled":"")+'>↓</button>'+
   '<button class="ctrl-btn" type="button" data-faq-toggle-status="'+esc(f.id)+'">'+esc(f.status==="hidden"?t("faqPublish"):t("faqHide"))+'</button>'+
   '<button class="ctrl-btn" type="button" data-faq-edit="'+esc(f.id)+'">Edit</button>'+
   '<button class="del-btn" type="button" data-faq-delete="'+esc(f.id)+'">'+esc(t("delete"))+'</button></span></div>';
 }).join(""):'<div class="empty"><span class="serif">'+esc(t("faqManage"))+'</span></div>';
}
function refreshFaqs(){saveFaqs();renderFaqs();renderFaqAdmin();}

function offerActiveNow(o){
 if(!o||o.active===false)return false;
 var now=new Date();now.setHours(0,0,0,0);
 if(o.start&&new Date(o.start+"T00:00:00")>now)return false;
 if(o.end&&new Date(o.end+"T23:59:59")<new Date())return false;
 return true;
}
function offerFor(p){
 var best=null,bestPrice=p.price;
 OFFERS.forEach(function(o){
  if(!offerActiveNow(o))return;
  if(o.productId&&o.productId!=="all"&&o.productId!==p.id)return;
  var price=o.salePrice&&o.productId===p.id?Math.round(o.salePrice):Math.round(p.price*(100-(+o.percent||0))/100);
  if(price>0&&price<bestPrice){bestPrice=price;best=o;}
 });
 return best?{offer:best,price:bestPrice,percent:Math.round((1-bestPrice/p.price)*100)}:null;
}
function salePrice(p){var o=offerFor(p);return o?o.price:Math.round(p.price);}
function priceHtml(p){
 var o=offerFor(p);
 if(!o)return money(p.price);
 var badge=o.offer.badge||(o.percent+"% OFF");
 return '<span class="was">'+money(p.price)+'</span>'+money(o.price)+'<span class="off-badge">'+esc(badge)+'</span>';
}
function prodName(p){return LANG==="ar"&&p.nameAr?p.nameAr:p.name;}
function offerTitleOf(o){return LANG==="ar"&&o.titleAr?o.titleAr:o.title;}
function offerDescOf(o){return LANG==="ar"&&o.descAr?o.descAr:(o.desc||"");}
function offerCountdown(o){
 if(!o.end)return "";
 var ms=new Date(o.end+"T23:59:59")-new Date();
 if(ms<0)return "";
 var days=Math.ceil(ms/86400000);
 return days<=1?t("offerToday"):t("offerEndsIn")+" "+days+" "+t("offerDays");
}
function renderOffers(){
 var sec=document.getElementById("offers"),grid=document.getElementById("offersGrid");
 if(!sec||!grid)return;
 var list=OFFERS.filter(offerActiveNow);
 sec.hidden=!list.length;
 grid.innerHTML=list.map(function(o){
  var prod=o.productId&&o.productId!=="all"&&typeof byId!=="undefined"?byId[o.productId]:null;
  var badge=o.badge||(o.percent?o.percent+"% OFF":"");
  return '<article class="offer-card"><span class="offer-badge">'+esc(badge)+'</span><h3>'+esc(offerTitleOf(o))+'</h3>'+
   (offerDescOf(o)?'<p>'+esc(offerDescOf(o))+'</p>':'')+
   (prod?'<p class="price">'+esc(prodName(prod))+' · '+priceHtml(prod)+'</p>':'<p>'+esc(t("offerAllProducts"))+'</p>')+
   (offerCountdown(o)?'<p class="offer-count">⏳ '+esc(offerCountdown(o))+'</p>':'')+
   (o.code?'<button class="offer-code" type="button" data-copy-code="'+esc(o.code)+'"><span>'+esc(o.code)+'</span><small>'+esc(t("offerCopy"))+'</small></button>':'')+'</article>';
 }).join("");
}
function starsHtml(n){var s="";for(var i=1;i<=5;i++)s+=i<=Math.round(n)?"★":"☆";return '<span class="review-stars" aria-label="'+n+'/5">'+s+'</span>';}
function renderReviews(){
 var badge0=document.getElementById("revBadge");
 if(badge0){var pend0=REVIEWS.filter(function(r){return r.status==="pending";}).length;badge0.textContent=pend0;badge0.hidden=!pend0;}
 var grid=document.getElementById("reviewsGrid");if(!grid)return;
 var list=REVIEWS.filter(function(r){return r.status==="published";});
 var rated=list.filter(function(r){return +r.rating>0;});var avg=rated.length?(rated.reduce(function(s,r){return s+(+r.rating||0);},0)/rated.length):0;
 var avgEl=document.getElementById("reviewsAverage");
 if(avgEl)avgEl.textContent=rated.length?t("reviewsAverage").replace("{avg}",avg.toFixed(1)).replace("{count}",list.length):"";
 grid.innerHTML=list.map(function(r){
  var prod=r.productId&&typeof byId!=="undefined"?byId[r.productId]:null;
  return '<article class="review-card">'+(+r.rating>0?starsHtml(+r.rating):'')+'<h3>'+esc(r.name)+'</h3><p>'+esc(LANG==="ar"&&r.textAr?r.textAr:r.text)+'</p>'+
   (prod?'<p class="meta">'+esc(prodName(prod))+'</p>':'')+'</article>';
 }).join("");
 var sel=document.getElementById("revProduct");
 if(sel&&typeof PRODUCTS!=="undefined"){var cur=sel.value;
  sel.innerHTML='<option value="">—</option>'+PRODUCTS.filter(function(p){return !p.hidden;}).map(function(p){return '<option value="'+esc(p.id)+'">'+esc(prodName(p))+'</option>';}).join("");
  sel.value=cur;}
 var badge=document.getElementById("revBadge");
 if(badge){var pend=REVIEWS.filter(function(r){return r.status==="pending";}).length;badge.textContent=pend;badge.hidden=!pend;}
}
var editingOfferId=null,editingReviewId=null;
function populateOfferReviewSelects(){
 [["offerProduct",true],["admRevProduct",false]].forEach(function(pair){
  var sel=document.getElementById(pair[0]);if(!sel||typeof PRODUCTS==="undefined")return;
  var cur=sel.value;
  sel.innerHTML=(pair[1]?'<option value="all">'+esc(t("offerAllProducts"))+'</option>':'<option value="">—</option>')+
   PRODUCTS.map(function(p){return '<option value="'+esc(p.id)+'">'+esc(prodName(p))+'</option>';}).join("");
  if(cur)sel.value=cur;
 });
}
function renderOfferAdmin(){
 var box=document.getElementById("offerList");if(!box)return;
 populateOfferReviewSelects();
 box.innerHTML=OFFERS.length?OFFERS.map(function(o){
  var prod=o.productId&&o.productId!=="all"&&byId[o.productId]?prodName(byId[o.productId]):t("offerAllProducts");
  return '<div class="dash-row"><div><h4>'+esc(offerTitleOf(o))+'</h4><p class="meta">'+esc(prod)+' · '+esc(o.badge||((o.percent||"")+"% OFF"))+' · '+esc(offerActiveNow(o)?"Active":"Inactive")+(o.end?" · → "+esc(o.end):"")+'</p></div>'+
   '<span class="row-actions"><button class="ctrl-btn" type="button" data-offer-edit="'+esc(o.id)+'">Edit</button>'+
   '<button class="ctrl-btn" type="button" data-offer-toggle="'+esc(o.id)+'">'+(o.active===false?"Activate":"Deactivate")+'</button>'+
   '<button class="del-btn" type="button" data-offer-delete="'+esc(o.id)+'">'+esc(t("delete"))+'</button></span></div>';
 }).join(""):'<div class="empty"><span class="serif">'+esc(t("offersManage"))+'</span></div>';
}
function renderReviewAdmin(){
 var box=document.getElementById("reviewAdminList");if(!box)return;
 populateOfferReviewSelects();renderReviews();
 box.innerHTML=REVIEWS.length?REVIEWS.map(function(r){
  return '<div class="dash-row"><div>'+starsHtml(+r.rating||5)+'<h4>'+esc(r.name)+'</h4><p class="meta">'+esc(r.status)+(r.sample?" · sample":"")+'</p><p>'+esc(LANG==="ar"&&r.textAr?r.textAr:r.text)+'</p></div>'+
   '<span class="row-actions">'+(r.status!=="published"?'<button class="ctrl-btn" type="button" data-review-approve="'+esc(r.id)+'">'+esc(t("reviewApprove"))+'</button>':'<button class="ctrl-btn" type="button" data-review-hide="'+esc(r.id)+'">'+esc(t("reviewHide"))+'</button>')+
   '<button class="ctrl-btn" type="button" data-review-edit="'+esc(r.id)+'">Edit</button>'+
   '<button class="del-btn" type="button" data-review-delete="'+esc(r.id)+'">'+esc(t("delete"))+'</button></span></div>';
 }).join(""):'<div class="empty"><span class="serif">'+esc(t("reviewsManage"))+'</span></div>';
}
function refreshOffersReviews(){
 saveOffers();saveReviews();renderOffers();renderReviews();renderOfferAdmin();renderReviewAdmin();
 if(typeof renderGrid==="function")renderGrid();
 if(typeof renderCart==="function")renderCart();
}
/* Auto-translate EN -> AR (MyMemory free API, cached) */
var TRANSLATE_CACHE={};
try{TRANSLATE_CACHE=JSON.parse(localStorage.getItem("aqiq-translate-cache-v1")||"{}")||{};}catch(e){}
function translateEnAr(text){
 text=String(text||"").trim();
 if(!text)return Promise.resolve("");
 if(TRANSLATE_CACHE[text])return Promise.resolve(TRANSLATE_CACHE[text]);
 var url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(text.slice(0,500))+"&langpair=en|ar";
 return fetch(url).then(function(r){if(!r.ok)throw new Error("translate");return r.json();}).then(function(data){
  var out=data&&data.responseData&&data.responseData.translatedText;
  if(!out||/QUERY LENGTH LIMIT|INVALID|NO QUERY/i.test(out))throw new Error("translate");
  TRANSLATE_CACHE[text]=out;
  try{localStorage.setItem("aqiq-translate-cache-v1",JSON.stringify(TRANSLATE_CACHE));}catch(e){}
  return out;
 });
}
function setTranslateStatus(scope,msg){
 var el=scope?scope.querySelector("[data-translate-status]"):null;
 if(!el)el=document.querySelector("[data-translate-status]");
 if(el)el.textContent=msg||"";
}
function autoFillArabic(pairs,scope,force){
 /* pairs: [[enText, arElement], ...] — fills empty AR (or all when force) */
 var jobs=pairs.filter(function(pr){return pr[0]&&pr[1]&&(force||!pr[1].value.trim());});
 if(!jobs.length)return Promise.resolve(true);
 setTranslateStatus(scope,t("translating"));
 return Promise.all(jobs.map(function(pr){
  return translateEnAr(pr[0]).then(function(ar){if(ar)pr[1].value=ar;return true;}).catch(function(){return false;});
 })).then(function(results){
  var ok=results.every(Boolean);
  setTranslateStatus(scope,ok?t("translatedOk"):t("translateFail"));
  return ok;
 });
}
document.addEventListener("click",function(e){
 var btn=e.target.closest?e.target.closest("[data-auto-translate]"):null;
 if(!btn)return;
 var scope=btn.closest("form")||btn.closest("[role=tabpanel]")||document;
 var pairs=btn.dataset.autoTranslate.split(",").map(function(pair){
  var ids=pair.split(":");
  var src=document.getElementById(ids[0]),dst=document.getElementById(ids[1]);
  return [src?src.value.trim():"",dst];
 });
 autoFillArabic(pairs,scope,true);
});

function catName(c){return catLabelFor("furniture",c);}
function badgeName(b){return LANG==="ar"?(BADGE_AR[b]||b):b;}
function detailOf(p){if(LANG==="ar"&&p.detailAr)return p.detailAr;if(LANG==="ar"&&AR_PRODUCTS[p.id])return AR_PRODUCTS[p.id].detail;return p.detail||t("customDetail");}
function descOf(p){if(LANG==="ar"&&p.descAr)return p.descAr;if(LANG==="ar"&&AR_PRODUCTS[p.id])return AR_PRODUCTS[p.id].desc;return p.desc||p.description||"";}
var DEFAULT_PRODUCTS=JSON.parse(JSON.stringify(PRODUCTS));
function saveProducts(){try{localStorage.setItem("aqiq-products-v1",JSON.stringify(PRODUCTS));}catch(e){}}
(function loadProducts(){try{var raw=localStorage.getItem("aqiq-products-v1");if(!raw)return;var arr=JSON.parse(raw);
 if(Array.isArray(arr)&&arr.length&&arr.every(function(p){return p&&p.id&&p.name&&+p.price>0;})){PRODUCTS=arr.filter(function(p){return p.id!=="velvet-sofa-360-demo";});if(PRODUCTS.length!==arr.length)saveProducts();}}catch(e){}})();
function rebuildById(){byId={};PRODUCTS.forEach(function(p){byId[p.id]=p;});}

var money=function(n){return "SAR "+Math.round(n).toLocaleString("en-US");};
var byId={};PRODUCTS.forEach(function(p){byId[p.id]=p;});
var filter="All",query="",cart={},modalId=null;
var grid=aqiqEl("grid"),resultLine=aqiqEl("resultLine");
function renderGrid(){
  grid.setAttribute("aria-busy","false");
  var list=PRODUCTS.filter(function(p){return !p.hidden&&(filter==="All"||slugCat(p.category)===filter)&&(p.name+" "+p.category+" "+catName(p.category)+" "+(findCat("furniture",p.category)?findCat("furniture",p.category).en+" "+findCat("furniture",p.category).ar:"")+" "+(p.detail||"")+" "+(p.description||"")+" "+detailOf(p)+" "+descOf(p)).toLowerCase().indexOf(query)>-1;});
  resultLine.textContent=list.length+" "+(list.length===1?t("piece"):t("pieces"))+(filter!=="All"?" · "+catName(filter):"")+(query?" · \u201C"+query+"\u201D":"");
  if(!list.length){grid.innerHTML='<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t("emptyTitle"))+'</span>'+esc(t("emptyText"))+'<br><button class="ctrl-btn empty-action" type="button" data-clear-collection>'+esc(t("clearFilters"))+'</button></div>';return;}
  grid.innerHTML=list.map(function(p,i){
    return '<article class="card" data-reveal style="--d:'+((i%4)*100)+'ms"><button class="ph" data-preview="'+esc(p.id)+'" aria-label="'+esc(t("preview"))+' '+esc(p.name)+'"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'+(p.badge?'<span class="badge">'+esc(badgeName(p.badge))+'</span>':'')+(hasAny3d(p)?'<span class="badge-3d">3D</span>':'')+'</button>'+
    '<div class="body"><span class="cat-name">'+esc(catName(p.category))+'</span><h3>'+esc(prodName(p))+'</h3><p class="detail">'+esc(detailOf(p))+'</p><p class="desc">'+esc(descOf(p))+'</p>'+
    '<div class="foot"><span class="price">'+priceHtml(p)+'</span>'+(hasAny3d(p)?'<button class="view3d-btn" type="button" data-view3d-product="'+esc(p.id)+'">'+esc(t("view3d"))+'</button>':'')+'<button class="add-btn" data-add="'+esc(p.id)+'">'+esc(t("addBag"))+'</button></div><div class="wa-row"><button class="wa-btn" type="button" data-whats-product="'+esc(p.id)+'"><span aria-hidden="true">✆</span> '+esc(t("orderWhats"))+'</button></div></div></article>';
  }).join("");
  observeReveals(grid);
}
function setFilter(f){filter=f==="All"?"All":slugCat(f);document.querySelectorAll(".chip[data-filter]").forEach(function(c){var on=c.dataset.filter===f;c.classList.toggle("active",on);c.setAttribute("aria-pressed",String(on));});renderGrid();}
document.addEventListener("click",function(e){var c=e.target.closest?e.target.closest(".chip[data-filter]"):null;if(c)setFilter(c.dataset.filter);});
aqiqEl("search").addEventListener("input",function(e){query=e.target.value.trim().toLowerCase();renderGrid();});
document.querySelectorAll("[data-goto]").forEach(function(el){el.addEventListener("click",function(){setFilter(el.dataset.goto);aqiqEl("collection").scrollIntoView({behavior:"smooth"});});});
var toastTimer;
function toast(html){var t=aqiqEl("toast");t.innerHTML='<span class="toast-ic" aria-hidden="true">✦</span><span>'+html+'</span>';t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3200);}
var drawer=aqiqEl("drawer"),scrim=aqiqEl("scrim");
function cartCount(){return Object.keys(cart).reduce(function(s,k){return s+cart[k];},0);}
function cartTotal(){return Object.keys(cart).reduce(function(sum,id){var p=byId[id];return p?sum+salePrice(p)*cart[id]:sum;},0);}
function renderCart(){
  var n=cartCount();
  var bc=aqiqEl("bagCount");if(bc.textContent!=String(n)){bc.textContent=n;bc.classList.remove("pop");void bc.offsetWidth;bc.classList.add("pop");}
  aqiqEl("drawerCount").textContent=n?"· "+n+" "+(n===1?t("piece"):t("pieces")):"";
  var box=aqiqEl("drawerItems");
  if(!n){box.innerHTML='<div class="drawer-empty"><span class="serif">'+esc(t("bagEmptyTitle"))+'</span>'+esc(t("bagEmptyText"))+'<br><button class="ctrl-btn empty-action" type="button" data-browse-collection>'+esc(t("browseCollection"))+'</button></div>';}
  else{box.innerHTML=Object.keys(cart).map(function(id){var p=byId[id],q=cart[id];
    return '<div class="cart-item"><img src="'+esc(importedSrc(p.image))+'" width="76" height="92" loading="lazy" decoding="async" alt="'+esc(p.name)+'" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0"><div><h4>'+esc(p.name)+'</h4><p class="unit">'+esc(catName(p.category))+' · '+priceHtml(p)+' '+esc(t("each"))+'</p>'+
    '<span class="qty"><button data-dec="'+id+'" aria-label="Decrease quantity">−</button><span>'+q+'</span><button data-inc="'+id+'" aria-label="Increase quantity">+</button></span><br>'+
    '<button class="remove" data-remove="'+esc(id)+'">'+esc(t("remove"))+'</button></div><div class="line-price">'+money(salePrice(p)*q)+'</div></div>';}).join("");}
  aqiqEl("subtotal").textContent=money(cartTotal());
  aqiqEl("drawerFoot").style.display=n?"":"none";
}
function addToBag(id,open){cart[id]=(cart[id]||0)+1;renderCart();toast("<b>"+esc(byId[id].name)+"</b> "+esc(t("addedToast"))+" ✦");if(open)openDrawer();}
function openDrawer(){rememberFocus("drawer",drawer);drawer.classList.add("open");scrim.classList.add("open");drawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";aqiqEl("closeBag").focus({preventScroll:true});}
function closeDrawer(){var was=drawer.classList.contains("open");drawer.classList.remove("open");if(!modal.classList.contains("open")&&!aqiqEl("legalModal").classList.contains("open")){scrim.classList.remove("open");document.body.style.overflow="";}drawer.setAttribute("aria-hidden","true");if(was)restoreFocus("drawer");}
aqiqEl("openBag").addEventListener("click",openDrawer);
aqiqEl("closeBag").addEventListener("click",closeDrawer);
scrim.addEventListener("click",function(){closeDrawer();closeModal();});
document.addEventListener("click",function(e){
  var add=e.target.closest("[data-add]"),prev=e.target.closest("[data-preview]"),inc=e.target.closest("[data-inc]"),dec=e.target.closest("[data-dec]"),rem=e.target.closest("[data-remove]");
  if(add)addToBag(add.dataset.add,false);
  else if(prev){openModal(prev.dataset.preview);}
  else if(inc){cart[inc.dataset.inc]++;renderCart();}
  else if(dec){var id=dec.dataset.dec;cart[id]--;if(cart[id]<=0)delete cart[id];renderCart();}
  else if(rem){delete cart[rem.dataset.remove];renderCart();}
});
aqiqEl("checkoutBtn").addEventListener("click",function(){
  if(!cartCount())return;
  var lines=Object.keys(cart).map(function(id){var p=byId[id];return "• "+prodName(p)+" × "+cart[id]+" — "+money(salePrice(p)*cart[id]);});
  var body="Hello AQIQ,\n\nI would like to request these pieces:\n\n"+lines.join("\n")+"\n\nSubtotal: "+money(cartTotal())+"\n\nPlease confirm availability and delivery.\n\nThank you.";
  window.location.href="mailto:hello@aqiq.example?subject="+encodeURIComponent("AQIQ — piece request ("+money(cartTotal())+")")+"&body="+encodeURIComponent(body);
  toast(t("conciergeToast"));
});
var modal=aqiqEl("modal");
function openModal(id){var p=byId[id];if(!p)return;rememberFocus("modal",modal);modalId=id;
  var img=aqiqEl("mImg");img.src=importedSrc(p.image);img.alt=p.name;
  aqiqEl("mCat").textContent=catName(p.category)+(p.badge?" · "+badgeName(p.badge):"");
  aqiqEl("mName").textContent=prodName(p);
  aqiqEl("mDetail").textContent=detailOf(p);
  aqiqEl("mDesc").textContent=descOf(p);
  aqiqEl("mPrice").innerHTML=priceHtml(p);
  aqiqEl("mView3d").hidden=!hasAny3d(p);
  modal.classList.add("open");scrim.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";aqiqEl("closeModal").focus({preventScroll:true});}
function closeModal(){var was=modal.classList.contains("open");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(!drawer.classList.contains("open")&&!aqiqEl("legalModal").classList.contains("open")){scrim.classList.remove("open");document.body.style.overflow="";}if(was)restoreFocus("modal");}
aqiqEl("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",function(e){if(e.target===modal)closeModal();});
aqiqEl("mAdd").addEventListener("click",function(){if(modalId){closeModal();addToBag(modalId,true);}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!viewerOverlay.classList.contains("open")){closeModal();closeDrawer();}});
aqiqEl("newsForm").addEventListener("submit",function(e){e.preventDefault();var em=aqiqEl("newsEmail"),err=aqiqEl("newsErr");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){err.textContent=t("newsInvalid");em.setAttribute("aria-invalid","true");em.focus();return;}err.textContent="";em.removeAttribute("aria-invalid");this.hidden=true;aqiqEl("newsOk").hidden=false;toast(t("newsToast"));});
function buildMarquee(){var words=t("marquee");var seq=words.map(function(w){return "<span>"+esc(w)+"<i>✦</i></span>";}).join("");
aqiqEl("marquee").innerHTML=seq+seq;}
buildMarquee();


/* ---------- True 3D preview: upload, store, view ----------
   Formats: GLB/glTF (THREE.GLTFLoader), OBJ, STL, PLY, FBX, DAE,
   3DS, USDZ (assets/model-loaders.js). Files are kept in IndexedDB
   in this browser; very large files fall back to this session only. */
var MODEL_FORMATS=["glb","gltf","obj","stl","ply","fbx","dae","3ds","usdz"];
var MODEL_MAX_BYTES=120*1024*1024;
var MODEL_STORE_BYTES=50*1024*1024;
var BACKDROPS={Living:window.__AQIQ_ASSETS.i3,Bedroom:window.__AQIQ_ASSETS.i2,Kitchen:window.__AQIQ_ASSETS.i1,Office:window.__AQIQ_ASSETS.i8};
var BACKDROP_ORDER=["Living","Bedroom","Kitchen","Office"];
var modelSessionBlobs={};
function modelExtOf(name){var m=/\.([a-z0-9]+)$/i.exec(String(name||"").trim());return m?m[1].toLowerCase():"";}
function hasModel3d(item){return !!(item&&item.model3d&&item.model3d.key);}
function hasPhoto3d(item){return !!(item&&item.photo3d&&Array.isArray(item.photo3d.photos)&&item.photo3d.photos.length);}
function hasAny3d(item){return hasModel3d(item)||hasPhoto3d(item);}
function fmtBytes(n){if(!n&&n!==0)return "";if(n<1024)return n+" B";if(n<1024*1024)return Math.round(n/1024)+" KB";return (n/(1024*1024)).toFixed(n>=10*1024*1024?0:1)+" MB";}
function modelMetaText(model){
  if(!model)return "";
  var parts=[String(model.format||"").toUpperCase()];
  if(model.size)parts.push(fmtBytes(model.size));
  if(model.sessionOnly)parts.push(t("modelSavedSession"));
  return parts.filter(Boolean).join(" · ");
}
function backdropForRoom(room){
  var r=slugCat(room);
  if(r==="bedroom")return "Bedroom";
  if(r==="kitchen"||r==="dining")return "Kitchen";
  if(r==="office")return "Office";
  return "Living";
}

/* IndexedDB storage for model files */
var idbPromise=null;
function idbOpen(){
  if(idbPromise)return idbPromise;
  idbPromise=new Promise(function(resolve,reject){
    if(!window.indexedDB){reject(new Error("no indexeddb"));return;}
    var req=indexedDB.open("aqiq-3d-models",2);
    req.onupgradeneeded=function(){if(!req.result.objectStoreNames.contains("models"))req.result.createObjectStore("models");};
    req.onsuccess=function(){resolve(req.result);};
    req.onerror=function(){reject(req.error||new Error("indexeddb"));};
  });
  return idbPromise;
}
function idbTx(mode,fn){
  return idbOpen().then(function(db){
    return new Promise(function(resolve,reject){
      var tx=db.transaction("models",mode);
      var req=fn(tx.objectStore("models"));
      tx.oncomplete=function(){resolve(req?req.result:undefined);};
      tx.onerror=function(){reject(tx.error||new Error("indexeddb"));};
      tx.onabort=function(){reject(tx.error||new Error("indexeddb"));};
    });
  });
}
function storeModelFile(key,file){
  var meta={key:key,name:file.name,format:modelExtOf(file.name),size:file.size,sessionOnly:false};
  if(file.size>MODEL_STORE_BYTES){
    modelSessionBlobs[key]=file;meta.sessionOnly=true;
    return Promise.resolve(meta);
  }
  return idbTx("readwrite",function(store){return store.put(file,key);})
    .then(function(){delete modelSessionBlobs[key];return meta;})
    .catch(function(){modelSessionBlobs[key]=file;meta.sessionOnly=true;return meta;});
}
function getModelBlob(model){
  if(!model||!model.key)return Promise.resolve(null);
  if(modelSessionBlobs[model.key])return Promise.resolve(modelSessionBlobs[model.key]);
  return idbTx("readonly",function(store){return store.get(model.key);})
    .then(function(blob){return blob||null;})
    .catch(function(){return null;});
}
function deleteModelFile(model){
  if(!model||!model.key)return;
  delete modelSessionBlobs[model.key];
  idbTx("readwrite",function(store){return store.delete(model.key);}).catch(function(){});
}

/* Lazy-load Three.js + loaders (classic scripts from assets/) */
var threePromise=null;
function loadScriptOnce(src){
  return new Promise(function(resolve,reject){
    var s=document.createElement("script");
    s.src=src;s.onload=resolve;
    s.onerror=function(){reject(new Error("Could not load "+src));};
    document.head.appendChild(s);
  });
}
function loadThree(){
  if(window.THREE&&window.AQIQ3D)return Promise.resolve();
  if(!threePromise){
    threePromise=loadScriptOnce("assets/three.min.js?v=20261223-16")
      .then(function(){return loadScriptOnce("assets/model-loaders.js?v=20261223-16");})
      .catch(function(err){threePromise=null;throw err;});
  }
  return threePromise;
}

/* Reusable 3D viewer bound to a stage element set */
function createViewer3D(opts){
  var host=opts.host,backdropImg=opts.backdropImg,loadingEl=opts.loadingEl,
      errorEl=opts.errorEl,errorMsgEl=opts.errorMsgEl;
  var renderer=null,scene=null,camera=null,controls=null,raf=null,clock=null,
      mixer=null,modelWrap=null,pedestal=null,pedestalDisc=null,pedestalRim=null,
      homePos=null,homeTarget=null,disposed=false,loadToken=0,resizeObs=null,
      autoRotate=opts.autoRotate!==false&&!REDUCED,envRT=null;
  function showLoading(on){if(loadingEl)loadingEl.hidden=!on;}
  function showError(msg){
    showLoading(false);
    if(errorMsgEl)errorMsgEl.textContent=msg||t("err3dGeneric");
    if(errorEl)errorEl.hidden=false;
  }
  function hideError(){if(errorEl)errorEl.hidden=true;}
  function setBackdrop(room){
    room=BACKDROPS[room]?room:"Living";
    if(backdropImg)backdropImg.src=BACKDROPS[room];
    return room;
  }
  function setup(){
    if(renderer)return;
    var THREE=window.THREE;
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.06;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(40,1,0.05,200);
    camera.position.set(4,2.6,5.4);
    try{
      var envCanvas=document.createElement("canvas");
      envCanvas.width=512;envCanvas.height=256;
      var ectx=envCanvas.getContext("2d");
      var grad=ectx.createLinearGradient(0,0,0,256);
      grad.addColorStop(0,"#fff3d8");grad.addColorStop(0.45,"#c9b18a");grad.addColorStop(0.72,"#5a4a33");grad.addColorStop(1,"#241c12");
      ectx.fillStyle=grad;ectx.fillRect(0,0,512,256);
      ectx.fillStyle="rgba(255,244,214,0.95)";
      ectx.fillRect(70,36,120,64);ectx.fillRect(330,28,90,52);
      ectx.fillStyle="rgba(201,164,92,0.8)";
      ectx.fillRect(0,150,512,10);
      var envTex=new THREE.CanvasTexture(envCanvas);
      envTex.mapping=THREE.EquirectangularReflectionMapping;
      envTex.colorSpace=THREE.SRGBColorSpace;
      scene.environment=envTex;
      envRT=envTex;
    }catch(e){}
    scene.add(new THREE.HemisphereLight(0xfff2d8,0x2a2118,0.55));
    var key=new THREE.DirectionalLight(0xffe9c4,2.4);
    key.position.set(4.5,7,3.5);
    key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);
    key.shadow.camera.left=-4;key.shadow.camera.right=4;
    key.shadow.camera.top=4;key.shadow.camera.bottom=-4;
    key.shadow.camera.near=1;key.shadow.camera.far=20;
    key.shadow.bias=-0.0004;key.shadow.normalBias=0.02;
    scene.add(key);
    var rim=new THREE.DirectionalLight(0xc9a45c,1.1);
    rim.position.set(-5,3.5,-4.5);
    scene.add(rim);
    var fill=new THREE.DirectionalLight(0xdfe8ff,0.45);
    fill.position.set(-3,2,5);
    scene.add(fill);
    pedestal=new THREE.Group();
    pedestalDisc=new THREE.Mesh(
      new THREE.CylinderGeometry(1,1.04,0.12,72),
      new THREE.MeshStandardMaterial({color:0x1b1712,roughness:0.42,metalness:0.25}));
    pedestalDisc.position.y=0.06;
    pedestalDisc.receiveShadow=true;
    pedestal.add(pedestalDisc);
    pedestalRim=new THREE.Mesh(
      new THREE.TorusGeometry(1,0.014,12,96),
      new THREE.MeshStandardMaterial({color:0xc9a45c,roughness:0.32,metalness:0.85}));
    pedestalRim.rotation.x=Math.PI/2;
    pedestalRim.position.y=0.121;
    pedestal.add(pedestalRim);
    scene.add(pedestal);
    controls=new THREE.OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;
    controls.dampingFactor=0.08;
    controls.minDistance=0.7;
    controls.maxDistance=16;
    controls.minPolarAngle=0.1;
    controls.maxPolarAngle=Math.PI*0.56;
    controls.autoRotate=autoRotate;
    controls.autoRotateSpeed=1.5;
    controls.addEventListener("start",function(){
      if(controls.autoRotate){
        controls.autoRotate=false;autoRotate=false;
        if(opts.onAutoRotateChange)opts.onAutoRotateChange(false);
      }
    });
    clock={last:performance.now()};
    function resize(){
      if(!renderer||disposed)return;
      var w=host.clientWidth||1,h=host.clientHeight||1;
      renderer.setSize(w,h);
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
    }
    resize();
    if(window.ResizeObserver){resizeObs=new ResizeObserver(resize);resizeObs.observe(host);}
    window.addEventListener("resize",resize);
    viewer._resize=resize;
    /* render loop starts once a model is framed, so file reading
       and parsing are never blocked by rendering */
    viewer._startLoop=function(){
      if(raf!==null||disposed)return;
      clock.last=performance.now();
      (function animate(){
        if(disposed)return;
        raf=requestAnimationFrame(animate);
        var now=performance.now();
        var dt=Math.min((now-clock.last)/1000,0.05);
        clock.last=now;
        if(mixer)mixer.update(dt);
        if(controls)controls.update();
        renderer.render(scene,camera);
      })();
    };
  }
  function disposeObject(obj){
    obj.traverse(function(node){
      if(node.geometry)node.geometry.dispose();
      var mats=Array.isArray(node.material)?node.material:(node.material?[node.material]:[]);
      mats.forEach(function(mat){
        Object.keys(mat).forEach(function(k){
          var v=mat[k];
          if(v&&v.isTexture)v.dispose();
        });
        mat.dispose();
      });
    });
  }
  function clearModel(){
    if(modelWrap){
      scene.remove(modelWrap);
      disposeObject(modelWrap);
      modelWrap=null;
    }
    mixer=null;
  }
  var PALETTE=[
    {color:0xe9ddc6,roughness:0.58,metalness:0.04},
    {color:0xb3a184,roughness:0.66,metalness:0.04},
    {color:0x3b362d,roughness:0.52,metalness:0.12},
    {color:0xc9a45c,roughness:0.34,metalness:0.72},
    {color:0x8a7a5f,roughness:0.62,metalness:0.06},
    {color:0xd8c9ab,roughness:0.6,metalness:0.04},
    {color:0x6d6152,roughness:0.64,metalness:0.05},
    {color:0xf0e7d3,roughness:0.55,metalness:0.03}
  ];
  function buildFromMeshes(data){
    var THREE=window.THREE;
    var group=new THREE.Group();
    data.meshes.forEach(function(mesh,i){
      var geo=new THREE.BufferGeometry();
      geo.setAttribute("position",new THREE.BufferAttribute(mesh.positions,3));
      if(mesh.normals)geo.setAttribute("normal",new THREE.BufferAttribute(mesh.normals,3));
      if(mesh.uvs)geo.setAttribute("uv",new THREE.BufferAttribute(mesh.uvs,2));
      if(mesh.colors)geo.setAttribute("color",new THREE.BufferAttribute(mesh.colors,3));
      if(!mesh.normals)geo.computeVertexNormals();
      var mat;
      if(mesh.colors){
        mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.58,metalness:0.05,side:THREE.DoubleSide});
      }else if(mesh.color){
        mat=new THREE.MeshStandardMaterial({
          color:new THREE.Color(mesh.color[0],mesh.color[1],mesh.color[2]),
          roughness:0.55,metalness:0.08,side:THREE.DoubleSide});
      }else{
        var p=PALETTE[i%PALETTE.length];
        mat=new THREE.MeshStandardMaterial({color:p.color,roughness:p.roughness,metalness:p.metalness,side:THREE.DoubleSide});
      }
      mat.envMapIntensity=0.9;
      var m=new THREE.Mesh(geo,mat);
      m.castShadow=true;m.receiveShadow=true;
      group.add(m);
    });
    return group;
  }
  function styleLoadedObject(obj){
    obj.traverse(function(node){
      if(node.isMesh){
        node.castShadow=true;
        node.receiveShadow=true;
        var mats=Array.isArray(node.material)?node.material:(node.material?[node.material]:[]);
        mats.forEach(function(mat){
          if("envMapIntensity" in mat)mat.envMapIntensity=0.95;
          if(mat.map)mat.map.anisotropy=4;
        });
      }
    });
  }
  function frameModel(obj){
    var THREE=window.THREE;
    var box=new THREE.Box3().setFromObject(obj);
    if(box.isEmpty())throw new Error(t("err3dGeneric"));
    var size=new THREE.Vector3(),center=new THREE.Vector3(),sphere=new THREE.Sphere();
    box.getSize(size);box.getCenter(center);box.getBoundingSphere(sphere);
    var maxDim=Math.max(size.x,size.y,size.z)||1;
    var s=3.1/maxDim;
    var inner=new THREE.Group();
    inner.add(obj);
    inner.scale.setScalar(s);
    inner.position.set(-center.x*s,-box.min.y*s,-center.z*s);
    modelWrap=new THREE.Group();
    modelWrap.add(inner);
    modelWrap.position.y=0.12;
    scene.add(modelWrap);
    var height=size.y*s;
    var footprint=Math.max(size.x,size.z)*s;
    var radius=Math.min(2.35,Math.max(1.05,footprint*0.62));
    pedestalDisc.scale.set(radius,1,radius);
    pedestalRim.scale.set(radius,radius,1);
    var aspect=(host.clientWidth||1)/Math.max(1,host.clientHeight||1);
    var dist=(sphere.radius*s)/Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*1.16;
    if(aspect<1)dist/=Math.pow(aspect,0.5);
    dist=Math.min(12,Math.max(3.4,dist));
    homeTarget=new THREE.Vector3(0,0.12+height*0.47,0);
    var dir=new THREE.Vector3(0.95,0.52,1.3).normalize();
    homePos=homeTarget.clone().add(dir.multiplyScalar(dist));
    camera.near=Math.max(0.02,dist/120);
    camera.far=dist*40+60;
    camera.updateProjectionMatrix();
    resetView();
    if(viewer._startLoop)viewer._startLoop();
  }
  function resetView(){
    if(!camera||!controls||!homePos)return;
    camera.position.copy(homePos);
    controls.target.copy(homeTarget);
    controls.update();
  }
  function loadBlob(blob,meta){
    var token=++loadToken;
    hideError();showLoading(true);
    if(!blob){
      showError(t("err3dMissing"));
      return Promise.resolve(false);
    }
    var ext=(meta&&meta.format)||modelExtOf(meta&&meta.name)||modelExtOf(blob.name);
    return loadThree().then(function(){
      if(disposed||token!==loadToken)return false;
      setup();
      return new Promise(function(resolve,reject){
        var reader=new FileReader();
        reader.onload=function(){resolve(reader.result);};
        reader.onerror=function(){reject(new Error(t("err3dGeneric")));};
        reader.readAsArrayBuffer(blob);
      });
    }).then(function(buffer){
      if(disposed||token!==loadToken||!buffer)return false;
      clearModel();
      if(ext==="glb"||ext==="gltf"){
        return new Promise(function(resolve,reject){
          new window.THREE.GLTFLoader().parse(buffer,"",function(gltf){
            if(disposed||token!==loadToken){resolve(false);return;}
            try{
              styleLoadedObject(gltf.scene);
              frameModel(gltf.scene);
              if(gltf.animations&&gltf.animations.length){
                mixer=new window.THREE.AnimationMixer(gltf.scene);
                gltf.animations.forEach(function(clip){mixer.clipAction(clip).play();});
              }
              showLoading(false);resolve(true);
            }catch(err){reject(err);}
          },function(err){
            reject(new Error(ext==="gltf"
              ? t("err3dGltfExternal")
              : ((err&&err.message)||t("err3dGeneric"))));
          });
        });
      }
      return window.AQIQ3D.parse(buffer,ext).then(function(data){
        if(disposed||token!==loadToken)return false;
        frameModel(buildFromMeshes(data));
        showLoading(false);
        return true;
      });
    }).catch(function(err){
      if(disposed||token!==loadToken)return false;
      showError((err&&err.message)||t("err3dGeneric"));
      return false;
    });
  }

  var photoState=null;
  function photoTexture(src){
    return new Promise(function(resolve){
      var img=new Image();
      img.onload=function(){
        var tex=new window.THREE.Texture(img);
        tex.colorSpace=window.THREE.SRGBColorSpace;tex.anisotropy=4;tex.needsUpdate=true;
        resolve({tex:tex,w:img.naturalWidth||4,h:img.naturalHeight||3});
      };
      img.onerror=function(){resolve(null);};
      img.src=src;
    });
  }
  function buildPhotoObject(data,front,side,back){
    var THREE=window.THREE;
    var aspect=Math.min(2.2,Math.max(0.55,front.w/front.h));
    var W=3.0,H=W/aspect; if(H>2.7){H=2.7;W=H*aspect;}
    var depth=Math.max(0.12,Math.min(1.6,(data.depth||0.55)*W*0.55));
    function mat(t,repX){
      if(!t)return new THREE.MeshStandardMaterial({color:0x2a2118,roughness:0.7});
      var tx=t.tex.clone();tx.needsUpdate=true;tx.colorSpace=THREE.SRGBColorSpace;
      if(repX){tx.wrapS=THREE.RepeatWrapping;tx.repeat.x=repX;tx.offset.x=(1-repX)/2;}
      return new THREE.MeshStandardMaterial({map:tx,transparent:!!data.removeBg,alphaTest:data.removeBg?0.08:0,roughness:0.62,metalness:0.03,side:THREE.DoubleSide});
    }
    var sideMat=side?mat(side):mat(front,0.18);
    var edge=new THREE.MeshStandardMaterial({color:0x241c12,roughness:0.55,metalness:0.15});
    var gold=new THREE.MeshStandardMaterial({color:0xc9a45c,roughness:0.35,metalness:0.7});
    var group=new THREE.Group();
    var body=new THREE.Mesh(new THREE.BoxGeometry(W,H,depth),[sideMat,sideMat,edge,edge,mat(front),back?mat(back):mat(front)]);
    body.position.y=H/2+0.22;body.castShadow=true;body.receiveShadow=true;group.add(body);
    var frame=new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry),new THREE.LineBasicMaterial({color:0xc9a45c,transparent:true,opacity:0.55}));
    frame.position.copy(body.position);group.add(frame);
    [-W*0.38,W*0.38].forEach(function(x){
      var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.028,0.24,16),gold);
      leg.position.set(x,0.11,depth*0.28);leg.castShadow=true;group.add(leg);
      var leg2=leg.clone();leg2.position.z=-depth*0.28;group.add(leg2);
    });
    var shadow=new THREE.Mesh(new THREE.CircleGeometry(Math.max(W,depth)*0.62,48),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.28,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=0.012;shadow.scale.y=0.55;group.add(shadow);
    group.userData.photoBody=body;group.userData.photoFrame=frame;group.userData.photoW=W;
    return group;
  }
  function loadPhoto(data){
    var token=++loadToken;hideError();showLoading(true);
    if(!data||!data.photos||!data.photos.length){showError(t("err3dMissing"));return Promise.resolve(false);}
    return loadThree().then(function(){
      if(disposed||token!==loadToken)return false;
      setup();
      return Promise.all([photoTexture(data.photos[0]),data.photos[1]?photoTexture(data.photos[1]):null,data.photos[2]?photoTexture(data.photos[2]):null]);
    }).then(function(texs){
      if(disposed||token!==loadToken||!texs||!texs[0])return false;
      clearModel();photoState={data:JSON.parse(JSON.stringify(data)),texs:texs};
      frameModel(buildPhotoObject(photoState.data,texs[0],texs[1],texs[2]));
      showLoading(false);return true;
    }).catch(function(err){if(!disposed&&token===loadToken)showError((err&&err.message)||t("err3dGeneric"));return false;});
  }
  function setPhotoDepth(v){
    if(!photoState||!modelWrap)return;
    photoState.data.depth=v;
    var old=modelWrap;scene.remove(old);disposeObject(old);modelWrap=null;
    frameModel(buildPhotoObject(photoState.data,photoState.texs[0],photoState.texs[1],photoState.texs[2]));
  }
  var viewer={
    loadBlob:loadBlob,
    loadPhoto:loadPhoto,
    setPhotoDepth:setPhotoDepth,
    showError:showError,
    setBackdrop:setBackdrop,
    resetView:resetView,
    setAutoRotate:function(on){
      autoRotate=!!on;
      if(controls)controls.autoRotate=autoRotate;
    },
    isAutoRotate:function(){return autoRotate;},
    resize:function(){if(viewer._resize)viewer._resize();},
    dispose:function(){
      disposed=true;loadToken++;
      if(raf)cancelAnimationFrame(raf);
      if(resizeObs)resizeObs.disconnect();
      if(viewer._resize)window.removeEventListener("resize",viewer._resize);
      if(controls)controls.dispose();
      if(scene&&modelWrap){scene.remove(modelWrap);disposeObject(modelWrap);modelWrap=null;}
      if(pedestal)disposeObject(pedestal);
      if(envRT)envRT.dispose();
      if(renderer){
        renderer.dispose();
        if(renderer.forceContextLoss)renderer.forceContextLoss();
        if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);
        renderer=null;
      }
    }
  };
  setBackdrop(opts.backdrop||"Living");
  return viewer;
}

/* ----- Website 3D viewer modal ----- */
var viewerOverlay=aqiqEl("viewer3d");
var mainViewer=null,viewerMeta=null,viewerTitle="",viewerBackdrop="Living";
function updateViewerToolbar(){
  document.querySelectorAll("[data-backdrop]").forEach(function(b){
    var on=b.dataset.backdrop===viewerBackdrop;
    b.classList.toggle("active",on);
    b.setAttribute("aria-pressed",String(on));
  });
  var autoBtn=aqiqEl("v3dAuto");
  var on=mainViewer?mainViewer.isAutoRotate():!REDUCED;
  autoBtn.classList.toggle("active",on);
  autoBtn.setAttribute("aria-pressed",String(on));
  autoBtn.querySelector("span").textContent=t("autoRotate")+(on?" ✓":"");
  aqiqEl("v3dTitle").textContent=viewerTitle;
  aqiqEl("v3dMeta").textContent=(viewerMeta?modelMetaText(viewerMeta)+" · ":"")+t("viewerHint");
  aqiqEl("closeViewer3d").setAttribute("aria-label",t("closeViewer"));
  viewerOverlay.setAttribute("aria-label",t("viewerEyebrow")+": "+viewerTitle);
}
function openViewer3D(title,model,blob,room){
  viewerTitle=title||t("viewerEyebrow");
  viewerMeta=model||null;
  viewerBackdrop=backdropForRoom(room);
  rememberFocus("viewer",viewerOverlay);
  viewerOverlay.classList.add("open");
  viewerOverlay.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  if(mainViewer)mainViewer.dispose();
  mainViewer=createViewer3D({
    host:aqiqEl("v3dHost"),
    backdropImg:aqiqEl("v3dBackdrop"),
    loadingEl:aqiqEl("v3dLoading"),
    errorEl:aqiqEl("v3dError"),
    errorMsgEl:aqiqEl("v3dErrMsg"),
    backdrop:viewerBackdrop,
    autoRotate:!REDUCED,
    onAutoRotateChange:function(){updateViewerToolbar();}
  });
  updateViewerToolbar();
  aqiqEl("closeViewer3d").focus();
  return mainViewer.loadBlob(blob,model);
}
function closeViewer3D(){
  viewerOverlay.classList.remove("open");
  viewerOverlay.setAttribute("aria-hidden","true");
  if(mainViewer){mainViewer.dispose();mainViewer=null;}
  if(!aqiqEl("dashOverlay").classList.contains("open")&&
     !aqiqEl("lightbox").classList.contains("open")){
    document.body.style.overflow="";
  }
  restoreFocus("viewer");
}
function openViewerPhoto3D(title,data,room){
  viewerTitle=title||t("viewerEyebrow");viewerMeta={format:"PHOTO 3D",size:0};viewerBackdrop=backdropForRoom(room);
  rememberFocus("viewer",viewerOverlay);
  viewerOverlay.classList.add("open");viewerOverlay.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  if(mainViewer)mainViewer.dispose();
  mainViewer=createViewer3D({host:aqiqEl("v3dHost"),backdropImg:aqiqEl("v3dBackdrop"),loadingEl:aqiqEl("v3dLoading"),errorEl:aqiqEl("v3dError"),errorMsgEl:aqiqEl("v3dErrMsg"),backdrop:viewerBackdrop,autoRotate:!REDUCED,onAutoRotateChange:function(){updateViewerToolbar();}});
  updateViewerToolbar();aqiqEl("closeViewer3d").focus();
  return mainViewer.loadPhoto(data);
}
function openViewerForItem(kind,id){
  var item=kind==="design"?designById(id):byId[id];
  if(!item||!hasAny3d(item))return;
  var title=kind==="design"?designTitleOf(item):item.name;
  var room=kind==="design"?item.room:item.category;
  if(hasModel3d(item)){getModelBlob(item.model3d).then(function(blob){
    if(blob)openViewer3D(title,item.model3d,blob,room);
    else if(hasPhoto3d(item))openViewerPhoto3D(title,item.photo3d,room);
    else openViewer3D(title,item.model3d,blob,room);
  });}
  else openViewerPhoto3D(title,item.photo3d,room);
}
aqiqEl("closeViewer3d").addEventListener("click",closeViewer3D);
viewerOverlay.addEventListener("click",function(e){if(e.target===viewerOverlay)closeViewer3D();});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&viewerOverlay.classList.contains("open"))closeViewer3D();
});
document.querySelectorAll("[data-backdrop]").forEach(function(b){
  b.addEventListener("click",function(){
    viewerBackdrop=b.dataset.backdrop;
    if(mainViewer)mainViewer.setBackdrop(viewerBackdrop);
    updateViewerToolbar();
  });
});
aqiqEl("v3dAuto").addEventListener("click",function(){
  if(mainViewer)mainViewer.setAutoRotate(!mainViewer.isAutoRotate());
  updateViewerToolbar();
});
aqiqEl("v3dReset").addEventListener("click",function(){
  if(mainViewer)mainViewer.resetView();
});
aqiqEl("v3dFull").addEventListener("click",function(){
  var stage=aqiqEl("v3dStage");
  try{
    if(document.fullscreenElement)document.exitFullscreen();
    else if(stage.requestFullscreen)stage.requestFullscreen();
    else toast(t("errFullscreen"));
  }catch(e){toast(t("errFullscreen"));}
});
document.addEventListener("fullscreenchange",function(){
  if(mainViewer)setTimeout(function(){mainViewer.resize();},80);
});
document.addEventListener("click",function(e){
  var d=e.target.closest("[data-view3d-design]");
  if(d){openViewerForItem("design",d.dataset.view3dDesign);return;}
  var p=e.target.closest("[data-view3d-product]");
  if(p)openViewerForItem("product",p.dataset.view3dProduct);
});
aqiqEl("mView3d").addEventListener("click",function(){
  if(modalId)openViewerForItem("product",modalId);
});
aqiqEl("lbView3d").addEventListener("click",function(){
  if(lbDesign)openViewerForItem("design",lbDesign.id);
});
function refreshViewerLang(){
  if(viewerOverlay.classList.contains("open"))updateViewerToolbar();
}

/* ----- Dashboard 3D upload + inline preview (design & product forms) ----- */
var MODEL_UI={
  design:{pending:null,viewer:null,previewActive:false,backdrop:"Living",pendingPhoto:null},
  product:{pending:null,viewer:null,previewActive:false,backdrop:"Living",pendingPhoto:null}
};
function modelEls(kind){
  var p=kind==="design"?"designModel":"productModel";
  return {
    box:aqiqEl(p+"Box"),
    input:aqiqEl(p+"File"),
    info:aqiqEl(p+"Info"),
    wrap:aqiqEl(p+"PreviewWrap"),
    host:aqiqEl(p+"Host"),
    backdrop:aqiqEl(p+"Backdrop"),
    loading:aqiqEl(p+"Loading"),
    error:aqiqEl(p+"Error"),
    errMsg:aqiqEl(p+"ErrMsg"),
    roomBtn:aqiqEl(p+"RoomBtn"),
    autoBtn:aqiqEl(p+"Auto"),
    resetBtn:aqiqEl(p+"Reset")
  };
}
function formRoomFor(kind){
  return kind==="design"
    ? aqiqEl("designRoom").value
    : aqiqEl("addCat").value;
}
function updateModelToolbar(kind){
  var ui=MODEL_UI[kind],els=modelEls(kind);
  if(els.roomBtn)els.roomBtn.textContent=t("backdrop")+": "+t(ui.backdrop.toLowerCase());
  if(els.autoBtn){
    var on=ui.viewer?ui.viewer.isAutoRotate():!REDUCED;
    els.autoBtn.classList.toggle("active",on);
    els.autoBtn.setAttribute("aria-pressed",String(on));
    els.autoBtn.textContent=t("autoRotate")+(on?" ✓":"");
  }
  if(els.resetBtn)els.resetBtn.textContent=t("resetView");
}
function renderPendingModel(kind){
  var ui=MODEL_UI[kind],els=modelEls(kind);
  if(!els.info)return;
  if(!ui.pending){
    els.info.hidden=true;els.info.innerHTML="";
    els.wrap.hidden=true;
    return;
  }
  var p=ui.pending;
  els.info.hidden=false;
  els.info.innerHTML=
    '<span class="model-file-name" dir="ltr">'+esc(p.name||"")+'</span>'+
    '<span class="model-file-meta">'+esc(modelMetaText(p))+'</span>'+
    '<span class="model-file-actions">'+
    (ui.previewActive?"":'<button class="ctrl-btn" type="button" data-model-preview="'+kind+'">'+esc(t("preview3d"))+'</button>')+
    '<button class="del-btn" type="button" data-model-remove="'+kind+'">'+esc(t("remove3d"))+'</button>'+
    '</span>';
  els.wrap.hidden=!ui.previewActive;
  updateModelToolbar(kind);
}
function disposeModelPreview(kind){
  var ui=MODEL_UI[kind];
  if(ui.viewer){ui.viewer.dispose();ui.viewer=null;}
  ui.previewActive=false;
}
function clearPendingModel(kind){
  var ui=MODEL_UI[kind],els=modelEls(kind);
  disposeModelPreview(kind);
  ui.pending=null;
  if(els.input)els.input.value="";
  renderPendingModel(kind);
}
function previewPendingModel(kind){
  var ui=MODEL_UI[kind],els=modelEls(kind);
  if(!ui.pending)return Promise.resolve(false);
  ui.backdrop=backdropForRoom(formRoomFor(kind));
  ui.previewActive=true;
  renderPendingModel(kind);
  if(ui.viewer)ui.viewer.dispose();
  ui.viewer=createViewer3D({
    host:els.host,backdropImg:els.backdrop,loadingEl:els.loading,
    errorEl:els.error,errorMsgEl:els.errMsg,backdrop:ui.backdrop,
    autoRotate:!REDUCED,
    onAutoRotateChange:function(){updateModelToolbar(kind);}
  });
  updateModelToolbar(kind);
  var blobPromise=ui.pending.file
    ? Promise.resolve(ui.pending.file)
    : getModelBlob(ui.pending);
  return blobPromise.then(function(blob){
    return ui.viewer?ui.viewer.loadBlob(blob,ui.pending):false;
  });
}
function handleModelFile(kind,file){
  if(!file)return;
  var errEl=aqiqEl(kind==="design"?"designErr":"addErr");
  var ext=modelExtOf(file.name);
  if(MODEL_FORMATS.indexOf(ext)===-1){
    if(errEl)errEl.textContent=t("err3dFormat");
    toast(t("err3dFormat"));
    return;
  }
  if(file.size>MODEL_MAX_BYTES){
    if(errEl)errEl.textContent=t("err3dTooLarge");
    toast(t("err3dTooLarge"));
    return;
  }
  if(errEl)errEl.textContent="";
  var ui=MODEL_UI[kind];
  ui.pending={file:file,name:file.name,format:ext,size:file.size,sessionOnly:file.size>MODEL_STORE_BYTES};
  previewPendingModel(kind).then(function(ok){
    if(ok)toast("<b>"+esc(file.name)+"</b> "+esc(t("modelAttached"))+" ✦");
  });
}
function setPendingExistingDesign(d){
  var ui=MODEL_UI.design;
  disposeModelPreview("design");
  ui.pending=hasModel3d(d)
    ? {existing:true,key:d.model3d.key,name:d.model3d.name,format:d.model3d.format,size:d.model3d.size,sessionOnly:!!d.model3d.sessionOnly}
    : null;
  ui.pendingPhoto=(d&&d.photo3d)?JSON.parse(JSON.stringify(d.photo3d)):null;
  var els=modelEls("design");
  if(els.input)els.input.value="";
  renderPendingModel("design");
}
["design","product"].forEach(function(kind){
  var els=modelEls(kind);
  if(!els.input)return;
  els.input.addEventListener("change",function(){
    handleModelFile(kind,this.files&&this.files[0]);
    this.value="";
  });
  ["dragenter","dragover"].forEach(function(ev){
    els.box.addEventListener(ev,function(e){e.preventDefault();els.box.classList.add("dragover");});
  });
  ["dragleave","drop"].forEach(function(ev){
    els.box.addEventListener(ev,function(e){e.preventDefault();els.box.classList.remove("dragover");});
  });
  els.box.addEventListener("drop",function(e){
    var files=e.dataTransfer&&e.dataTransfer.files;
    if(files&&files.length)handleModelFile(kind,files[0]);
  });
  els.info.addEventListener("click",function(e){
    if(e.target.closest("[data-model-remove]"))clearPendingModel(kind);
    else if(e.target.closest("[data-model-preview]"))previewPendingModel(kind);
  });
  els.roomBtn.addEventListener("click",function(){
    var ui=MODEL_UI[kind];
    var i=BACKDROP_ORDER.indexOf(ui.backdrop);
    ui.backdrop=BACKDROP_ORDER[(i+1)%BACKDROP_ORDER.length];
    if(ui.viewer)ui.viewer.setBackdrop(ui.backdrop);
    updateModelToolbar(kind);
  });
  els.autoBtn.addEventListener("click",function(){
    var ui=MODEL_UI[kind];
    if(ui.viewer)ui.viewer.setAutoRotate(!ui.viewer.isAutoRotate());
    updateModelToolbar(kind);
  });
  els.resetBtn.addEventListener("click",function(){
    var ui=MODEL_UI[kind];
    if(ui.viewer)ui.viewer.resetView();
  });
});
aqiqEl("designRoom").addEventListener("change",function(){
  var ui=MODEL_UI.design;
  ui.backdrop=backdropForRoom(this.value);
  if(ui.viewer)ui.viewer.setBackdrop(ui.backdrop);
  updateModelToolbar("design");
});
aqiqEl("addCat").addEventListener("change",function(){
  var ui=MODEL_UI.product;
  ui.backdrop=backdropForRoom(this.value);
  if(ui.viewer)ui.viewer.setBackdrop(ui.backdrop);
  updateModelToolbar("product");
});

/* Attach a 3D file to an existing product from the dashboard list */
var dash3dTargetId=null;
aqiqEl("dash3dFile").addEventListener("change",function(){
  var file=this.files&&this.files[0];
  this.value="";
  var p=dash3dTargetId?byId[dash3dTargetId]:null;
  dash3dTargetId=null;
  if(!file||!p)return;
  var ext=modelExtOf(file.name);
  if(MODEL_FORMATS.indexOf(ext)===-1){toast(t("err3dFormat"));return;}
  if(file.size>MODEL_MAX_BYTES){toast(t("err3dTooLarge"));return;}
  var old=p.model3d;
  storeModelFile("product-"+p.id,file).then(function(meta){
    p.model3d=meta;
    if(old&&old.key!==meta.key)deleteModelFile(old);
    saveProducts();refreshShop();renderDashboard();
    toast("<b>"+esc(p.name)+"</b> "+esc(t("modelAttached"))+" ✦");
    openViewer3D(p.name,meta,file,backdropForRoom(p.category));
  });
});


/* ---------- Designs & 3D renders gallery ---------- */
var DEFAULT_DESIGNS=[{"id": "project-snap-fitness-gym", "title": "Snap Fitness Gym", "titleAr": "صالة سناب فيتنس الرياضية", "room": "Commercial", "location": "Riyadh, Saudi Arabia", "summary": "Modern fitness center with state-of-the-art equipment · 1200 SQM · Riyadh, Saudi Arabia", "summaryAr": "مركز لياقة عصري بأحدث المعدات · 1200 SQM", "images": ["assets/imported/project-snap-fitness-gym.jpg"], "hidden": false, "imported": true, "custom": true}, {"id": "project-tunelife-studio", "title": "TuneLife Studio", "titleAr": "استوديو تيون لايف", "room": "Commercial", "location": "Riyadh, Saudi Arabia", "summary": "Creative studio space with acoustic optimization · 950 SQM · Riyadh, Saudi Arabia", "summaryAr": "مساحة استوديو إبداعية مع تحسين صوتي · 950 SQM", "images": ["assets/imported/project-tunelife-studio.jpg"], "hidden": false, "imported": true, "custom": true}, {"id": "project-luxury-duplex-apartment", "title": "Luxury Duplex Apartment", "titleAr": "شقة دوبلكس فاخرة", "room": "Residential", "location": "Al Khobar, Saudi Arabia", "summary": "Spacious residential design with premium finishes · 370 SQM · Al Khobar, Saudi Arabia", "summaryAr": "تصميم سكني واسع بتشطيبات فاخرة · 370 SQM", "images": ["assets/imported/project-luxury-duplex-apartment.jpg"], "hidden": false, "imported": true, "custom": true}, {"id": "project-modern-office-space", "title": "Modern Office Space", "titleAr": "مساحة مكتب عصرية", "room": "Commercial", "location": "Riyadh, Saudi Arabia", "summary": "Innovative workspace with collaborative zones · 800 SQM · Riyadh, Saudi Arabia", "summaryAr": "مساحة عمل مبتكرة بمناطق تعاون · 800 SQM", "images": ["assets/imported/project-modern-office-space.jpg"], "hidden": false, "imported": true, "custom": true}, {"id": "project-fine-dining-restaurant", "title": "Fine Dining Restaurant", "titleAr": "مطعم فاخر", "room": "Hospitality", "location": "Jeddah, Saudi Arabia", "summary": "Elegant restaurant with sophisticated ambiance · 650 SQM · Jeddah, Saudi Arabia", "summaryAr": "أجواء مطعم أنيقة وراقية · 650 SQM", "images": ["assets/imported/project-fine-dining-restaurant.jpg"], "hidden": false, "imported": true, "custom": true}, {"id": "project-contemporary-villa", "title": "Contemporary Villa", "titleAr": "فيلا عصرية", "room": "Residential", "location": "Riyadh, Saudi Arabia", "summary": "Luxury villa with modern architectural elements · 1200 SQM · Riyadh, Saudi Arabia", "summaryAr": "فيلا فاخرة بعناصر معمارية عصرية · 1200 SQM", "images": ["assets/imported/project-contemporary-villa.jpg"], "hidden": false, "imported": true, "custom": true}];
var DESIGNS=JSON.parse(JSON.stringify(DEFAULT_DESIGNS));
function saveDesigns(){try{localStorage.setItem("aqiq-designs-v1",JSON.stringify(DESIGNS));return true;}catch(e){return false;}}
(function loadDesigns(){try{var raw=localStorage.getItem("aqiq-designs-v1");if(!raw)return;var arr=JSON.parse(raw);
 if(Array.isArray(arr)&&arr.every(function(d){return d&&d.id&&d.title&&Array.isArray(d.images)&&d.images.length;}))DESIGNS=arr;}catch(e){}})();
function designById(id){for(var i=0;i<DESIGNS.length;i++)if(DESIGNS[i].id===id)return DESIGNS[i];return null;}
function roomName(r){return catLabelFor("designs",r||"living");}
function designTitleOf(d){return (LANG==="ar"&&d.titleAr)?d.titleAr:d.title;}
function designSummaryOf(d){return (LANG==="ar"&&d.summaryAr)?d.summaryAr:(d.summary||"");}
function renderCount(d){return d.images.length+" "+(d.images.length===1?t("render"):t("renders"));}
var designFilter="All";
function renderDesigns(){
  var grid=aqiqEl("designGrid");if(!grid)return;
  grid.setAttribute("aria-busy","false");
  var list=DESIGNS.filter(function(d){return !d.hidden&&(designFilter==="All"||slugCat(d.room)===designFilter);});
  aqiqEl("designResult").textContent=list.length+" "+(list.length===1?t("design"):t("designs"))+" · "+(designFilter==="All"?t("allDesigns"):roomName(designFilter));
  if(!list.length){grid.innerHTML='<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t("noDesignsTitle"))+'</span>'+esc(t("noDesignsText"))+'<br><button class="ctrl-btn empty-action" type="button" data-clear-designs>'+esc(t("viewAllDesigns"))+'</button></div>';return;}
  grid.innerHTML=list.map(function(d,i){
    return '<article class="design-card" data-reveal style="--d:'+((i%2)*130)+'ms">'+
    '<button class="ph" type="button" data-design-open="'+esc(d.id)+'" aria-label="'+esc(t("previewDesign"))+': '+esc(designTitleOf(d))+'">'+
    '<img src="'+esc(importedSrc(d.images[0]))+'" alt="'+esc(designTitleOf(d))+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i3">'+
    '<span class="room-badge">'+esc(roomName(d.room))+'</span>'+(hasAny3d(d)?'<span class="badge-3d">3D</span>':'')+'<span class="render-count">'+esc(renderCount(d))+'</span></button>'+
    '<div class="body"><h3>'+esc(designTitleOf(d))+'</h3>'+(designSummaryOf(d)?'<p>'+esc(designSummaryOf(d))+'</p>':'')+
    '<div class="foot"><button class="add-btn" type="button" data-design-open="'+esc(d.id)+'">'+esc(t("viewRenders"))+'</button>'+(hasAny3d(d)?'<button class="view3d-btn" type="button" data-view3d-design="'+esc(d.id)+'">'+esc(t("view3d"))+'</button>':'')+'</div></div></article>';
  }).join("");
  if(typeof observeReveals==="function")observeReveals(grid);
}
document.addEventListener("click",function(e){
  var c=e.target.closest?e.target.closest("[data-design-filter]"):null;if(!c)return;
  designFilter=c.dataset.designFilter==="All"?"All":slugCat(c.dataset.designFilter);
  renderFilterTabs();renderDesigns();
});
/* lightbox preview */
var lightbox=aqiqEl("lightbox"),lbDesign=null,lbIndex=0;
function renderLightbox(){
  if(!lbDesign)return;
  var d=lbDesign;
  lbIndex=((lbIndex%d.images.length)+d.images.length)%d.images.length;
  aqiqEl("lbRoom").textContent=roomName(d.room)+" · "+renderCount(d);
  aqiqEl("lbTitle").textContent=designTitleOf(d);
  aqiqEl("lbSummary").textContent=designSummaryOf(d);
  var img=aqiqEl("lbImg");
  img.src=importedSrc(d.images[lbIndex]);img.alt=designTitleOf(d)+" — "+(lbIndex+1)+" / "+d.images.length;
  img.onerror=function(){img.onerror=null;img.src=window.__AQIQ_ASSETS.i3;};
  aqiqEl("lbCount").textContent=(lbIndex+1)+" / "+d.images.length;
  var single=d.images.length<2;
  aqiqEl("lbPrev").hidden=single;
  aqiqEl("lbNext").hidden=single;
  aqiqEl("lbPrev").setAttribute("aria-label",t("prevRender"));
  aqiqEl("lbNext").setAttribute("aria-label",t("nextRender"));
  aqiqEl("closeLightbox").setAttribute("aria-label",t("closePreview"));
  aqiqEl("lbView3d").hidden=!hasAny3d(d);
  lightbox.setAttribute("aria-label",t("previewDesign")+": "+designTitleOf(d));
  aqiqEl("lbThumbs").innerHTML=d.images.map(function(src,i){
    return '<button class="lb-thumb'+(i===lbIndex?" active":"")+'" type="button" data-lb-thumb="'+i+'" aria-label="'+esc(t("previewDesign"))+' '+(i+1)+' / '+d.images.length+'" aria-current="'+(i===lbIndex)+'"><img src="'+esc(importedSrc(src))+'" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i3"></button>';
  }).join("");
}
function openDesign(id,index){
  var d=designById(id);if(!d)return;
  rememberFocus("lightbox",lightbox);
  lbDesign=d;lbIndex=index||0;renderLightbox();
  lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  aqiqEl("closeLightbox").focus();
}
function closeDesign(){
  var was=lightbox.classList.contains("open");
  lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");
  if(!aqiqEl("dashOverlay").classList.contains("open")&&!viewerOverlay.classList.contains("open"))document.body.style.overflow="";
  lbDesign=null;
  if(was)restoreFocus("lightbox");
}
document.addEventListener("click",function(e){
  var open=e.target.closest("[data-design-open]");
  if(open){openDesign(open.dataset.designOpen,0);return;}
  var thumb=e.target.closest("[data-lb-thumb]");
  if(thumb){lbIndex=+thumb.dataset.lbThumb;renderLightbox();}
});
aqiqEl("closeLightbox").addEventListener("click",closeDesign);
aqiqEl("lbPrev").addEventListener("click",function(){lbIndex--;renderLightbox();});
aqiqEl("lbNext").addEventListener("click",function(){lbIndex++;renderLightbox();});
lightbox.addEventListener("click",function(e){if(e.target===lightbox)closeDesign();});
document.addEventListener("keydown",function(e){
  if(!lightbox.classList.contains("open")||viewerOverlay.classList.contains("open"))return;
  var rtl=document.documentElement.dir==="rtl";
  if(e.key==="Escape")closeDesign();
  else if(e.key==="ArrowRight"){lbIndex+=rtl?-1:1;renderLightbox();}
  else if(e.key==="ArrowLeft"){lbIndex+=rtl?1:-1;renderLightbox();}
});
(function(){var startX=null,stage=aqiqEl("lbStage");
  stage.addEventListener("pointerdown",function(e){if(!e.target.closest("button"))startX=e.clientX;},{passive:true});
  stage.addEventListener("pointerup",function(e){
    if(startX===null)return;
    var dx=e.clientX-startX;startX=null;
    if(Math.abs(dx)>48){var rtl=document.documentElement.dir==="rtl";lbIndex+=((dx<0)!==rtl?1:-1);renderLightbox();}
  },{passive:true});
})();

/* ---------- Dashboard: upload / manage designs ---------- */
var editingDesignId=null,pendingImages=[],editingOriginal=null;
function commitDesigns(mutator){
  var snap=JSON.stringify(DESIGNS);
  mutator();
  if(!saveDesigns()){DESIGNS=JSON.parse(snap);return false;}
  renderDesigns();
  if(!aqiqEl("dashCard").hidden)renderDashboard();
  return true;
}
function renderDesignThumbs(){
  aqiqEl("designThumbs").innerHTML=pendingImages.map(function(src,i){
    return '<span class="up-thumb"><img src="'+esc(importedSrc(src))+'" alt=""><button type="button" data-thumb-remove="'+i+'" aria-label="'+esc(t("removeImage"))+'">✕</button></span>';
  }).join("");
}
aqiqEl("designThumbs").addEventListener("click",function(e){
  var b=e.target.closest("[data-thumb-remove]");if(!b)return;
  pendingImages.splice(+b.dataset.thumbRemove,1);renderDesignThumbs();
});
function readAsDataUrl(file){
  return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){resolve(r.result);};
    r.onerror=function(){reject(new Error(t("errImageType")));};
    r.readAsDataURL(file);
  });
}
function processImageFile(file){
  return new Promise(function(resolve,reject){
    if(!/^image\//.test(file.type||"")){reject(new Error(t("errImageType")));return;}
    if(file.size>15*1024*1024){reject(new Error(t("errImageSize")));return;}
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){
      try{
        var max=1600,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        var w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
        var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#14110c";ctx.fillRect(0,0,w,h);
        ctx.drawImage(img,0,0,w,h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg",0.82));
      }catch(err){
        URL.revokeObjectURL(url);
        if(file.size<2.5*1024*1024)readAsDataUrl(file).then(resolve,reject);
        else reject(new Error(t("errImageSize")));
      }
    };
    img.onerror=function(){
      URL.revokeObjectURL(url);
      if(file.size<2.5*1024*1024)readAsDataUrl(file).then(resolve,reject);
      else reject(new Error(t("errImageType")));
    };
    img.src=url;
  });
}
function handleDesignFiles(fileList){
  var files=Array.prototype.slice.call(fileList||[]);
  if(!files.length)return;
  var err=aqiqEl("designErr"),submit=aqiqEl("designSubmit");
  err.textContent="";
  if(pendingImages.length+files.length>12){err.textContent=t("errTooMany");return;}
  submit.disabled=true;submit.textContent=t("processingImages");
  var chain=Promise.resolve(),firstError=null;
  files.forEach(function(file){
    chain=chain.then(function(){return processImageFile(file);})
      .then(function(src){pendingImages.push(src);renderDesignThumbs();})
      .catch(function(e){if(!firstError)firstError=e;});
  });
  chain.then(function(){
    submit.disabled=false;updateDesignFormMode();
    if(firstError)err.textContent=firstError.message;
  });
}
aqiqEl("designFiles").addEventListener("change",function(){
  handleDesignFiles(this.files);this.value="";
});
(function(){var box=aqiqEl("uploadBox");
  ["dragenter","dragover"].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.add("dragover");});});
  ["dragleave","drop"].forEach(function(ev){box.addEventListener(ev,function(e){e.preventDefault();box.classList.remove("dragover");});});
  box.addEventListener("drop",function(e){handleDesignFiles(e.dataTransfer&&e.dataTransfer.files);});
})();
function updateDesignFormMode(){
  var editing=!!editingDesignId;
  aqiqEl("designFormTitle").textContent=editing?t("editDesign"):t("uploadDesign");
  var submit=aqiqEl("designSubmit");
  submit.textContent=editing?t("saveDesign"):t("publishDesign");
  submit.dataset.i18n=editing?"saveDesign":"publishDesign";
  aqiqEl("cancelEditBtn").hidden=!editing;
}
function resetDesignForm(){
  editingDesignId=null;editingOriginal=null;pendingImages=[];
  clearPendingModel("design");
  aqiqEl("designForm").reset();
  aqiqEl("designErr").textContent="";
  renderDesignThumbs();updateDesignFormMode();
}
aqiqEl("cancelEditBtn").addEventListener("click",resetDesignForm);
aqiqEl("designForm").addEventListener("submit",async function(e){
  e.preventDefault();
  var title=aqiqEl("designTitle").value.trim(),
      room=aqiqEl("designRoom").value,
      summary=aqiqEl("designSummary").value.trim(),
      hidden=aqiqEl("designStatus").value==="hidden",
      err=aqiqEl("designErr");
  var urls=aqiqEl("designUrls").value.split(/\s+/).map(function(u){return u.trim();})
    .filter(function(u){return /^https?:\/\//i.test(u);});
  var images=pendingImages.concat(urls);
  if(!title){err.textContent=t("errDesign");return;}
  var pendingModel=MODEL_UI.design.pending;
  if(!images.length&&!pendingModel){err.textContent=t("errDesignImages");return;}
  if(!images.length)images=[{Living:window.__AQIQ_ASSETS.i3,Bedroom:window.__AQIQ_ASSETS.i2,Kitchen:window.__AQIQ_ASSETS.i1,Office:window.__AQIQ_ASSETS.i8}[room]||window.__AQIQ_ASSETS.i3];
  if(images.length>12){err.textContent=t("errTooMany");return;}
  err.textContent="";
  await autoFillArabic([[title,aqiqEl("designTitleAr")],[summary,aqiqEl("designSummaryAr")]],this,false);
  var titleAr=aqiqEl("designTitleAr").value.trim(),summaryAr=aqiqEl("designSummaryAr").value.trim();
  var designBtn=aqiqEl("designSubmit");
  designBtn.disabled=true;designBtn.textContent=t("saving");
  var wasEditing=!!editingDesignId,savedTitle=title;
  var newDesignId="design-"+Date.now();
  var oldModel=wasEditing&&designById(editingDesignId)?designById(editingDesignId).model3d:null;
  var modelToSave=null;
  if(pendingModel&&pendingModel.file){
    modelToSave=await storeModelFile("design-"+(editingDesignId||newDesignId),pendingModel.file);
  }else if(pendingModel&&pendingModel.existing){
    modelToSave={key:pendingModel.key,name:pendingModel.name,format:pendingModel.format,size:pendingModel.size,sessionOnly:!!pendingModel.sessionOnly};
  }
  var ok=commitDesigns(function(){
    if(editingDesignId){
      var d=designById(editingDesignId);if(!d)return;
      d.title=title;d.titleAr=titleAr;d.room=room;d.summary=summary;d.summaryAr=summaryAr;d.images=images;d.hidden=hidden;d.model3d=modelToSave;if(MODEL_UI.design.pendingPhoto)d.photo3d=MODEL_UI.design.pendingPhoto;
    }else{
      DESIGNS.unshift({id:newDesignId,title:title,titleAr:titleAr,room:room,summary:summary,summaryAr:summaryAr,images:images,hidden:hidden,custom:true,model3d:modelToSave,photo3d:MODEL_UI.design.pendingPhoto||null});
    }
  });
  designBtn.disabled=false;
  if(!ok){updateDesignFormMode();err.textContent=t("errStorage");return;}
  if(oldModel&&(!modelToSave||oldModel.key!==modelToSave.key))deleteModelFile(oldModel);
  resetDesignForm();
  if(wasEditing)toast(t("updatedDesignToast"));
  else toast("<b>"+esc(savedTitle)+"</b> "+esc(hidden?t("savedHiddenToast"):t("addedDesignToast")));
});
function renderDesignList(){
  var box=aqiqEl("designList");if(!box)return;
  if(!DESIGNS.length){box.innerHTML='<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t("noDesignsTitle"))+'</span>'+esc(t("noDesignsText"))+'<br><button class="ctrl-btn empty-action" type="button" data-quick-action="upload">'+esc(t("uploadDesign"))+'</button></div>';return;}
  box.innerHTML=DESIGNS.map(function(d){
    return '<div class="dash-row'+(d.hidden?" is-hidden":"")+'">'+
    '<img src="'+esc(importedSrc(d.images[0]))+'" alt="'+esc(designTitleOf(d))+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i3">'+
    '<div><h4>'+esc(designTitleOf(d))+'</h4><p class="meta">'+esc(roomName(d.room))+' · '+esc(renderCount(d))+' · '+esc(d.hidden?t("hidden"):t("published"))+(hasModel3d(d)?' · 3D '+esc(modelMetaText(d.model3d)):'')+'</p></div>'+
    '<span class="row-actions">'+
    (hasAny3d(d)?'<button class="view3d-btn" type="button" data-view3d-design="'+esc(d.id)+'">'+esc(t("view3d"))+'</button>':'')+
    '<button class="ctrl-btn" type="button" data-design-preview="'+esc(d.id)+'">'+esc(t("preview"))+'</button>'+
    '<button class="ctrl-btn" type="button" data-design-edit="'+esc(d.id)+'">'+esc(t("edit"))+'</button>'+
    '<button class="pub-btn'+(d.hidden?"":" on")+'" type="button" data-design-pub="'+esc(d.id)+'" aria-pressed="'+String(!d.hidden)+'">'+esc(d.hidden?t("hidden"):t("published"))+'</button>'+
    '<button class="del-btn" type="button" data-design-delete="'+esc(d.id)+'">'+esc(t("delete"))+'</button>'+
    '</span></div>';
  }).join("");
}
aqiqEl("designList").addEventListener("click",function(e){
  var prev=e.target.closest("[data-design-preview]"),edit=e.target.closest("[data-design-edit]"),
      pub=e.target.closest("[data-design-pub]"),del=e.target.closest("[data-design-delete]");
  if(prev){openDesign(prev.dataset.designPreview,0);return;}
  if(edit){
    var d=designById(edit.dataset.designEdit);if(!d)return;
    editingDesignId=d.id;
    editingOriginal={title:d.title,summary:d.summary||""};
    aqiqEl("designTitle").value=d.title;
    populateCategorySelects();aqiqEl("designRoom").value=slugCat(d.room);
    aqiqEl("designTitleAr").value=d.titleAr||"";
    aqiqEl("designSummary").value=d.summary||"";
    aqiqEl("designSummaryAr").value=d.summaryAr||"";
    aqiqEl("designStatus").value=d.hidden?"hidden":"published";
    pendingImages=d.images.filter(function(src){return !/^https?:\/\//i.test(src);});
    aqiqEl("designUrls").value=d.images.filter(function(src){return /^https?:\/\//i.test(src);}).join("\n");
    aqiqEl("designErr").textContent="";
    setPendingExistingDesign(d);
    renderDesignThumbs();updateDesignFormMode();
    aqiqEl("designFormTitle").scrollIntoView({behavior:"smooth",block:"start"});
    aqiqEl("designTitle").focus();
    return;
  }
  if(pub){
    var id=pub.dataset.designPub;
    if(!commitDesigns(function(){var x=designById(id);if(x)x.hidden=!x.hidden;}))toast(t("errStorage"));
    else toast(t("savedToast"));
    return;
  }
  if(del){
    var delId=del.dataset.designDelete;
    if(lbDesign&&lbDesign.id===delId)closeDesign();
    if(editingDesignId===delId)resetDesignForm();
    var delModel=designById(delId)?designById(delId).model3d:null;
    if(!commitDesigns(function(){DESIGNS=DESIGNS.filter(function(x){return x.id!==delId;});}))toast(t("errStorage"));
    else{deleteModelFile(delModel);toast(t("deletedDesignToast"));}
  }
});
aqiqEl("resetDesignsBtn").addEventListener("click",function(){
  if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetDesignsConfirm");return;}
  delete this.dataset.armed;this.textContent=t("resetDesigns");
  resetDesignForm();
  var oldDesignModels=DESIGNS.map(function(d){return d.model3d;});
  if(commitDesigns(function(){DESIGNS=JSON.parse(JSON.stringify(DEFAULT_DESIGNS));})){
    oldDesignModels.forEach(deleteModelFile);
    toast(t("resetDesignsDoneToast"));
  }
});

/* ---------- Interior design inquiries ---------- */
var INQUIRIES=[];
function saveInquiries(){try{localStorage.setItem("aqiq-inquiries-v1",JSON.stringify(INQUIRIES));return true;}catch(e){return false;}}
(function loadInquiries(){try{var arr=JSON.parse(localStorage.getItem("aqiq-inquiries-v1")||"[]");
 if(Array.isArray(arr))INQUIRIES=arr.filter(function(q){return q&&q.id&&q.name;});}catch(e){}})();
function serviceName(v){return t({living:"svcLivingT",bedroom:"svcBedroomT",kitchen:"svcKitchenT",office:"svcOfficeT",full:"svcFullT",custom:"svcCustomT"}[v]||"svcLivingT");}
function budgetName(v){return t({b1:"budget1",b2:"budget2",b3:"budget3",b4:"budget4",b5:"budget5",b6:"budget6"}[v]||"budget6");}
function contactName(v){return t({whatsapp:"contactWhats",phone:"contactPhone",email:"contactEmail"}[v]||"contactWhats");}
function inquiryRoomName(v){return v==="FullHome"?t("roomFullHome"):v==="Other"?t("roomOther"):roomName(v);}
function statusName(v){return t({New:"statusNew",Contacted:"statusContacted",Quoted:"statusQuoted",Done:"statusDone"}[v]||"statusNew");}
document.querySelectorAll("[data-service]").forEach(function(b){
  b.addEventListener("click",function(){
    aqiqEl("inqService").value=b.dataset.service;
    aqiqEl("inquiryForm").hidden=false;
    aqiqEl("inqSuccess").hidden=true;
    aqiqEl("inquiry").scrollIntoView({behavior:"smooth"});
    setTimeout(function(){aqiqEl("inqName").focus();},500);
  });
});
aqiqEl("inquiryForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=aqiqEl("inqName").value.trim(),
      phone=aqiqEl("inqPhone").value.trim(),
      email=aqiqEl("inqEmail").value.trim(),
      service=aqiqEl("inqService").value,
      err=aqiqEl("inqErr");
  var inqFields={inqName:!!name,inqPhone:!!phone&&phone.replace(/\D/g,"").length>=7,inqService:!!service,inqEmail:!email||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)};
  Object.keys(inqFields).forEach(function(id){var el=aqiqEl(id);if(inqFields[id])el.removeAttribute("aria-invalid");else el.setAttribute("aria-invalid","true");});
  function inqFail(msg,id){err.textContent=msg;aqiqEl(id).focus();}
  if(!name){inqFail(t("inqErrRequired"),"inqName");return;}
  if(!phone||!service){inqFail(t("inqErrRequired"),!phone?"inqPhone":"inqService");return;}
  if(!inqFields.inqPhone){inqFail(t("inqErrPhone"),"inqPhone");return;}
  if(!inqFields.inqEmail){inqFail(t("inqErrEmail"),"inqEmail");return;}
  err.textContent="";
  var inqBtn=aqiqEl("inqSubmit");
  inqBtn.disabled=true;inqBtn.textContent=t("inqSending");
  var __inqRecord={name:name,phone:phone,email:email,service:service,room:aqiqEl("inqRoom").value,city:aqiqEl("inqCity").value.trim(),budget:aqiqEl("inqBudget").value,size:aqiqEl("inqSize").value.trim(),contact:aqiqEl("inqContact").value,message:aqiqEl("inqMessage").value.trim()};
  var __svcMap={living:"Living Room Design",bedroom:"Bedroom Design",kitchen:"Kitchen Design",office:"Office Design",full:"Full Home Design",custom:"Custom Furniture"};
  var __roomMap={Living:"Living Room",Bedroom:"Bedroom",Kitchen:"Kitchen",Office:"Office",FullHome:"Full Home",Other:"Other"};
  var __budMap={b1:"Under SAR 10,000",b2:"SAR 10,000 \u2013 25,000",b3:"SAR 25,000 \u2013 50,000",b4:"SAR 50,000 \u2013 100,000",b5:"Over SAR 100,000",b6:"Not sure yet"};
  var __conMap={whatsapp:"WhatsApp",phone:"Call",email:"Email"};
  var __fd=new FormData();__fd.append("name",name);__fd.append("phone",phone);__fd.append("email",email);__fd.append("service",__svcMap[service]||service);__fd.append("room_type",__roomMap[__inqRecord.room]||"");__fd.append("city",__inqRecord.city);__fd.append("budget",__budMap[__inqRecord.budget]||"");__fd.append("room_size",__inqRecord.size);__fd.append("contact_method",__conMap[__inqRecord.contact]||"WhatsApp");__fd.append("message",__inqRecord.message);__fd.append("website","");
  var __form=this;
  fetch("api/inquiries",{method:"POST",body:__fd}).then(function(r){
    if(r.ok){__finishInquiry(true);return;}
    if(r.status===404||r.status===405||r.status===501){__finishInquiry(false);return;}
    return r.json().catch(function(){return{};}).then(function(b){throw new Error(b.error||"request failed");});
  }).catch(function(e){
    if(e&&e.message&&e.message!=="request failed"&&!/fetch|network|load/i.test(e.message)){inqBtn.disabled=false;inqBtn.textContent=t("inqSend");err.textContent=e.message;return;}
    __finishInquiry(false);
  });
  function __finishInquiry(sentToServer){
  INQUIRIES.unshift({
    id:"inq-"+Date.now(),date:new Date().toISOString(),name:name,phone:phone,email:email,
    service:service,room:aqiqEl("inqRoom").value,
    city:aqiqEl("inqCity").value.trim(),
    budget:aqiqEl("inqBudget").value,
    size:aqiqEl("inqSize").value.trim(),
    contact:aqiqEl("inqContact").value,
    message:aqiqEl("inqMessage").value.trim(),status:"New"});
  inqBtn.disabled=false;inqBtn.textContent=t("inqSend");
  if(!saveInquiries()){INQUIRIES.shift();err.textContent=t("errStorage");return;}
  notifyAdminOfInquiry(INQUIRIES[0]);
  __form.reset();
  __form.hidden=true;
  var __succ=aqiqEl("inqSuccess");__succ.hidden=false;
  if(!sentToServer){var __p=__succ.querySelector("p");if(__p)__p.textContent=(typeof LANG!=="undefined"&&LANG==="ar")?"تم حفظ طلبك في هذا المتصفح (نسخة GitHub Pages التجريبية). للتواصل المباشر، استخدم واتساب أو الهاتف في قسم التواصل بالأسفل.":"Saved in this browser on the GitHub Pages preview. For a direct reply, please also message us on WhatsApp or call using the contact section below.";}
  if(!aqiqEl("dashCard").hidden)renderDashboard();
  }
  toast(t("inqToast"));
});
aqiqEl("inqAgain").addEventListener("click",function(){
  aqiqEl("inqSuccess").hidden=true;
  aqiqEl("inquiryForm").hidden=false;
  aqiqEl("inqName").focus();
});
function renderInquiries(){
  var badge=aqiqEl("inqBadge");
  var newCount=INQUIRIES.filter(function(q){return q.status==="New";}).length;
  if(badge){badge.textContent=newCount;badge.hidden=newCount===0;}
  var box=aqiqEl("inquiryList");if(!box)return;
  if(!INQUIRIES.length){
    box.innerHTML='<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t("inqEmptyTitle"))+'</span>'+esc(t("inqEmptyText"))+'</div>';
    return;
  }
  box.innerHTML=INQUIRIES.map(function(q){
    var when=new Date(q.date);
    var dateStr=isNaN(when)?"":when.toLocaleDateString(LANG==="ar"?"ar-SA":"en-GB",{day:"numeric",month:"short",year:"numeric"})+" · "+when.toLocaleTimeString(LANG==="ar"?"ar-SA":"en-GB",{hour:"numeric",minute:"2-digit"});
    var digits=String(q.phone||"").replace(/\D/g,"");
    var meta=[];
    meta.push('<span><b>'+esc(t("inqService").replace(" *",""))+':</b> '+esc(serviceName(q.service))+'</span>');
    meta.push('<span><b>'+esc(t("roomType"))+':</b> '+esc(inquiryRoomName(q.room))+'</span>');
    meta.push('<span><b>'+esc(t("inqBudget"))+':</b> '+esc(budgetName(q.budget))+'</span>');
    if(q.city)meta.push('<span><b>'+esc(t("inqCity"))+':</b> '+esc(q.city)+'</span>');
    if(q.size)meta.push('<span><b>'+esc(t("inqSize"))+':</b> '+esc(q.size)+'</span>');
    meta.push('<span><b>'+esc(t("inqPrefers"))+':</b> '+esc(contactName(q.contact))+'</span>');
    meta.push('<span dir="ltr"><a href="tel:'+esc(q.phone)+'">'+esc(q.phone)+'</a>'+(digits?' · <a href="https://wa.me/'+esc(digits)+'" target="_blank" rel="noopener">WhatsApp</a>':'')+'</span>');
    if(q.email)meta.push('<span dir="ltr"><a href="mailto:'+esc(q.email)+'">'+esc(q.email)+'</a></span>');
    var options=["New","Contacted","Quoted","Done"].map(function(st){
      return '<option value="'+st+'"'+(q.status===st?" selected":"")+'>'+esc(statusName(st))+'</option>';
    }).join("");
    return '<div class="inq-card"><div class="inq-top"><div><h4>'+esc(q.name)+'</h4><p class="inq-date">'+esc(dateStr)+'</p></div>'+
      '<span class="status-pill status-'+esc(String(q.status||"New").toLowerCase())+'">'+esc(statusName(q.status))+'</span></div>'+
      '<div class="inq-meta">'+meta.join("")+'</div>'+
      (q.message?'<p class="inq-msg">'+esc(q.message)+'</p>':'')+
      '<div class="inq-actions"><label style="display:flex;gap:10px;align-items:center;color:var(--muted);font-size:13px"><span>'+esc(t("status"))+'</span>'+
      '<select data-inq-status="'+esc(q.id)+'" aria-label="'+esc(t("status"))+' — '+esc(q.name)+'">'+options+'</select></label>'+
      '<button class="del-btn" type="button" data-inq-delete="'+esc(q.id)+'">'+esc(t("delete"))+'</button></div></div>';
  }).join("");
}
aqiqEl("inquiryList").addEventListener("change",function(e){
  var sel=e.target.closest("[data-inq-status]");if(!sel)return;
  for(var i=0;i<INQUIRIES.length;i++)if(INQUIRIES[i].id===sel.dataset.inqStatus)INQUIRIES[i].status=sel.value;
  saveInquiries();renderInquiries();
  if(!aqiqEl("dashCard").hidden)renderDashboardStats();
  toast(t("inqStatusSaved"));
});
aqiqEl("inquiryList").addEventListener("click",function(e){
  var del=e.target.closest("[data-inq-delete]");if(!del)return;
  INQUIRIES=INQUIRIES.filter(function(q){return q.id!==del.dataset.inqDelete;});
  saveInquiries();renderInquiries();
  if(!aqiqEl("dashCard").hidden)renderDashboardStats();
  toast(t("inqDeleted"));
});
/* dashboard tab switching lives in the employee/mail module (switchDashTab) */

/* ---------- Modern motion: reveal, parallax ---------- */
var REDUCED=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var revealIO=null;
function observeReveals(scope){
  if(!revealIO||REDUCED){(scope||document).querySelectorAll("[data-reveal]").forEach(function(el){el.classList.add("in-view","revealed");});return;}
  (scope||document).querySelectorAll("[data-reveal]:not(.in-view)").forEach(function(el){revealIO.observe(el);});
}
(function motion(){
  document.documentElement.classList.add("anim");
  /* scroll reveal */
  if(!REDUCED&&"IntersectionObserver" in window){
    revealIO=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        var el=en.target;revealIO.unobserve(el);el.classList.add("in-view");
        var d=parseInt((el.style.getPropertyValue("--d")||"0"),10)||0;
        setTimeout(function(){el.classList.add("revealed");},1000+d);
      });
    },{threshold:.1,rootMargin:"0px 0px 25% 0px"});
    observeReveals(document);
    document.addEventListener("focusin",function(e){var el=e.target.closest&&e.target.closest("[data-reveal]");
      if(el&&!el.classList.contains("in-view")){el.classList.add("in-view","revealed");revealIO.unobserve(el);}});
  }else{
    document.querySelectorAll("[data-reveal]").forEach(function(el){el.classList.add("in-view","revealed");});
  }
  /* hero stat counters */
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target=+el.dataset.count;
    if(REDUCED){el.textContent=String(target).padStart(2,"0");return;}
    var t0=null;
    function tick(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1500);var e=1-Math.pow(1-k,3);
      el.textContent=String(Math.round(target*e)).padStart(2,"0");
      if(k<1)requestAnimationFrame(tick);}
    requestAnimationFrame(tick);
  });
  /* header, scroll progress, parallax */
  var header=document.querySelector("header"),bar=aqiqEl("scrollProgress"),
      storyImg=document.querySelector(".parallax-img"),ticking=false;
  function onScroll(){
    var y=window.scrollY||0;
    if(header){var _hero=document.getElementById("hero");header.classList.toggle("scrolled",_hero?y>_hero.offsetHeight-window.innerHeight*.55:y>24);}
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform="scaleX("+(max>0?Math.min(1,y/max):0)+")";
    if(!REDUCED){
      if(storyImg){var r=storyImg.parentElement.getBoundingClientRect();
        if(r.bottom>0&&r.top<window.innerHeight){
          var off=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
          storyImg.style.transform="scale(1.12) translateY("+(off*-26)+"px)";}}
    }
    ticking=false;
  }
  window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  window.addEventListener("resize",onScroll);onScroll();
})();


/* ---------- Animated homepage tour (dashboard-managed) ---------- */
Object.assign(I18N.en,{"tabTour":"Homepage Tour","secDescTour":"Animated homepage rooms, photos and headlines","tourScroll":"Scroll to explore","playTour":"Play the Tour","tourManage":"Homepage tour — animated rooms","tourManageText":"These room slides are the animated homepage. Add, edit, replace the photo, reorder, publish, hide or delete any slide. Write English — Arabic auto-translates on save if left empty (needs internet; please review).","tourRoom":"Room name (English) *","tourRoomAr":"Room name (Arabic, auto)","tourHeadline":"Headline (English) *","tourHeadlineAr":"Headline (Arabic, auto)","tourText":"Text (English)","tourTextAr":"Text (Arabic, auto)","tourImage":"Room photo","tourChooseImage":"Tap to upload / replace photo","tourImageHint":"JPG, PNG or WebP. It is resized for the website automatically. Leave empty to keep the current photo.","tourSave":"Save slide","tourRestore":"Restore default tour","tourErr":"Please add a room name and a headline.","tourSavedToast":"Tour slide saved — the homepage is updated ✦","tourDeletedToast":"Tour slide deleted ✦","tourRestoredToast":"Default tour restored ✦","tourReplace":"Replace photo","tourQuota":"That photo is too large to save in this browser. Please use a smaller image.","tourEmpty":"No tour slides yet. Add your first room above."});
Object.assign(I18N.ar,{"tabTour":"جولة الصفحة الرئيسية","secDescTour":"غرف وصور وعناوين الصفحة الرئيسية المتحركة","tourScroll":"مرّر للاستكشاف","playTour":"شغّل الجولة","tourManage":"جولة الصفحة الرئيسية — غرف متحركة","tourManageText":"شرائح الغرف هذه هي الصفحة الرئيسية المتحركة. أضف أو عدّل أو استبدل الصورة أو أعد الترتيب أو انشر أو أخفِ أو احذف أي شريحة. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة (تحتاج إنترنت؛ يرجى المراجعة).","tourRoom":"اسم الغرفة (بالإنجليزية) *","tourRoomAr":"اسم الغرفة (بالعربية، تلقائي)","tourHeadline":"العنوان (بالإنجليزية) *","tourHeadlineAr":"العنوان (بالعربية، تلقائي)","tourText":"النص (بالإنجليزية)","tourTextAr":"النص (بالعربية، تلقائي)","tourImage":"صورة الغرفة","tourChooseImage":"اضغط لرفع / استبدال الصورة","tourImageHint":"JPG أو PNG أو WebP. تُغيّر مقاسها تلقائياً للموقع. اتركها فارغة للاحتفاظ بالصورة الحالية.","tourSave":"حفظ الشريحة","tourRestore":"استعادة الجولة الافتراضية","tourErr":"يرجى إضافة اسم الغرفة والعنوان.","tourSavedToast":"تم حفظ شريحة الجولة — الصفحة الرئيسية محدّثة ✦","tourDeletedToast":"تم حذف شريحة الجولة ✦","tourRestoredToast":"تمت استعادة الجولة الافتراضية ✦","tourReplace":"استبدال الصورة","tourQuota":"هذه الصورة كبيرة جداً للحفظ في هذا المتصفح. يرجى استخدام صورة أصغر.","tourEmpty":"لا توجد شرائح جولة بعد. أضف أول غرفة من الأعلى."});
var DEFAULT_TOUR=[
 {id:"tour-arrival",room:"Arrival",roomAr:"الوصول",headline:"Make room for living.",headlineAr:"اصنع مساحة للحياة.",text:"Step inside. Scroll, and the camera glides from room to room — furniture composed like architecture, finished in charcoal and brushed gold.",textAr:"ادخل. مرّر، وستنزلق الكاميرا من غرفة إلى غرفة — أثاث مصمم كالعمارة، بتشطيب الفحم والذهب المصقول.",image:"i1",status:"published"},
 {id:"tour-entrance",room:"Entrance",roomAr:"المدخل",headline:"The Entrance",headlineAr:"المدخل",text:"A threshold with intent. Console, mirror, and one perfect place to land.",textAr:"عتبة مقصودة. كونسول ومرآة ومكان مثالي للوصول.",image:"i7",status:"published"},
 {id:"tour-living",room:"Living",roomAr:"المعيشة",headline:"The Living Room",headlineAr:"غرفة المعيشة",text:"Deep seats around honest timber, lit by a single arc of brushed brass.",textAr:"مقاعد عميقة حول خشب أصيل، يضيئها قوس واحد من النحاس المصقول.",image:"i3",status:"published"},
 {id:"tour-lounge",room:"Lounge",roomAr:"الاستراحة",headline:"The Lounge",headlineAr:"الاستراحة",text:"A quieter corner of the house — one chair, one lamp, nowhere else to be.",textAr:"ركن أهدأ في المنزل — كرسي واحد ومصباح واحد، ولا مكان آخر تذهب إليه.",image:"i6",status:"published"},
 {id:"tour-dining",room:"Dining",roomAr:"الطعام",headline:"The Dining Room",headlineAr:"غرفة الطعام",text:"Gather here. Glass on one side, good company on the other, hours that stretch.",textAr:"اجتمعوا هنا. زجاج من جهة، وصحبة طيبة من الأخرى، وساعات تمتد.",image:"i4",status:"published"},
 {id:"tour-kitchen",room:"Kitchen",roomAr:"المطبخ",headline:"The Kitchen",headlineAr:"المطبخ",text:"An island made for mornings — stone, timber stools, pendants in a row.",textAr:"جزيرة صُنعت للصباحات — حجر وكراسٍ خشبية ومصابيح معلّقة في صف.",image:"i5",status:"published"},
 {id:"tour-bedroom",room:"Bedroom",roomAr:"النوم",headline:"The Bedroom",headlineAr:"غرفة النوم",text:"Softened light, layered linen, and a bed that asks nothing of you.",textAr:"ضوء مخفف وبياضات متطبقة وسرير لا يطلب منك شيئاً.",image:"i9",status:"published"},
 {id:"tour-master",room:"Master Suite",roomAr:"الجناح الرئيسي",headline:"The Master Suite",headlineAr:"الجناح الرئيسي",text:"The private wing — generous proportions, hushed tones, hotel calm at home.",textAr:"الجناح الخاص — مساحات واسعة وألوان هادئة وهدوء الفنادق في منزلك.",image:"i2",status:"published"},
 {id:"tour-finale",room:"Finale",roomAr:"الختام",headline:"The Collection",headlineAr:"المجموعة",text:"Every room you walked through, distilled into pieces you can take home.",textAr:"كل غرفة مررت بها، مختصرة في قطع تأخذها إلى منزلك.",image:"i0",status:"published"}];
var TOUR=JSON.parse(JSON.stringify(DEFAULT_TOUR));
try{var _tr=JSON.parse(localStorage.getItem("aqiq-tour-v1")||"null");if(Array.isArray(_tr))TOUR=_tr.filter(function(s){return s&&s.id&&s.room&&s.headline;});}catch(e){}
/* Design migration: an old 4-slide slideshow saved in this browser must not replace the 9-room tour */
try{if(localStorage.getItem("aqiq-design-version")!==AQIQ_VERSION){
 if(TOUR.length&&TOUR.length<=4&&!TOUR.some(function(s){return /^data:/.test(s.image||"");})){
  TOUR=JSON.parse(JSON.stringify(DEFAULT_TOUR));try{localStorage.removeItem("aqiq-tour-v1");}catch(e){}}
 localStorage.setItem("aqiq-design-version",AQIQ_VERSION);
}}catch(e){}
function saveTour(){try{localStorage.setItem("aqiq-tour-v1",JSON.stringify(TOUR));return true;}catch(e){return false;}}
function tourSlides(){var p=TOUR.filter(function(s){return s.status!=="hidden";});return p.length?p:DEFAULT_TOUR;}
function tourImgSrc(s){if(!s||!s.image)return window.__AQIQ_ASSETS.i3;if(/^i\d+$/.test(s.image))return window.__AQIQ_ASSETS[s.image]||window.__AQIQ_ASSETS.i3;return importedSrc(s.image);}
function tourRoom(s){return LANG==="ar"&&s.roomAr?s.roomAr:s.room;}
function tourHeadline(s){return LANG==="ar"&&s.headlineAr?s.headlineAr:s.headline;}
function tourText(s){return LANG==="ar"&&s.textAr?s.textAr:(s.text||"");}
var slideIdx=0,tourPos=0,tourTween=null,slidePauses={user:true},tourMx=0,tourMy=0,tourScrollHoldUntil=0;
var SLIDE_MS=5150;
var ICON_PAUSE='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
var ICON_PLAY='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
function slideEls(){return document.querySelectorAll(".hero-slide");}
function slidePaused(){return REDUCED||Object.keys(slidePauses).length>0;}
function buildHeroTour(){
  var wrap=document.getElementById("heroSlides");if(!wrap)return;
  var slides=tourSlides();
  wrap.innerHTML=slides.map(function(s,i){
    return '<div class="hero-slide'+(i===0?" active":"")+'"'+(i===0?"":' aria-hidden="true"')+'><img src="'+esc(tourImgSrc(s))+'" alt="'+esc(tourHeadline(s))+'" '+(i===0?'fetchpriority="high"':'loading="lazy"')+' decoding="async"></div>';
  }).join("");
  var prog=document.getElementById("slideProgress");
  if(prog)prog.innerHTML=slides.map(function(s,i){
    return '<button class="slide-dot'+(i===0?" active":"")+'" type="button" data-slide="'+i+'" aria-label="'+esc(t("showRoom")+" "+(i+1)+" — "+tourRoom(s))+'"><span class="track"><span class="fill"></span></span></button>';
  }).join("");
  var hero=document.getElementById("hero");
  if(hero)hero.style.setProperty("--tour-segments",Math.max(0,slides.length-1));
  slideIdx=0;tourPos=0;
  paintTour();updateSlideCaption();
}
function paintTour(){
  var slides=tourSlides(),n=slides.length,els=slideEls();
  tourPos=Math.max(0,Math.min(n-1,tourPos));
  function sm(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);}
  var base=[1.06,1.06,1.06,1.08,1.42,1.58,1.06,1.06,1.04];
  var pans=[[-1,.3],[1,.2],[-1,-.2],[.6,-.4],[1,.3],[-.6,.2],[1,-.3],[-1,-.2],[0,-.4]];
  var pos=["50% 55%","50% 50%","50% 55%","50% 45%","14% 62%","52% 40%","50% 50%","50% 50%","50% 58%"];
  els.forEach(function(el,i){
    var d=tourPos-i;
    if(d<-1.02||d>1.02){el.style.opacity="0";return;}
    var op,factor,blur;
    if(REDUCED){op=i===Math.round(tourPos)?1:0;factor=1.02;blur=0;}
    else if(d<0){op=sm(1+d);factor=1.02-.13*d;blur=-d*7;el.style.zIndex=3;}
    else{op=1-sm(d);factor=1.02+.42*d*d;blur=d*9;el.style.zIndex=4;}
    el.style.opacity=op.toFixed(3);
    el.classList.toggle("active",i===Math.round(tourPos));
    if(i===Math.round(tourPos))el.removeAttribute("aria-hidden");else el.setAttribute("aria-hidden","true");
    var img=el.querySelector("img");
    if(img){
      var kb=REDUCED?0:.022*Math.sin(performance.now()*.0001+i*1.7);
      var pan=pans[i%pans.length],rtl=document.documentElement.dir==="rtl"?-1:1;
      var panX=REDUCED?0:(pan[0]*d*34-tourMx*15)*rtl;
      var panY=REDUCED?0:pan[1]*d*22-tourMy*10;
      img.style.objectPosition=pos[i%pos.length];
      img.style.transform="translate3d("+panX.toFixed(1)+"px,"+panY.toFixed(1)+"px,0) scale("+((base[i%base.length])*(factor+kb)).toFixed(4)+")";
      img.style.filter=blur>.15?"blur("+blur.toFixed(1)+"px) brightness(.92)":"";
    }
  });
  var idx=Math.round(tourPos);
  if(idx!==slideIdx){slideIdx=idx;updateSlideCaption();}
  document.querySelectorAll(".slide-dot").forEach(function(d,i){
    d.classList.toggle("active",i===idx);
    if(i===idx)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");
  });
  var hero=document.getElementById("hero");
  if(hero)hero.style.setProperty("--tour-progress",n>1?(tourPos/(n-1)).toFixed(4):"0");
  /* preview intro/caption behaviour */
  var intro=document.querySelector(".hero-inner .eyebrow"),title=document.getElementById("heroTitle"),lede=document.getElementById("heroLede"),ctas=document.querySelector(".hero-ctas");
  var introO=Math.max(0,Math.min(1,1-tourPos*2.4));
  [intro,title,lede,ctas].forEach(function(el){if(el){el.style.opacity=introO.toFixed(3);el.style.visibility=tourPos<.35?"visible":"hidden";el.style.transform="translate3d(0,"+((1-introO)*-46).toFixed(1)+"px,0)";}});
  var cap=document.getElementById("slideCaption");
  if(cap){
    var capO=Math.max(0,Math.min(1,1-Math.abs(tourPos-idx)*2.1));
    if(idx===0)capO*=sm((tourPos-.28)/.4);
    cap.style.opacity=capO.toFixed(3);
    cap.style.visibility=capO>.02?"visible":"hidden";
    cap.style.transform="translate3d(0,"+((1-capO)*34).toFixed(1)+"px,0)";
    cap.classList.toggle("live",capO>.75&&idx===n-1);
  }
  var cue=document.querySelector(".tour-scroll-cue");
  if(cue)cue.style.opacity=(tourPos>.25&&tourPos<n-1-.4)?"0":"1";
}
function updateSlideCaption(){
  if(DASH_PAGE||!document.getElementById("capKicker"))return;
  var slides=tourSlides(),s=slides[Math.min(slideIdx,slides.length-1)]||slides[0];
  if(!s)return;
  aqiqEl("capKicker").textContent="Nº "+String(slideIdx+1).padStart(2,"0")+" · "+tourRoom(s);var _rl=document.getElementById("roomLabel");if(_rl)_rl.textContent=tourRoom(s);var _rn=document.getElementById("roomNum");if(_rn)_rn.textContent="Nº "+String(slideIdx+1).padStart(2,"0");
  var _ch=tourHeadline(s),_cw=_ch.trim().split(/\s+/);aqiqEl("capTitle").innerHTML=_cw.length>1?esc(_cw.slice(0,-2).join(" "))+" <em>"+esc(_cw.slice(-2).join(" "))+"</em>":esc(_ch);
  aqiqEl("capText").textContent=tourText(s);
  var _h=tourHeadline(s),_w=_h.trim().split(/\s+/);
  aqiqEl("heroTitle").innerHTML=_w.length>1?esc(_w.slice(0,-1).join(" "))+" <em>"+esc(_w[_w.length-1])+"</em>":esc(_h);
  var _lede=document.getElementById("heroLede");if(_lede)_lede.textContent=tourText(s);
  aqiqEl("slideCount").textContent=String(slideIdx+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
  aqiqEl("hero").setAttribute("aria-label",t("slideshowLabel"));
  aqiqEl("slideProgress").setAttribute("aria-label",t("chooseRoom"));
  aqiqEl("slidePrev").setAttribute("aria-label",t("prevRoom"));
  aqiqEl("slideNext").setAttribute("aria-label",t("nextRoom"));
  slideEls().forEach(function(el,i){var img=el.querySelector("img");if(img&&slides[i])img.alt=tourHeadline(slides[i]);});
  document.querySelectorAll(".slide-dot").forEach(function(d,i){
    if(slides[i])d.setAttribute("aria-label",t("showRoom")+" "+(i+1)+" — "+tourRoom(slides[i]));});
  var userPaused=!!slidePauses.user,pb=aqiqEl("slidePause");
  pb.innerHTML=userPaused?ICON_PLAY:ICON_PAUSE;
  pb.setAttribute("aria-label",userPaused?t("playShow"):t("pauseShow"));
  pb.setAttribute("aria-pressed",String(userPaused));
  var cap=aqiqEl("slideCaption");
  if(cap&&!REDUCED){cap.classList.remove("swap");void cap.offsetWidth;cap.classList.add("swap");}
}
function goSlide(i){
  var n=tourSlides().length;if(!n)return;
  var target=((i%n)+n)%n;
  if(REDUCED){tourPos=target;slideIdx=target;paintTour();updateSlideCaption();return;}
  if(tourTween)cancelAnimationFrame(tourTween);
  var from=tourPos,start=null,dur=1100;
  /* wrap-around: jump near target so the flythrough stays short */
  if(Math.abs(target-from)>n/2)from=target>from?from+n:from-n;
  function step(ts){
    if(start===null)start=ts;
    var p=Math.min(1,(ts-start)/dur),e=1-Math.pow(1-p,3);
    tourPos=from+(target-from)*e;
    if(tourPos>=n)tourPos-=n;if(tourPos<0)tourPos+=n;
    paintTour();
    if(p<1)tourTween=requestAnimationFrame(step);
    else{tourTween=null;tourPos=target;paintTour();updateSlideCaption();}
  }
  tourTween=requestAnimationFrame(step);
}
var tourLastTs=null;
function tourTick(ts){
  requestAnimationFrame(tourTick);
  if(DASH_PAGE||slidePaused()||tourTween)return;
  if(Date.now()<tourScrollHoldUntil){tourLastTs=ts;return;}
  if(tourLastTs===null){tourLastTs=ts;return;}
  var dt=Math.min(100,ts-tourLastTs);tourLastTs=ts;
  var n=tourSlides().length;if(n<2)return;
  tourPos+=dt/SLIDE_MS;
  if(tourPos>=n-1+0.999){tourPos=0;}
  paintTour();
}
function setSlidePause(reason,on){
  if(on)slidePauses[reason]=true;else delete slidePauses[reason];
  tourLastTs=null;updateSlideCaption();
}
(function initTour(){
  if(DASH_PAGE)return;
  var hero=document.getElementById("hero");if(!hero)return;
  buildHeroTour();
  aqiqEl("slideNext").addEventListener("click",function(){goSlide(Math.round(tourPos)+1);});
  aqiqEl("slidePrev").addEventListener("click",function(){goSlide(Math.round(tourPos)-1);});
  document.getElementById("slideProgress").addEventListener("click",function(e){
    var d=e.target.closest("[data-slide]");if(d)goSlide(+d.dataset.slide);});
  aqiqEl("slidePause").addEventListener("click",function(){setSlidePause("user",!slidePauses.user);});
  var _pt=document.getElementById("playTourBtn");
  if(_pt)_pt.addEventListener("click",function(){setSlidePause("user",false);goSlide(Math.round(tourPos)+1);});
  hero.addEventListener("mouseenter",function(){setSlidePause("hover",true);});
  hero.addEventListener("mouseleave",function(){setSlidePause("hover",false);tourMx=0;tourMy=0;paintTour();});
  hero.addEventListener("focusin",function(){setSlidePause("focus",true);});
  hero.addEventListener("focusout",function(e){if(!hero.contains(e.relatedTarget))setSlidePause("focus",false);});
  hero.addEventListener("mousemove",function(e){
    if(REDUCED)return;
    var r=hero.getBoundingClientRect();
    tourMx=((e.clientX-r.left)/r.width-0.5)*2;tourMy=((e.clientY-r.top)/r.height-0.5)*2;
    paintTour();
  },{passive:true});
  document.addEventListener("visibilitychange",function(){setSlidePause("hidden",document.hidden);});
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(en){setSlidePause("offscreen",!en[0].isIntersecting);},{threshold:.08}).observe(hero);
  }
  hero.addEventListener("keydown",function(e){
    var rtl=document.documentElement.dir==="rtl";
    if(e.key==="ArrowRight")goSlide(Math.round(tourPos)+(rtl?-1:1));
    else if(e.key==="ArrowLeft")goSlide(Math.round(tourPos)+(rtl?1:-1));
  });
  var swipe=null;
  hero.addEventListener("pointerdown",function(e){
    if(e.target.closest("a,button")){swipe=null;return;}
    swipe={x:e.clientX,y:e.clientY};
  },{passive:true});
  hero.addEventListener("pointerup",function(e){
    if(swipe){
      var dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4){
        var rtl=document.documentElement.dir==="rtl";
        goSlide(Math.round(tourPos)+((dx<0)!==rtl?1:-1));
      }
      swipe=null;
    }
  },{passive:true});
  /* scroll-driven flythrough: scrolling through the tall hero moves the camera */
  var scrollTicking=false;
  function onTourScroll(){
    scrollTicking=false;
    var n=tourSlides().length;if(n<2)return;
    var stage=document.getElementById("heroStage");
    var track=hero.offsetHeight-(stage?stage.offsetHeight:window.innerHeight);
    if(track<=40)return;
    var top=hero.getBoundingClientRect().top+(window.scrollY||0);
    var y=(window.scrollY||0)-top;
    if(y<-4||y>track+4)return;
    if(tourTween)cancelAnimationFrame(tourTween),tourTween=null;
    tourPos=Math.max(0,Math.min(n-1,(y/track)*(n-1)));
    tourScrollHoldUntil=Date.now()+3500;
    paintTour();
  }
  window.addEventListener("scroll",function(){
    if(!scrollTicking){scrollTicking=true;requestAnimationFrame(onTourScroll);}
  },{passive:true});
  requestAnimationFrame(tourTick);
})();
/* ---------- Homepage tour dashboard manager ---------- */
var editingTourId=null,pendingTourImage="",tourReplaceId=null;
function renderTourAdmin(){
  var box=document.getElementById("tourAdminList");if(!box)return;
  box.innerHTML=TOUR.length?TOUR.map(function(s,i){
    return '<div class="dash-row tour-row"><img class="tour-row-thumb" src="'+esc(tourImgSrc(s))+'" alt="">'+
     '<div><h4>'+esc(tourRoom(s))+' — '+esc(tourHeadline(s))+'</h4><p class="meta">'+esc(s.status==="hidden"?t("faqHidden"):t("faqPublished"))+' · Nº '+String(i+1).padStart(2,"0")+'</p><p>'+esc(tourText(s))+'</p></div>'+
     '<span class="row-actions"><button class="ctrl-btn" type="button" data-tour-up="'+esc(s.id)+'" aria-label="'+esc(t("faqMoveUp"))+'" '+(i===0?"disabled":"")+'>↑</button>'+
     '<button class="ctrl-btn" type="button" data-tour-down="'+esc(s.id)+'" aria-label="'+esc(t("faqMoveDown"))+'" '+(i===TOUR.length-1?"disabled":"")+'>↓</button>'+
     '<button class="ctrl-btn" type="button" data-tour-replace="'+esc(s.id)+'">'+esc(t("tourReplace"))+'</button>'+
     '<button class="ctrl-btn" type="button" data-tour-toggle="'+esc(s.id)+'">'+esc(s.status==="hidden"?t("faqPublish"):t("faqHide"))+'</button>'+
     '<button class="ctrl-btn" type="button" data-tour-edit="'+esc(s.id)+'">Edit</button>'+
     '<button class="del-btn" type="button" data-tour-delete="'+esc(s.id)+'">'+esc(t("delete"))+'</button></span></div>';
  }).join(""):'<div class="empty"><span class="serif">'+esc(t("tourEmpty"))+'</span></div>';
}
function refreshTour(){
  if(!saveTour()){var e=document.getElementById("tourErr");if(e)e.textContent=t("tourQuota");return false;}
  renderTourAdmin();
  if(!DASH_PAGE)buildHeroTour();
  return true;
}
function shrinkTourImage(src){
  if(!src||src.length<420000)return Promise.resolve(src);
  return new Promise(function(resolve){
    var img=new Image();
    img.onload=function(){
      try{
        var max=1280,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        var c=document.createElement("canvas");
        c.width=Math.max(1,Math.round(img.naturalWidth*scale));
        c.height=Math.max(1,Math.round(img.naturalHeight*scale));
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        resolve(c.toDataURL("image/jpeg",0.76));
      }catch(e){resolve(src);}
    };
    img.onerror=function(){resolve(src);};
    img.src=src;
  });
}
function readTourFile(file){
  return processImageFile(file).then(shrinkTourImage);
}
(function initTourAdmin(){
  var form=document.getElementById("tourForm");if(!form)return;
  function setThumb(src){
    var w=document.getElementById("tourThumbPreview"),img=document.getElementById("tourThumbImg");
    if(src){img.src=src;w.hidden=false;}else{w.hidden=true;img.removeAttribute("src");}
  }
  function resetTourForm(){
    editingTourId=null;pendingTourImage="";form.reset();setThumb("");
    document.getElementById("tourCancel").hidden=true;
    document.getElementById("tourErr").textContent="";
  }
  document.getElementById("tourImageFile").addEventListener("change",function(){
    var f=this.files&&this.files[0];this.value="";if(!f)return;
    readTourFile(f).then(function(src){pendingTourImage=src;setThumb(src);})
      .catch(function(e){document.getElementById("tourErr").textContent=e.message;});
  });
  document.getElementById("tourReplaceFile").addEventListener("change",function(){
    var f=this.files&&this.files[0];this.value="";if(!f||!tourReplaceId)return;
    var id=tourReplaceId;tourReplaceId=null;
    readTourFile(f).then(function(src){
      var s=TOUR.filter(function(x){return x.id===id;})[0];if(!s)return;
      var old=s.image;s.image=src;
      if(!refreshTour()){s.image=old;saveTour();renderTourAdmin();return;}
      toast(t("tourSavedToast"));
    }).catch(function(e){document.getElementById("tourErr").textContent=e.message;});
  });
  form.addEventListener("submit",async function(e){
    e.preventDefault();
    var err=document.getElementById("tourErr");
    var room=document.getElementById("tourRoom").value.trim(),
        headline=document.getElementById("tourHeadline").value.trim(),
        text=document.getElementById("tourText").value.trim();
    if(!room||!headline){err.textContent=t("tourErr");return;}
    err.textContent="";
    await autoFillArabic([[room,document.getElementById("tourRoomAr")],
      [headline,document.getElementById("tourHeadlineAr")],
      [text,document.getElementById("tourTextAr")]],form,false);
    var data={room:room,roomAr:document.getElementById("tourRoomAr").value.trim(),
      headline:headline,headlineAr:document.getElementById("tourHeadlineAr").value.trim(),
      text:text,textAr:document.getElementById("tourTextAr").value.trim(),
      status:document.getElementById("tourStatus").value==="hidden"?"hidden":"published"};
    if(pendingTourImage)data.image=pendingTourImage;
    var backup=JSON.stringify(TOUR);
    if(editingTourId){
      var s=TOUR.filter(function(x){return x.id===editingTourId;})[0];
      if(s)Object.assign(s,data);
    }else{
      if(!data.image)data.image="i3";
      TOUR.push(Object.assign({id:"tour-"+Date.now()},data));
    }
    if(!refreshTour()){TOUR=JSON.parse(backup);renderTourAdmin();return;}
    resetTourForm();toast(t("tourSavedToast"));
  });
  document.getElementById("tourCancel").addEventListener("click",resetTourForm);
  document.getElementById("tourRestore").addEventListener("click",function(){
    TOUR=JSON.parse(JSON.stringify(DEFAULT_TOUR));
    if(refreshTour()){resetTourForm();toast(t("tourRestoredToast"));}
  });
  document.getElementById("tourAdminList").addEventListener("click",function(e){
    var up=e.target.closest("[data-tour-up]"),down=e.target.closest("[data-tour-down]"),
        tog=e.target.closest("[data-tour-toggle]"),ed=e.target.closest("[data-tour-edit]"),
        del=e.target.closest("[data-tour-delete]"),rep=e.target.closest("[data-tour-replace]");
    function find(id){return TOUR.filter(function(x){return x.id===id;})[0];}
    function move(id,dir){var i=TOUR.findIndex(function(x){return x.id===id;});var j=i+dir;
      if(i<0||j<0||j>=TOUR.length)return;var tmp=TOUR[i];TOUR[i]=TOUR[j];TOUR[j]=tmp;refreshTour();}
    if(up){move(up.dataset.tourUp,-1);return;}
    if(down){move(down.dataset.tourDown,1);return;}
    if(rep){tourReplaceId=rep.dataset.tourReplace;document.getElementById("tourReplaceFile").click();return;}
    if(tog){var s=find(tog.dataset.tourToggle);
      if(s){s.status=s.status==="hidden"?"published":"hidden";refreshTour();}return;}
    if(ed){var s2=find(ed.dataset.tourEdit);if(!s2)return;editingTourId=s2.id;pendingTourImage="";
      document.getElementById("tourRoom").value=s2.room;document.getElementById("tourRoomAr").value=s2.roomAr||"";
      document.getElementById("tourHeadline").value=s2.headline;document.getElementById("tourHeadlineAr").value=s2.headlineAr||"";
      document.getElementById("tourText").value=s2.text||"";document.getElementById("tourTextAr").value=s2.textAr||"";
      document.getElementById("tourStatus").value=s2.status==="hidden"?"hidden":"published";
      setThumb(tourImgSrc(s2));
      document.getElementById("tourCancel").hidden=false;
      form.scrollIntoView({behavior:REDUCED?"auto":"smooth"});return;}
    if(del){TOUR=TOUR.filter(function(x){return x.id!==del.dataset.tourDelete;});
      refreshTour();toast(t("tourDeletedToast"));}
  });
  renderTourAdmin();
})();


/* ---------- Theme & language toggles ---------- */
var SUN='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var MOON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>';
function applyTheme(theme,persist){
  THEME=theme==="light"?"light":"dark";
  document.documentElement.dataset.theme=THEME;
  if(persist){try{localStorage.setItem("aqiq-theme",THEME);}catch(e){}}
  var b=aqiqEl("themeBtn");
  b.innerHTML=(THEME==="dark"?SUN:MOON)+'<span class="hlabel">'+esc(THEME==="dark"?t("light"):t("dark"))+'</span>';
  b.setAttribute("aria-label",LANG==="ar"?(THEME==="dark"?"التبديل إلى الوضع الفاتح":"التبديل إلى الوضع الداكن"):(THEME==="dark"?"Switch to light theme":"Switch to dark theme"));
  b.setAttribute("aria-pressed",String(THEME==="light"));
}
function applyLang(lang,persist){
  LANG=lang==="ar"?"ar":"en";
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
  if(persist){try{localStorage.setItem("aqiq-lang",LANG);}catch(e){}}
  document.title=DASH_PAGE?(LANG==="ar"?"لوحة التحكم — عقيق للأثاث والتصميم":"Dashboard — AQIQ Furniture & Designs"):(LANG==="ar"?"عقيق للأثاث والتصميم — اصنع مساحة للحياة":"AQIQ Furniture & Designs — Make room for living");
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){el.innerHTML=t(el.dataset.i18nHtml);});
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",t(el.dataset.i18nAria));});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){el.placeholder=t(el.dataset.i18nPh);});
  var _ll=aqiqEl("langLabel");if(_ll)_ll.textContent=LANG==="ar"?"EN":"عربي";
  aqiqEl("langBtn").setAttribute("aria-label",LANG==="ar"?"Switch language to English":"التبديل إلى العربية");
  var metaDesc=document.querySelector('meta[name="description"]');
  if(metaDesc)metaDesc.setAttribute("content",LANG==="ar"?"عقيق للأثاث والتصميم — أثاث فاخر بالريال السعودي، وخدمات تصميم داخلي، وعروض وتصاميم ثلاثية الأبعاد لغرف المعيشة والنوم والمطبخ والمكتب.":"AQIQ Furniture & Designs — luxury furniture in Saudi Riyal (SAR), interior design services, 3D renders and true 3D previews for living rooms, bedrooms, kitchens and offices.");
  var ogLocale=document.querySelector('meta[property="og:locale"]');
  if(ogLocale)ogLocale.setAttribute("content",LANG==="ar"?"ar_SA":"en_US");
  aqiqEl("clearSearch").setAttribute("aria-label",t("clearSearch"));
  aqiqEl("backTop").setAttribute("aria-label",t("backTop"));
  aqiqEl("closeLegal").setAttribute("aria-label",t("close"));
  aqiqEl("dashOverlay").setAttribute("aria-label",t("dashboard"));
  if(typeof renderLegal==="function"&&aqiqEl("legalModal").classList.contains("open"))renderLegal(currentLegal);
  aqiqEl("search").setAttribute("aria-label",LANG==="ar"?"ابحث عن المنتجات":"Search products");
  aqiqEl("openBag").setAttribute("aria-label",LANG==="ar"?"افتح حقيبة التسوق":"Open shopping bag");
  if(aqiqEl("dashBtn"))aqiqEl("dashBtn").setAttribute("aria-label",LANG==="ar"?"دخول لوحة التحكم":"Dashboard login");
  applyTheme(THEME,false);
  if(typeof updateSlideCaption==="function")updateSlideCaption();
  buildMarquee();renderFilterTabs();populateCategorySelects();renderCategoryManager();renderOffers();renderReviews();renderOfferAdmin();renderReviewAdmin();renderFaqs();renderFaqAdmin();renderTourAdmin();if(!DASH_PAGE)buildHeroTour();renderGrid();renderCart();
  renderDesigns();renderInquiries();applyContact();
  refreshViewerLang();renderPendingModel("design");renderPendingModel("product");
  if(lbDesign)renderLightbox();
  updateDesignFormMode();
  if(modalId&&modal.classList.contains("open")&&byId[modalId])openModal(modalId);
  if(!aqiqEl("dashCard").hidden)renderDashboard();
  if(typeof DASH_SECTIONS!=="undefined"&&typeof dashRoute!=="undefined"&&dashRoute!=="home"){var _pt=document.getElementById("dashPageTitle");if(_pt)_pt.textContent=t(DASH_SECTIONS[dashRoute]);}
}
aqiqEl("themeBtn").addEventListener("click",function(){applyTheme(THEME==="dark"?"light":"dark",true);});
aqiqEl("langBtn").addEventListener("click",function(){applyLang(LANG==="en"?"ar":"en",true);});


/* ---------- Free employee accounts + built-in company mail (preview, browser-local) ---------- */
var EMPLOYEES=[],MAIL=[];
function saveEmployees(){try{localStorage.setItem("aqiq-employees-v1",JSON.stringify(EMPLOYEES));return true;}catch(e){return false;}}
function saveMail(){try{localStorage.setItem("aqiq-mail-v1",JSON.stringify(MAIL));return true;}catch(e){return false;}}
(function loadTeam(){
  try{var a=JSON.parse(localStorage.getItem("aqiq-employees-v1")||"[]");
    if(Array.isArray(a))EMPLOYEES=a.filter(function(e){return e&&e.id&&e.username&&e.name;});}catch(e){}
  try{var m=JSON.parse(localStorage.getItem("aqiq-mail-v1")||"[]");
    if(Array.isArray(m))MAIL=m.filter(function(x){return x&&x.id&&x.from&&Array.isArray(x.to);});}catch(e){}
})();
function allUsers(){
  var list=[],auth=getAuth();
  if(auth)list.push({username:auth.u,name:auth.u,role:"admin",active:true,mainAdmin:true});
  EMPLOYEES.forEach(function(e){list.push({username:e.username,name:e.name,role:e.role==="admin"?"admin":"employee",active:e.active!==false,id:e.id});});
  return list;
}
function findUser(username){
  var key=String(username||"").trim().toLowerCase();
  var list=allUsers();
  for(var i=0;i<list.length;i++)if(list[i].username.toLowerCase()===key)return list[i];
  return null;
}
function currentUser(){
  var s=getSession();if(!s)return null;
  var u=findUser(s);
  return (u&&u.active)?u:null;
}
function isAdminUser(){var u=currentUser();return !!(u&&u.role==="admin");}
function userLabel(username){
  if(username==="__admin__")return t("roleAdmin");
  var u=findUser(username);
  return u?u.name:username;
}
function pushMail(from,to,subject,body,attachments,kind){
  var msg={id:"mail-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),
    date:new Date().toISOString(),from:from,to:to.slice(),
    subject:subject||"",body:body||"",attachments:attachments||[],
    kind:kind||"mail",readBy:{},archivedBy:{},deletedBy:{},starredBy:{}};
  if(from&&from.username)msg.readBy[from.username]=true;
  MAIL.unshift(msg);
  if(!saveMail()){
    /* storage full: drop attachment contents, keep name/size, retry once */
    msg.attachments=msg.attachments.map(function(a){return {name:a.name,size:a.size,type:a.type};});
    if(!saveMail()){MAIL.shift();return null;}
  }
  return msg;
}
function seedWelcomeMail(user,isMainAdmin){
  pushMail({username:"aqiq",name:"AQIQ"},[user.username],
    t(isMainAdmin?"welcomeAdminSubject":"welcomeMailSubject"),
    t(isMainAdmin?"welcomeAdminBody":"welcomeMailBody"),[],"mail");
}
function notifyAdminOfInquiry(q){
  var auth=getAuth();
  var lines=[];
  lines.push(t("inqName").replace(" *","")+": "+q.name);
  lines.push(t("inqPhone").replace(" *","")+": "+q.phone);
  if(q.email)lines.push(t("cEmail")+": "+q.email);
  lines.push(t("inqService").replace(" *","")+": "+serviceName(q.service));
  lines.push(t("roomType")+": "+inquiryRoomName(q.room));
  lines.push(t("inqBudget")+": "+budgetName(q.budget));
  if(q.city)lines.push(t("inqCity")+": "+q.city);
  if(q.size)lines.push(t("inqSize")+": "+q.size);
  lines.push(t("inqPrefers")+": "+contactName(q.contact));
  if(q.message)lines.push("\n"+q.message);
  pushMail({username:"website",name:t("inqMailFrom")},
    [auth?auth.u:"__admin__"],
    t("inqMailSubject")+" — "+q.name,lines.join("\n"),[],"inquiry");
  updateMailBadge();
}
function isRecipient(m,me){
  if(!me)return false;
  if(m.to.indexOf(me.username)>=0)return true;
  if(me.role==="admin"&&m.to.indexOf("__admin__")>=0)return true;
  return false;
}
function mailInFolder(m,me,folder){
  if(!me||(m.deletedBy&&m.deletedBy[me.username]))return false;
  var archived=!!(m.archivedBy&&m.archivedBy[me.username]);
  if(folder==="starred")return !!(m.starredBy&&m.starredBy[me.username])&&(isRecipient(m,me)||m.from.username===me.username);
  if(folder==="archived")return archived&&(isRecipient(m,me)||m.from.username===me.username);
  if(folder==="sent")return m.from.username===me.username&&!archived;
  return isRecipient(m,me)&&!archived;
}
function folderMessages(me,folder,query){
  var q=String(query||"").trim().toLowerCase();
  return MAIL.filter(function(m){
    if(!mailInFolder(m,me,folder))return false;
    if(!q)return true;
    var hay=(m.subject+" "+m.body+" "+(m.from.name||"")+" "+m.from.username+" "+
      m.to.map(function(u){return userLabel(u)+" "+u;}).join(" ")).toLowerCase();
    return hay.indexOf(q)>=0;
  });
}
function unreadMailCount(me){
  if(!me)return 0;
  return MAIL.filter(function(m){
    return mailInFolder(m,me,"inbox")&&!(m.readBy&&m.readBy[me.username]);
  }).length;
}
function updateMailBadge(){
  var me=currentUser(),n=unreadMailCount(me);
  var badge=aqiqEl("mailBadge");
  if(badge){badge.textContent=n;badge.hidden=n===0;}
  return n;
}
function mailDateStr(iso,full){
  var d=new Date(iso);if(isNaN(d))return "";
  var loc=LANG==="ar"?"ar-SA":"en-GB";
  var today=new Date();
  if(!full&&d.toDateString()===today.toDateString())
    return d.toLocaleTimeString(loc,{hour:"numeric",minute:"2-digit"});
  return d.toLocaleDateString(loc,{day:"numeric",month:"short",year:full?"numeric":undefined})+
    (full?" · "+d.toLocaleTimeString(loc,{hour:"numeric",minute:"2-digit"}):"");
}
function fmtSize(bytes){
  bytes=+bytes||0;
  if(bytes<1024)return bytes+" B";
  if(bytes<1024*1024)return Math.round(bytes/102.4)/10+" KB";
  return Math.round(bytes/104857.6)/10+" MB";
}

var mailFolder="inbox",mailOpenId=null,mailQuery="";
function renderRecipients(checked){
  var me=currentUser(),box=aqiqEl("mailRecipients");
  if(!box||!me)return;
  checked=checked||[];
  var others=allUsers().filter(function(u){return u.active&&u.username!==me.username;});
  var html='<label class="recipient-chip all-chip"><input type="checkbox" id="mailAll"> '+
    esc(t("mailAll"))+' <span class="rrole">('+others.length+')</span></label>';
  html+=others.map(function(u){
    return '<label class="recipient-chip"><input type="checkbox" data-mail-to="'+esc(u.username)+'"'+
      (checked.indexOf(u.username)>=0?" checked":"")+'> '+esc(u.name)+
      ' <span class="rrole" dir="ltr">@'+esc(u.username)+'</span>'+
      ' <span class="rrole">'+esc(t(u.role==="admin"?"roleAdmin":"roleEmployee"))+'</span></label>';
  }).join("");
  box.innerHTML=html;
}
function openCompose(prefill){
  prefill=prefill||{};
  renderRecipients(prefill.to||[]);
  aqiqEl("mailSubject").value=prefill.subject||"";
  aqiqEl("mailBody").value=prefill.body||"";
  aqiqEl("mailFiles").value="";
  aqiqEl("mailErr").textContent="";
  aqiqEl("mailComposeForm").hidden=false;
  aqiqEl("mailLayout").hidden=true;
  document.querySelectorAll("[data-mail-folder]").forEach(function(b){b.classList.remove("active");b.setAttribute("aria-selected","false");});
  var cb=aqiqEl("mailComposeBtn");cb.classList.add("active");cb.setAttribute("aria-selected","true");
  setTimeout(function(){
    var f=aqiqEl(prefill.to&&prefill.to.length?"mailBody":"mailSubject");
    if(f)f.focus();
  },60);
}
function closeCompose(){
  aqiqEl("mailComposeForm").hidden=true;
  aqiqEl("mailLayout").hidden=false;
  var cb=aqiqEl("mailComposeBtn");cb.classList.remove("active");cb.setAttribute("aria-selected","false");
}
function renderMail(){
  var me=currentUser();
  updateMailBadge();
  var composeForm=aqiqEl("mailComposeForm");
  if(composeForm&&!composeForm.hidden){
    var checked=[];document.querySelectorAll("[data-mail-to]:checked").forEach(function(c){checked.push(c.dataset.mailTo);});
    var allWas=aqiqEl("mailAll");
    renderRecipients(checked);
    if(allWas&&allWas.checked){var allNow=aqiqEl("mailAll");if(allNow)allNow.checked=true;}
  }
  var list=aqiqEl("mailList"),
      detail=aqiqEl("mailDetail");
  if(!list||!detail)return;
  if(!me){list.innerHTML="";detail.hidden=true;return;}
  ["inbox","sent","starred","archived"].forEach(function(f){
    var btn=document.querySelector('[data-mail-folder="'+f+'"]');
    if(btn){var composeOpen=composeForm&&!composeForm.hidden;
      btn.classList.toggle("active",f===mailFolder&&!composeOpen);
      btn.setAttribute("aria-selected",String(f===mailFolder&&!composeOpen));}
    var c=aqiqEl("mailCount"+f.charAt(0).toUpperCase()+f.slice(1));
    if(c)c.textContent=f==="inbox"?unreadMailCount(me):folderMessages(me,f,"").length;
  });
  var open=mailOpenId?MAIL.filter(function(m){return m.id===mailOpenId;})[0]:null;
  if(open&&!mailInFolder(open,me,mailFolder)&&!mailInFolder(open,me,"archived")&&!mailInFolder(open,me,"starred"))open=null;
  if(open){
    list.hidden=true;detail.hidden=false;
    var read=!!(open.readBy&&open.readBy[me.username]);
    var archived=!!(open.archivedBy&&open.archivedBy[me.username]);
    var toNames=open.to.map(function(u){
      return esc(userLabel(u))+(u===me.username?" ("+esc(t("mailYou"))+")":"")+
        ' <span dir="ltr">@'+esc(u==="__admin__"?"admin":u)+"</span>";
    }).join(", ");
    var atts=(open.attachments||[]).map(function(a){
      var label='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" style="vertical-align:-2px"><path d="m21 12.5-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8L13 5a3.7 3.7 0 0 1 5.2 5.2l-8.2 8.2a1.8 1.8 0 0 1-2.6-2.6L15 8.2"/></svg> '+esc(a.name)+' <small>'+esc(fmtSize(a.size))+'</small>';
      return a.dataUrl
        ? '<a class="mail-att" href="'+a.dataUrl+'" download="'+esc(a.name)+'">'+label+' · '+esc(t("mailDownload"))+'</a>'
        : '<span class="mail-att">'+label+' <small>('+esc(t("mailAttachNameOnly"))+')</small></span>';
    }).join("");
    detail.innerHTML=
      '<button class="ctrl-btn" type="button" data-mail-back>'+esc(t("mailBack"))+'</button>'+
      (open.kind==="inquiry"?' <span class="kind-pill">'+esc(t("mailInquiryKind"))+'</span>':"")+
      '<h4>'+esc(open.subject||t("mailNoSubject"))+'</h4>'+
      '<div class="mail-meta">'+
      '<span><b>'+esc(t("mailFrom"))+':</b> '+esc(open.from.name||open.from.username)+
        ' <span dir="ltr">@'+esc(open.from.username)+'</span></span>'+
      '<span><b>'+esc(t("mailToLbl"))+':</b> '+toNames+'</span>'+
      '<span><b>'+esc(t("mailDate"))+':</b> '+esc(mailDateStr(open.date,true))+'</span></div>'+
      '<p class="mail-body">'+esc(open.body)+'</p>'+
      (atts?'<div class="mail-atts">'+atts+'</div>':"")+
      '<div class="mail-actions">'+
      (open.from.username!==me.username&&findUser(open.from.username)
        ? '<button class="btn btn-gold" type="button" data-mail-reply>'+esc(t("mailReply"))+'</button>':"")+
      '<button class="ctrl-btn" type="button" data-mail-star>'+((open.starredBy&&open.starredBy[me.username])?"★ ":"☆ ")+
        esc(t((open.starredBy&&open.starredBy[me.username])?"mailUnstar":"mailStar"))+'</button>'+
      '<button class="ctrl-btn" type="button" data-mail-forward>'+esc(t("mailForward"))+'</button>'+
      '<button class="ctrl-btn" type="button" data-mail-toggle-read>'+
        esc(t(read?"mailMarkUnread":"mailMarkRead"))+'</button>'+
      '<button class="ctrl-btn" type="button" data-mail-archive>'+
        esc(t(archived?"mailUnarchive":"mailArchive"))+'</button>'+
      '<button class="ctrl-btn" type="button" data-mail-delete>'+esc(t("delete"))+'</button>'+
      '</div>';
    return;
  }
  mailOpenId=null;
  detail.hidden=true;list.hidden=false;
  var msgs=folderMessages(me,mailFolder,mailQuery);
  if(!msgs.length){
    var key=mailQuery?"NoResults":mailFolder==="sent"?"EmptySent":mailFolder==="archived"?"EmptyArchived":mailFolder==="starred"?"EmptyStarred":"EmptyInbox";
    list.innerHTML='<div class="empty"><span class="empty-ic" aria-hidden="true">✉</span><span class="serif">'+
      esc(t("mail"+key+"Title"))+'</span>'+esc(t("mail"+key+"Text"))+'</div>';
    return;
  }
  list.innerHTML=msgs.map(function(m){
    var read=!!(m.readBy&&m.readBy[me.username]);
    var who=(mailFolder==="sent"||(mailFolder==="starred"&&m.from.username===me.username&&!isRecipient(m,me)))
      ? t("mailToLbl")+": "+m.to.map(userLabel).join(", ")
      : (m.from.name||m.from.username);
    var snip=String(m.body||"").replace(/\s+/g," ").slice(0,110);
    return '<button class="mail-row'+(read?"":" unread")+'" type="button" data-mail-open="'+esc(m.id)+'">'+
      '<span class="dot" aria-hidden="true"></span>'+
      '<span class="mail-star'+((m.starredBy&&m.starredBy[me.username])?" on":"")+'" data-mail-star-row="'+esc(m.id)+'" role="button" tabindex="-1" aria-label="'+esc(t((m.starredBy&&m.starredBy[me.username])?"mailUnstar":"mailStar"))+'">'+((m.starredBy&&m.starredBy[me.username])?"★":"☆")+'</span>'+
      '<span><span class="who-line">'+esc(who)+
      (m.kind==="inquiry"?' <span class="kind-pill">'+esc(t("mailInquiryKind"))+'</span>':"")+
      ((m.attachments||[]).length?' <span class="att-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" style="vertical-align:-2px"><path d="m21 12.5-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8L13 5a3.7 3.7 0 0 1 5.2 5.2l-8.2 8.2a1.8 1.8 0 0 1-2.6-2.6L15 8.2"/></svg></span>':"")+
      '</span><span class="subj" style="display:block">'+esc(m.subject||t("mailNoSubject"))+'</span>'+
      '<span class="snip">'+esc(snip)+'</span></span>'+
      '<span class="when">'+esc(mailDateStr(m.date,false))+'</span></button>';
  }).join("");
}
function renderEmployees(){
  var box=aqiqEl("empList");if(!box)return;
  var users=allUsers();
  var rows=users.map(function(u){
    var initial=esc((u.name||"?").trim().charAt(0).toUpperCase()||"?");
    var actions="";
    if(u.mainAdmin){
      actions='<span class="kind-pill">'+esc(t("empMainAdmin"))+'</span>';
    }else{
      actions='<button class="pub-btn'+(u.active?" on":"")+'" type="button" data-emp-toggle="'+esc(u.id)+'" aria-pressed="'+String(u.active)+'">'+
        esc(t(u.active?"empDeactivate":"empActivate"))+'</button>'+
        '<button class="del-btn" type="button" data-emp-delete="'+esc(u.id)+'">'+esc(t("delete"))+'</button>';
    }
    return '<div class="emp-row'+(u.active?"":" is-off")+'"><div class="emp-main">'+
      '<span class="emp-avatar" aria-hidden="true">'+initial+'</span>'+
      '<div><h4>'+esc(u.name)+'</h4><p class="meta"><span dir="ltr">@'+esc(u.username)+'</span> · '+
      esc(t(u.role==="admin"?"roleAdmin":"roleEmployee"))+' · '+
      '<span class="'+(u.active?"status-on":"")+'">'+esc(t(u.active?"empActive":"empInactive"))+'</span></p></div></div>'+
      '<div class="emp-actions">'+actions+'</div></div>';
  }).join("");
  if(!EMPLOYEES.length)
    rows+='<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+
      esc(t("empEmptyTitle"))+'</span>'+esc(t("empEmptyText"))+'</div>';
  box.innerHTML=rows;
}
function applyPermissions(){
  var me=currentUser(),admin=!!(me&&me.role==="admin");
  document.querySelectorAll("[data-admin-only]").forEach(function(el){el.hidden=!admin;});
  var role=aqiqEl("dashRole");
  if(role)role.textContent=me?t(me.role==="admin"?"roleAdmin":"roleEmployee"):"";
  updateMailBadge();
  if(me&&DASH_ADMIN_ONLY[dashRoute]&&!admin)switchDashTab("home",{replace:true});
}
var DASH_ADMIN_ONLY={tour:1,main:1,employees:1,content:1,categories:1,offers:1,reviews:1,faq:1,docs:1};
var DASH_SECTIONS={tour:"tabTour",main:"tabMain",categories:"tabCategories",offers:"tabOffers",reviews:"tabReviews",faq:"tabFaq",docs:"tabDocs",inquiries:"tabInquiries",mail:"tabMail",employees:"tabEmployees",content:"tabContent"};
var DASH_PANELS={tour:"dashTourPanel",main:"dashMainPanel",categories:"dashCategoriesPanel",offers:"dashOffersPanel",reviews:"dashReviewsPanel",faq:"dashFaqPanel",docs:"dashDocsPanel",inquiries:"dashInqPanel",mail:"dashMailPanel",employees:"dashEmployeesPanel",content:"dashContentPanel"};
var dashRoute="home";
function syncDashCardBadges(){
  [["revBadge","cardRevBadge"],["inqBadge","cardInqBadge"],["mailBadge","cardMailBadge"],["revBadge","sideRevBadge"],["inqBadge","sideInqBadge"],["mailBadge","sideMailBadge"]].forEach(function(pair){
    var a=document.getElementById(pair[0]),b=document.getElementById(pair[1]);
    if(a&&b){b.textContent=a.textContent;b.hidden=a.hidden;}
  });
}
function dashHashRoute(){
  var h=(window.location.hash||"").replace(/^#/,"").toLowerCase();
  return (h==="home"||DASH_SECTIONS[h])?h:"home";
}
function switchDashTab(which,opts){
  opts=opts||{};
  var me=currentUser();
  if(!me)return;
  if(which!=="home"&&!DASH_SECTIONS[which])which="home";
  if(DASH_ADMIN_ONLY[which]&&me.role!=="admin")which="home";
  dashRoute=which;
  document.querySelectorAll("[data-dash-tab]").forEach(function(x){
    var on=x.dataset.dashTab===which;
    x.classList.toggle("active",on);
    x.setAttribute("aria-selected",String(on));
  });
  document.querySelectorAll("[data-dash-nav]").forEach(function(x){
    var on=x.dataset.dashNav===which;
    x.classList.toggle("active",on);
    if(on)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current");
  });
  var home=document.getElementById("dashHome"),bar=document.getElementById("dashPageBar");
  if(home)home.hidden=which!=="home";
  if(bar)bar.hidden=which==="home";
  Object.keys(DASH_PANELS).forEach(function(k){aqiqEl(DASH_PANELS[k]).hidden=k!==which;});
  var title=document.getElementById("dashPageTitle");
  if(title)title.textContent=which==="home"?"":t(DASH_SECTIONS[which]);
  syncDashCardBadges();
  if(DASH_PAGE&&!opts.fromHash){
    var target="#"+which;
    if(window.location.hash!==target){
      if(opts.replace)history.replaceState(null,"",target);
      else history.pushState(null,"",target);
    }
  }
  if(which==="home"){renderDashboardStats();syncDashCardBadges();return;}
  if(which==="content"){renderSiteTextFields();fillContactForm();}
  if(which==="tour")renderTourAdmin();
  if(which==="categories")renderCategoryManager();
  if(which==="offers")renderOfferAdmin();
  if(which==="reviews")renderReviewAdmin();
  if(which==="faq")renderFaqAdmin();
  if(which==="docs"&&window.renderDocs)window.renderDocs();
  if(which==="inquiries")renderInquiries();
  if(which==="mail")renderMail();
  if(which==="employees")renderEmployees();
  syncDashCardBadges();
}
document.querySelectorAll("[data-dash-tab]").forEach(function(tab){
  tab.addEventListener("click",function(){switchDashTab(tab.dataset.dashTab);});
});
document.querySelectorAll("[data-dash-open]").forEach(function(card){
  card.addEventListener("click",function(){switchDashTab(card.dataset.dashOpen);window.scrollTo({top:0,behavior:REDUCED?"auto":"smooth"});});
});
var _dashBack=document.getElementById("dashBackBtn");
if(_dashBack)_dashBack.addEventListener("click",function(){switchDashTab("home");window.scrollTo({top:0,behavior:REDUCED?"auto":"smooth"});});
if(DASH_PAGE)window.addEventListener("hashchange",function(){
  if(currentUser())switchDashTab(dashHashRoute(),{fromHash:true});
});
setInterval(syncDashCardBadges,1500);
aqiqEl("mailComposeBtn").addEventListener("click",function(){openCompose();});
aqiqEl("mailCancelBtn").addEventListener("click",closeCompose);
aqiqEl("mailSearch").addEventListener("input",function(){
  mailQuery=this.value;mailOpenId=null;renderMail();
});
aqiqEl("dashMailPanel").addEventListener("click",function(e){
  var me=currentUser();if(!me)return;
  var folderBtn=e.target.closest("[data-mail-folder]");
  if(folderBtn){mailFolder=folderBtn.dataset.mailFolder;mailOpenId=null;closeCompose();renderMail();return;}
  var starRow=e.target.closest("[data-mail-star-row]");
  if(starRow){
    var sm=MAIL.filter(function(x){return x.id===starRow.dataset.mailStarRow;})[0];
    if(sm){sm.starredBy=sm.starredBy||{};
      if(sm.starredBy[me.username])delete sm.starredBy[me.username];
      else sm.starredBy[me.username]=true;
      saveMail();renderMail();}
    return;
  }
  var row=e.target.closest("[data-mail-open]");
  if(row){
    mailOpenId=row.dataset.mailOpen;
    var m=MAIL.filter(function(x){return x.id===mailOpenId;})[0];
    if(m&&isRecipient(m,me)){m.readBy=m.readBy||{};m.readBy[me.username]=true;saveMail();}
    renderMail();renderDashboardStats();return;
  }
  var open=mailOpenId?MAIL.filter(function(x){return x.id===mailOpenId;})[0]:null;
  if(e.target.closest("[data-mail-back]")){mailOpenId=null;renderMail();return;}
  if(!open)return;
  if(e.target.closest("[data-mail-reply]")){
    var subj=open.subject||"";
    if(subj.indexOf(t("mailRe"))!==0&&subj.indexOf("Re:")!==0)subj=t("mailRe")+subj;
    var quote="\n\n— "+(open.from.name||open.from.username)+" "+t("mailWrote")+" ("+mailDateStr(open.date,true)+"):\n"+
      String(open.body||"").split("\n").map(function(l){return "> "+l;}).join("\n");
    mailOpenId=null;
    openCompose({to:[open.from.username],subject:subj,body:quote});
    return;
  }
  if(e.target.closest("[data-mail-star]")){
    open.starredBy=open.starredBy||{};
    var wasStarred=!!open.starredBy[me.username];
    if(wasStarred)delete open.starredBy[me.username];
    else open.starredBy[me.username]=true;
    saveMail();renderMail();
    toast(t(wasStarred?"mailUnstarredToast":"mailStarredToast"));return;
  }
  if(e.target.closest("[data-mail-forward]")){
    var fsubj=open.subject||"";
    if(fsubj.indexOf(t("mailFwd"))!==0&&fsubj.indexOf("Fwd:")!==0)fsubj=t("mailFwd")+fsubj;
    var fbody="\n\n— "+t("mailForward")+" —\n"+t("mailFrom")+": "+(open.from.name||open.from.username)+
      "\n"+t("mailDate")+": "+mailDateStr(open.date,true)+"\n\n"+String(open.body||"");
    mailOpenId=null;
    openCompose({to:[],subject:fsubj,body:fbody});
    return;
  }
  if(e.target.closest("[data-mail-toggle-read]")){
    open.readBy=open.readBy||{};
    if(open.readBy[me.username])delete open.readBy[me.username];
    else open.readBy[me.username]=true;
    saveMail();renderMail();renderDashboardStats();return;
  }
  if(e.target.closest("[data-mail-archive]")){
    open.archivedBy=open.archivedBy||{};
    var wasArchived=!!open.archivedBy[me.username];
    if(wasArchived)delete open.archivedBy[me.username];
    else open.archivedBy[me.username]=true;
    saveMail();mailOpenId=null;renderMail();renderDashboardStats();
    toast(t(wasArchived?"mailUnarchivedToast":"mailArchivedToast"));return;
  }
  if(e.target.closest("[data-mail-delete]")){
    open.deletedBy=open.deletedBy||{};
    open.deletedBy[me.username]=true;
    saveMail();mailOpenId=null;renderMail();renderDashboardStats();
    toast(t("mailDeletedToast"));return;
  }
});
aqiqEl("mailComposeForm").addEventListener("submit",function(e){
  e.preventDefault();
  var me=currentUser();if(!me)return;
  var err=aqiqEl("mailErr");
  var allBox=aqiqEl("mailAll");
  var to=[];
  if(allBox&&allBox.checked){
    to=allUsers().filter(function(u){return u.active&&u.username!==me.username;})
      .map(function(u){return u.username;});
  }else{
    document.querySelectorAll("[data-mail-to]:checked").forEach(function(c){to.push(c.dataset.mailTo);});
  }
  var subject=aqiqEl("mailSubject").value.trim(),
      body=aqiqEl("mailBody").value.trim();
  if(!to.length){err.textContent=t("mailErrRecipients");return;}
  if(!subject&&!body){err.textContent=t("mailErrBody");return;}
  err.textContent="";
  var files=Array.prototype.slice.call(aqiqEl("mailFiles").files||[]);
  var sendBtn=aqiqEl("mailSendBtn");
  sendBtn.disabled=true;
  var reads=files.map(function(f){
    if(f.size>1024*1024)return Promise.resolve({name:f.name,size:f.size,type:f.type});
    return new Promise(function(resolve){
      var r=new FileReader();
      r.onload=function(){resolve({name:f.name,size:f.size,type:f.type,dataUrl:String(r.result||"")});};
      r.onerror=function(){resolve({name:f.name,size:f.size,type:f.type});};
      r.readAsDataURL(f);
    });
  });
  Promise.all(reads).then(function(atts){
    sendBtn.disabled=false;
    var msg=pushMail({username:me.username,name:me.name},to,subject,body,atts,"mail");
    if(!msg){err.textContent=t("errStorage");return;}
    closeCompose();
    mailFolder="sent";mailOpenId=null;mailQuery="";
    aqiqEl("mailSearch").value="";
    renderMail();renderDashboardStats();
    toast(t("mailSentToast"));
  });
});
aqiqEl("empForm").addEventListener("submit",function(e){
  e.preventDefault();
  if(!isAdminUser())return;
  var name=aqiqEl("empName").value.trim(),
      username=aqiqEl("empUsername").value.trim(),
      role=aqiqEl("empRole").value==="admin"?"admin":"employee",
      pass=aqiqEl("empPass").value,
      err=aqiqEl("empErr");
  if(!name||!username||!pass){err.textContent=t("empErrFill");return;}
  if(!/^[A-Za-z0-9._-]{2,32}$/.test(username)){err.textContent=t("empErrUsername");return;}
  if(findUser(username)){err.textContent=t("empErrTaken");return;}
  if(pass.length<4){err.textContent=t("errShort");return;}
  err.textContent="";
  var emp={id:"emp-"+Date.now(),name:name,username:username,role:role,
    h:hashPw(username+"::"+pass),active:true,created:new Date().toISOString()};
  EMPLOYEES.push(emp);
  if(!saveEmployees()){EMPLOYEES.pop();err.textContent=t("errStorage");return;}
  seedWelcomeMail(emp,false);
  this.reset();
  renderEmployees();renderDashboardStats();updateMailBadge();
  toast("<b>"+esc(name)+"</b> "+esc(t("empAddedToast")));
});
aqiqEl("empList").addEventListener("click",function(e){
  if(!isAdminUser())return;
  var tog=e.target.closest("[data-emp-toggle]"),del=e.target.closest("[data-emp-delete]");
  if(tog){
    var emp=EMPLOYEES.filter(function(x){return x.id===tog.dataset.empToggle;})[0];
    if(!emp)return;
    emp.active=emp.active===false?true:false;
    saveEmployees();renderEmployees();
    toast(t(emp.active?"empActivatedToast":"empDeactivatedToast"));
    return;
  }
  if(del){
    if(!del.dataset.armed){del.dataset.armed="1";del.textContent=t("empDeleteConfirm");return;}
    EMPLOYEES=EMPLOYEES.filter(function(x){return x.id!==del.dataset.empDelete;});
    saveEmployees();renderEmployees();renderDashboardStats();
    toast(t("empDeletedToast"));
  }
});

/* ---------- Dashboard login (preview, browser-only) ---------- */
function hashPw(str){var h1=0xdeadbeef,h2=0x41c6ce57;for(var i=0;i<str.length;i++){var ch=str.charCodeAt(i);
  h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0).toString(16)+(h1>>>0).toString(16);}
function getAuth(){try{return JSON.parse(localStorage.getItem("aqiq-auth")||"null");}catch(e){return null;}}
function getSession(){try{return localStorage.getItem("aqiq-session");}catch(e){return null;}}
function isLoggedIn(){return !!currentUser();}
var dashOverlay=aqiqEl("dashOverlay");
function pruneCart(){Object.keys(cart).forEach(function(id){if(!byId[id]||byId[id].hidden)delete cart[id];});}
function refreshShop(){rebuildById();pruneCart();renderGrid();renderCart();}
var lastDashUser=null;
function showDashView(){
  var me=currentUser(),logged=!!me,auth=getAuth();
  aqiqEl("loginCard").hidden=logged;
  aqiqEl("dashCard").hidden=!logged;
  aqiqEl("createBox").hidden=!!auth;
  aqiqEl("loginBox").hidden=!auth;
  if(logged){
    aqiqEl("dashWho").textContent=me.name;
    if(lastDashUser!==me.username){
      lastDashUser=me.username;
      mailFolder="inbox";mailOpenId=null;mailQuery="";
      var ms=aqiqEl("mailSearch");if(ms)ms.value="";
      closeCompose();
      switchDashTab(DASH_PAGE?dashHashRoute():(me.role==="admin"?"main":"mail"),{fromHash:true});
    }
    renderDashboard();
  }else{
    lastDashUser=null;
  }
}
function openDashboard(){if(!DASH_PAGE)rememberFocus("dashboard",dashOverlay);showDashView();dashOverlay.classList.add("open");dashOverlay.setAttribute("aria-hidden","false");if(!DASH_PAGE)document.body.style.overflow="hidden";
  var f=dashOverlay.querySelector(isLoggedIn()?"#closeDash":(getAuth()?"#loginUser":"#createUser"));if(f)setTimeout(function(){f.focus();},60);}
function closeDashboard(){if(DASH_PAGE){goShop("");return;}var was=dashOverlay.classList.contains("open");dashOverlay.classList.remove("open");dashOverlay.setAttribute("aria-hidden","true");if(!viewerOverlay.classList.contains("open")&&!aqiqEl("lightbox").classList.contains("open"))document.body.style.overflow="";if(was)restoreFocus("dashboard");}
/* Dashboard is a separate page: header button links to dashboard.html */
aqiqEl("closeLogin").addEventListener("click",closeDashboard);
aqiqEl("closeDash").addEventListener("click",closeDashboard);
dashOverlay.addEventListener("click",function(e){if(!DASH_PAGE&&e.target===dashOverlay)closeDashboard();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!DASH_PAGE&&!aqiqEl("lightbox").classList.contains("open")&&!viewerOverlay.classList.contains("open"))closeDashboard();});
aqiqEl("viewShopBtn").addEventListener("click",function(){if(DASH_PAGE){goShop("#collection");return;}closeDashboard();aqiqEl("collection").scrollIntoView({behavior:"smooth"});});
aqiqEl("viewGalleryBtn").addEventListener("click",function(){if(DASH_PAGE){goShop("#designs");return;}closeDashboard();aqiqEl("designs").scrollIntoView({behavior:"smooth"});});
aqiqEl("createForm").addEventListener("submit",function(e){e.preventDefault();
  var u=aqiqEl("createUser").value.trim(),p1=aqiqEl("createPass").value,p2=aqiqEl("createPass2").value,err=aqiqEl("createErr");
  if(!u||!p1||!p2){err.textContent=t("errFill");return;}
  if(p1.length<4){err.textContent=t("errShort");return;}
  if(p1!==p2){err.textContent=t("errMatch");return;}
  err.textContent="";
  try{localStorage.setItem("aqiq-auth",JSON.stringify({u:u,h:hashPw(u+"::"+p1)}));localStorage.setItem("aqiq-session",u);}catch(ex){}
  seedWelcomeMail({username:u,name:u},true);
  this.reset();showDashView();toast(t("createdToast"));});
aqiqEl("loginForm").addEventListener("submit",function(e){e.preventDefault();
  var u=aqiqEl("loginUser").value.trim(),p1=aqiqEl("loginPass").value,err=aqiqEl("loginErr"),auth=getAuth();
  var matched=null;
  if(auth&&u.toLowerCase()===auth.u.toLowerCase()&&hashPw(auth.u+"::"+p1)===auth.h){
    matched=auth.u;
  }else{
    var emp=EMPLOYEES.filter(function(x){return x.username.toLowerCase()===u.toLowerCase();})[0];
    if(emp&&hashPw(emp.username+"::"+p1)===emp.h){
      if(emp.active===false){err.textContent=t("errDeactivated");return;}
      matched=emp.username;
    }
  }
  if(!matched){err.textContent=t("errLogin");return;}
  err.textContent="";
  try{localStorage.setItem("aqiq-session",matched);}catch(ex){}
  this.reset();showDashView();toast(t("loggedToast"));});
aqiqEl("logoutBtn").addEventListener("click",function(){
  dashRoute="home";if(DASH_PAGE)history.replaceState(null,"","#home");
  try{localStorage.removeItem("aqiq-session");}catch(e){}
  showDashView();toast(t("loggedOutToast"));});
aqiqEl("resetLoginBtn").addEventListener("click",function(){
  if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetLoginConfirm");return;}
  delete this.dataset.armed;
  try{localStorage.removeItem("aqiq-auth");localStorage.removeItem("aqiq-session");}catch(e){}
  this.textContent=t("resetLogin");showDashView();toast(t("loginResetToast"));});

function renderDashboardStats(){
  var me=currentUser();
  var inew=INQUIRIES.filter(function(q){return q.status==="New";}).length;
  var unread=updateMailBadge();
  var badge=aqiqEl("inqBadge");if(badge){badge.textContent=inew;badge.hidden=inew===0;}
  var box=aqiqEl("dashStats");
  if(me&&me.role!=="admin"){
    box.innerHTML=
      '<div class="dash-stat"><div class="n">'+unread+'</div><div class="l">'+esc(t("statUnreadMail"))+'</div></div>'+
      '<div class="dash-stat"><div class="n">'+folderMessages(me,"inbox","").length+'</div><div class="l">'+esc(t("mailInbox"))+'</div></div>'+
      '<div class="dash-stat"><div class="n">'+INQUIRIES.length+'</div><div class="l">'+esc(t("statInquiries"))+'</div></div>'+
      '<div class="dash-stat"><div class="n">'+inew+'</div><div class="l">'+esc(t("statNewInquiries"))+'</div></div>';
    var ovE=aqiqEl("dashOverviewText");
    if(ovE)ovE.textContent=t("overviewEmployee").replace("{unread}",unread).replace("{inquiries}",inew);
    return;
  }
  var pub=PRODUCTS.filter(function(p){return !p.hidden;}).length;
  var dpub=DESIGNS.filter(function(d){return !d.hidden;}).length;
  var models=PRODUCTS.filter(hasModel3d).length+DESIGNS.filter(hasModel3d).length;
  box.innerHTML=
    '<div class="dash-stat"><div class="n">'+DESIGNS.length+'</div><div class="l">'+esc(t("statDesigns"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+dpub+'</div><div class="l">'+esc(t("statPublished"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+PRODUCTS.length+'</div><div class="l">'+esc(t("statProducts"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+pub+'</div><div class="l">'+esc(t("statPublished"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+models+'</div><div class="l">'+esc(t("statModels"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+INQUIRIES.length+'</div><div class="l">'+esc(t("statInquiries"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+inew+'</div><div class="l">'+esc(t("statNewInquiries"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+unread+'</div><div class="l">'+esc(t("statUnreadMail"))+'</div></div>'+
    '<div class="dash-stat"><div class="n">'+EMPLOYEES.length+'</div><div class="l">'+esc(t("statEmployees"))+'</div></div>';
  var ov=aqiqEl("dashOverviewText");
  if(ov)ov.textContent=t("overviewSummary").replace("{designs}",dpub).replace("{products}",PRODUCTS.length).replace("{inquiries}",inew);
}
function renderDashboard(){
  applyPermissions();
  renderDashboardStats();renderInquiries();renderMail();populateCategorySelects();renderCategoryManager();renderOfferAdmin();renderReviewAdmin();
  if(isAdminUser()){renderDesignList();renderEmployees();}else{return;}
  aqiqEl("dashList").innerHTML=!PRODUCTS.length?'<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t("emptyTitle"))+'</span>'+esc(t("addProductText"))+'</div>':PRODUCTS.map(function(p){
    return '<div class="dash-row'+(p.hidden?" is-hidden":"")+'">'+
    '<img src="'+esc(importedSrc(p.image))+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'+
    '<div><h4>'+esc(p.name)+'</h4><p class="meta">'+esc(catName(p.category))+' · '+esc(p.hidden?t("hidden"):t("published"))+(hasModel3d(p)?' · 3D '+esc(modelMetaText(p.model3d)):'')+'</p>'+
    '<span class="dash-3d-actions">'+
    (hasModel3d(p)
      ? '<button class="view3d-btn" type="button" data-view3d-product="'+esc(p.id)+'">'+esc(t("view3d"))+'</button><button class="del-btn" type="button" data-dash-3d-remove="'+esc(p.id)+'">'+esc(t("remove3d"))+'</button>'
      : '<button class="ctrl-btn" type="button" data-dash-3d-add="'+esc(p.id)+'">'+esc(t("add3d"))+'</button>')+
    '</span>'+
    (p.custom?'<button class="del-btn" type="button" data-dash-delete="'+esc(p.id)+'">'+esc(t("delete"))+'</button>':'')+'</div>'+
    '<label class="price-edit">SAR <input type="number" min="1" step="1" value="'+Math.round(p.price)+'" data-dash-price="'+esc(p.id)+'" aria-label="'+esc(t("priceSar"))+' — '+esc(p.name)+'"></label>'+
    '<span class="pub-wrap"><button class="pub-btn'+(p.hidden?"":" on")+'" type="button" data-dash-pub="'+esc(p.id)+'" aria-pressed="'+String(!p.hidden)+'">'+esc(p.hidden?t("hidden"):t("published"))+'</button></span></div>';
  }).join("");
}
aqiqEl("dashList").addEventListener("change",function(e){
  var inp=e.target.closest("[data-dash-price]");if(!inp)return;
  var p=byId[inp.dataset.dashPrice],v=Math.round(+inp.value);
  if(!p||!(v>0)){inp.value=p?Math.round(p.price):"";return;}
  p.price=v;inp.value=v;saveProducts();refreshShop();renderDashboard();toast(t("savedToast"));});
aqiqEl("dashList").addEventListener("click",function(e){
  var add3d=e.target.closest("[data-dash-3d-add]"),rem3d=e.target.closest("[data-dash-3d-remove]");
  if(add3d){dash3dTargetId=add3d.getAttribute("data-dash-3d-add");aqiqEl("dash3dFile").click();return;}
  if(rem3d){var rp=byId[rem3d.getAttribute("data-dash-3d-remove")];if(rp){deleteModelFile(rp.model3d);rp.model3d=null;saveProducts();refreshShop();renderDashboard();toast(t("modelRemoved"));}return;}
  var pub=e.target.closest("[data-dash-pub]"),del=e.target.closest("[data-dash-delete]");
  if(pub){var p=byId[pub.dataset.dashPub];if(!p)return;p.hidden=!p.hidden;saveProducts();refreshShop();renderDashboard();toast(t("savedToast"));}
  else if(del){var delP=byId[del.dataset.dashDelete];PRODUCTS=PRODUCTS.filter(function(x){return x.id!==del.dataset.dashDelete;});if(delP)deleteModelFile(delP.model3d);saveProducts();refreshShop();renderDashboard();toast(t("savedToast"));}});
aqiqEl("addForm").addEventListener("submit",async function(e){e.preventDefault();
  var name=aqiqEl("addName").value.trim(),cat=aqiqEl("addCat").value,
      price=Math.round(+aqiqEl("addPrice").value),photo=aqiqEl("addPhoto").value.trim(),
      err=aqiqEl("addErr");
  if(!name||!(price>0)){err.textContent=t("errProduct");return;}
  err.textContent="";
  var addBtn=this.querySelector('[type="submit"]');
  if(addBtn){addBtn.disabled=true;addBtn.textContent=t("saving");}
  var newProductId="custom-"+Date.now();
  var pendingProductModel=MODEL_UI.product.pending;
  var productModel=null;
  if(pendingProductModel&&pendingProductModel.file){
    productModel=await storeModelFile("product-"+newProductId,pendingProductModel.file);
  }
  await autoFillArabic([[name,aqiqEl("addNameAr")],[aqiqEl("addDesc").value.trim(),aqiqEl("addDescAr")]],this,false);
  PRODUCTS.push({id:newProductId,name:name,nameAr:aqiqEl("addNameAr").value.trim(),category:cat,detail:"",description:aqiqEl("addDesc").value.trim(),descAr:aqiqEl("addDescAr").value.trim(),price:price,
    image:photo||window.__AQIQ_ASSETS.i0,badge:"",custom:true,hidden:false,model3d:productModel,photo3d:MODEL_UI.product.pendingPhoto||null});
  saveProducts();refreshShop();renderDashboard();this.reset();clearPendingModel("product");
  if(addBtn){addBtn.disabled=false;addBtn.textContent=t("addBtn");}
  toast("<b>"+esc(name)+"</b> "+esc(t("addedProductToast")));});
aqiqEl("resetProductsBtn").addEventListener("click",function(){
  if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetProductsConfirm");return;}
  delete this.dataset.armed;this.textContent=t("resetProducts");
  PRODUCTS.forEach(function(p){deleteModelFile(p.model3d);});
  PRODUCTS=JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  try{localStorage.removeItem("aqiq-products-v1");}catch(e){}
  refreshShop();renderDashboard();toast(t("resetDoneToast"));});



/* ---------- Saudi Vision 2030 section ---------- */
Object.assign(I18N.en,{"navVision": "Vision 2030", "visionEyebrow": "Saudi Vision 2030", "visionTitle": "Designing for <em>Saudi Arabia's future</em>", "visionIntro": "AQIQ designs in step with Saudi Vision 2030 — spaces that celebrate Saudi culture, support a thriving economy and build an ambitious nation, one room at a time.", "visionP1T": "Vibrant Society", "visionP1P": "Creating living spaces that celebrate Saudi culture while embracing modern aesthetics, fostering community, and enhancing quality of life through thoughtful design.", "visionP2T": "Thriving Economy", "visionP2P": "Designing commercial and residential spaces that support economic growth, innovation, and sustainability while incorporating local materials and craftsmanship.", "visionP3T": "Ambitious Nation", "visionP3P": "Developing forward-thinking interior solutions that reflect Saudi Arabia's global aspirations while preserving cultural identity and heritage in every detail.", "visionAlignEyebrow": "Our Alignment", "visionAlignTitle": "Our design alignment with <em>Vision 2030</em>", "visionAlignText": "Five commitments shape every AQIQ project — from the first sketch to the final cushion.", "visionA1T": "Sustainable Cities", "visionA1P": "Eco-friendly materials & energy-efficient designs", "visionA2T": "Cultural Heritage", "visionA2P": "Modern interpretations of traditional elements", "visionA3T": "Innovation", "visionA3P": "Smart home integration & cutting-edge solutions", "visionA4T": "Community", "visionA4P": "Spaces that foster connection & wellbeing", "visionA5T": "Sustainability", "visionA5P": "Environmentally conscious design choices", "visionCtaEyebrow": "Made in Saudi Arabia", "visionCtaTitle": "Designing for Saudi Arabia's <em>future</em>", "visionCtaText": "Let us help you create spaces that not only reflect your personal style but also contribute to the realization of Saudi Vision 2030 through innovative, culturally rich, and sustainable interior design.", "visionCtaBtn": "Start a Project", "tfVisionEyebrow": "Vision 2030 — small line", "tfVisionTitle": "Vision 2030 heading", "tfVisionIntro": "Vision 2030 — description", "tfVisionP1T": "Vision pillar 1 title", "tfVisionP1P": "Vision pillar 1 text", "tfVisionP2T": "Vision pillar 2 title", "tfVisionP2P": "Vision pillar 2 text", "tfVisionP3T": "Vision pillar 3 title", "tfVisionP3P": "Vision pillar 3 text", "tfVisionAlignTitle": "Vision alignment heading", "tfVisionCtaTitle": "Vision CTA heading", "tfVisionCtaText": "Vision CTA text"});
Object.assign(I18N.ar,{"navVision": "رؤية 2030", "visionEyebrow": "رؤية السعودية 2030", "visionTitle": "نصمم من أجل <em>مستقبل السعودية</em>", "visionIntro": "تصمم عقيق بما يتماشى مع رؤية السعودية 2030 — مساحات تحتفي بالثقافة السعودية، وتدعم اقتصاداً مزدهراً، وتبني وطناً طموحاً، غرفةً بعد غرفة.", "visionP1T": "مجتمع حيوي", "visionP1P": "نبتكر مساحات معيشة تحتفي بالثقافة السعودية وتحتضن الجماليات العصرية، وتعزز روح المجتمع وترتقي بجودة الحياة عبر تصميم مدروس.", "visionP2T": "اقتصاد مزدهر", "visionP2P": "نصمم مساحات تجارية وسكنية تدعم النمو الاقتصادي والابتكار والاستدامة، مع توظيف الخامات والحرفية المحلية.", "visionP3T": "وطن طموح", "visionP3P": "نطوّر حلولاً داخلية مستقبلية تعكس طموحات المملكة العالمية مع الحفاظ على الهوية الثقافية والتراث في كل تفصيلة.", "visionAlignEyebrow": "توافقنا مع الرؤية", "visionAlignTitle": "توافق تصاميمنا مع <em>رؤية 2030</em>", "visionAlignText": "خمسة التزامات تشكّل كل مشروع في عقيق — من أول رسم إلى آخر وسادة.", "visionA1T": "مدن مستدامة", "visionA1P": "خامات صديقة للبيئة وتصاميم موفرة للطاقة", "visionA2T": "التراث الثقافي", "visionA2P": "تفسيرات عصرية للعناصر التقليدية", "visionA3T": "الابتكار", "visionA3P": "تكامل المنزل الذكي وحلول متطورة", "visionA4T": "المجتمع", "visionA4P": "مساحات تعزز التواصل والرفاهية", "visionA5T": "الاستدامة", "visionA5P": "خيارات تصميم واعية بالبيئة", "visionCtaEyebrow": "صُنع في السعودية", "visionCtaTitle": "نصمم من أجل <em>مستقبل السعودية</em>", "visionCtaText": "دعنا نساعدك على ابتكار مساحات لا تعكس ذوقك الشخصي فحسب، بل تسهم أيضاً في تحقيق رؤية السعودية 2030 عبر تصميم داخلي مبتكر وغني بالثقافة ومستدام.", "visionCtaBtn": "ابدأ مشروعك", "tfVisionEyebrow": "رؤية 2030 — السطر الصغير", "tfVisionTitle": "عنوان رؤية 2030", "tfVisionIntro": "رؤية 2030 — الوصف", "tfVisionP1T": "عنوان الركيزة الأولى", "tfVisionP1P": "نص الركيزة الأولى", "tfVisionP2T": "عنوان الركيزة الثانية", "tfVisionP2P": "نص الركيزة الثانية", "tfVisionP3T": "عنوان الركيزة الثالثة", "tfVisionP3P": "نص الركيزة الثالثة", "tfVisionAlignTitle": "عنوان التوافق مع الرؤية", "tfVisionCtaTitle": "عنوان الدعوة الختامية", "tfVisionCtaText": "نص الدعوة الختامية"});

/* ---------- Website text editor + contact settings ---------- */
var TEXT_FIELDS=[
 ["topbar","tfTopbar",1],["heroEyebrow","tfHeroEyebrow",0],["heroLine1","tfHeroLine1",0],["heroLine2","tfHeroLine2",0],
 ["heroLede","tfHeroLede",1],["explore","tfExplore",0],["viewDesigns","tfViewDesigns",0],
 ["catTitle","tfCatTitle",1],["colEyebrow","tfColEyebrow",0],["colTitle","tfColTitle",1],["colText","tfColText",1],
 ["designsEyebrow","tfDesignsEyebrow",0],["designsTitle","tfDesignsTitle",1],["designsText","tfDesignsText",1],
 ["svcEyebrow","tfSvcEyebrow",0],["svcTitle","tfSvcTitle",1],["svcText","tfSvcText",1],
 ["storyEyebrow","tfStoryEyebrow",0],["storyTitle","tfStoryTitle",1],["storyP1","tfStoryP1",1],["storyP2","tfStoryP2",1],
 ["visionEyebrow","tfVisionEyebrow",0],["visionTitle","tfVisionTitle",1],["visionIntro","tfVisionIntro",1],
 ["visionP1T","tfVisionP1T",0],["visionP1P","tfVisionP1P",1],["visionP2T","tfVisionP2T",0],["visionP2P","tfVisionP2P",1],
 ["visionP3T","tfVisionP3T",0],["visionP3P","tfVisionP3P",1],["visionAlignTitle","tfVisionAlignTitle",1],
 ["visionCtaTitle","tfVisionCtaTitle",1],["visionCtaText","tfVisionCtaText",1],
 ["newsEyebrow","tfNewsEyebrow",0],["newsTitle","tfNewsTitle",1],["newsText","tfNewsText",1],["footText","tfFootText",1]];
function textValue(lang,key){return (SITE_TEXT[lang]&&SITE_TEXT[lang][key])||I18N[lang][key]||"";}
function renderSiteTextFields(){
  ["en","ar"].forEach(function(lang){
    var box=aqiqEl(lang==="en"?"textFieldsEn":"textFieldsAr");
    box.innerHTML='<div class="add-grid">'+TEXT_FIELDS.map(function(f){
      var key=f[0],label=t(f[1]),val=textValue(lang,key);
      var input=f[2]
        ? '<textarea rows="2" data-text-key="'+key+'" data-text-lang="'+lang+'" aria-label="'+esc(label)+'">'+esc(val)+'</textarea>'
        : '<input data-text-key="'+key+'" data-text-lang="'+lang+'" aria-label="'+esc(label)+'" value="'+esc(val)+'">';
      return '<label class="field'+(f[2]?" wide":"")+'"><span>'+esc(label)+'</span>'+input+'</label>';
    }).join("")+'</div>';
  });
}
document.querySelectorAll("[data-text-lang]").forEach(function(b){
  if(b.tagName!=="BUTTON")return;
  b.addEventListener("click",function(){
    document.querySelectorAll("button[data-text-lang]").forEach(function(x){x.classList.toggle("active",x===b);});
    aqiqEl("textFieldsEn").hidden=b.dataset.textLang!=="en";
    aqiqEl("textFieldsAr").hidden=b.dataset.textLang!=="ar";
  });
});
aqiqEl("siteTextForm").addEventListener("submit",async function(e){
  e.preventDefault();
  var pairs=[];
  this.querySelectorAll('[data-text-lang="en"]').forEach(function(enEl){
    var key=enEl.dataset.textKey,enVal=enEl.value.trim();
    var arEl=document.querySelector('[data-text-lang="ar"][data-text-key="'+key+'"]');
    if(arEl&&enVal&&enVal!==I18N.en[key]&&(!arEl.value.trim()||arEl.value.trim()===I18N.ar[key]))pairs.push([enVal,arEl]);
  });
  if(pairs.length)await autoFillArabic(pairs,this,true);
  var next={en:{},ar:{}};
  this.querySelectorAll("[data-text-key]").forEach(function(el){
    var lang=el.dataset.textLang,key=el.dataset.textKey,val=el.value.trim();
    if(val&&val!==I18N[lang][key])next[lang][key]=val;
  });
  SITE_TEXT=next;
  try{localStorage.setItem("aqiq-site-text-v1",JSON.stringify(SITE_TEXT));}catch(err){
    aqiqEl("siteTextErr").textContent=t("errStorage");return;}
  aqiqEl("siteTextErr").textContent="";
  applyLang(LANG,false);
  toast(t("textSavedToast"));
});
aqiqEl("resetTextBtn").addEventListener("click",function(){
  if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetTextConfirm");return;}
  delete this.dataset.armed;this.textContent=t("resetText");
  SITE_TEXT={en:{},ar:{}};
  try{localStorage.removeItem("aqiq-site-text-v1");}catch(e){}
  renderSiteTextFields();applyLang(LANG,false);
  toast(t("textResetToast"));
});
var CONTACT={business:"AQIQ Furniture & Designs",phone:"+966 51 143 5450",whatsapp:"+966 51 143 5450",email:"info@aqiqdesigns.com",address:"Building No: 7348, Al Najah Street, Al Munisiyah Dist, 4380",city:"Riyadh, Saudi Arabia",hours:"Saturday – Thursday: 9:00 AM – 9:00 PM · Friday: 4:00 PM – 9:00 PM",mapsUrl:"",instagram:"",facebook:"",tiktok:"",logo:""};
try{var _ct=JSON.parse(localStorage.getItem("aqiq-contact-v1")||"null");if(_ct)Object.assign(CONTACT,_ct);}catch(e){}
function digitsOf(v){return String(v||"").replace(/\D/g,"");}
function normUrl(v){v=String(v||"").trim();if(!v)return "";return /^https?:\/\//i.test(v)?v:"https://"+v;}
function directionsUrl(){
  if(CONTACT.mapsUrl)return normUrl(CONTACT.mapsUrl);
  var dest=[CONTACT.business,CONTACT.address,CONTACT.city].filter(Boolean).join(", ")||"AQIQ Furniture";
  return "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(dest);
}
var pendingLogo=null;
function applyLogo(){
  var L=window.__AQIQ_LOGO||{},custom=(typeof CONTACT!=="undefined"&&CONTACT&&CONTACT.logo)||"";
  document.querySelectorAll(".logo-img-dark").forEach(function(i){i.src=custom||L.dark||"";});
  document.querySelectorAll(".logo-img-light").forEach(function(i){i.src=custom||L.light||"";});
  document.body.classList.toggle("custom-logo",!!custom);
  if(L.dark||custom)document.body.classList.add("logo-ready");
  var pv=document.getElementById("cLogoPreview");
  if(pv)pv.src=custom||L.light||"";
}
function applyContact(){applyLogo();
  var rows=[];
  function row(k,v){if(v)rows.push('<div class="contact-row"><span class="k">'+esc(k)+'</span><span class="v">'+v+'</span></div>');}
  row(t("cBusiness"),esc(CONTACT.business));
  row(t("cAddressLbl"),esc([CONTACT.address,CONTACT.city].filter(Boolean).join(", ")));
  row(t("cHoursLbl"),esc(CONTACT.hours||t("hours")));
  if(CONTACT.phone)row(t("cPhone"),'<span dir="ltr"><a href="tel:'+esc(CONTACT.phone.replace(/\s+/g,""))+'">'+esc(CONTACT.phone)+'</a></span>');
  if(CONTACT.whatsapp)row(t("cWhats"),'<span dir="ltr"><a href="https://wa.me/'+esc(digitsOf(CONTACT.whatsapp))+'" target="_blank" rel="noopener">'+esc(CONTACT.whatsapp)+'</a></span>');
  if(CONTACT.email)row(t("cEmail"),'<span dir="ltr"><a href="mailto:'+esc(CONTACT.email)+'">'+esc(CONTACT.email)+'</a></span>');
  aqiqEl("contactDetails").innerHTML=rows.join("");
  var social=[["Instagram",CONTACT.instagram],["Facebook",CONTACT.facebook],["TikTok",CONTACT.tiktok]]
    .filter(function(x){return x[1];})
    .map(function(x){return '<a href="'+esc(normUrl(x[1]))+'" target="_blank" rel="noopener">'+x[0]+'</a>';}).join("");
  var cs=aqiqEl("contactSocial");cs.innerHTML=social;cs.hidden=!social;
  aqiqEl("directionsBtn").href=directionsUrl();
  var actions=aqiqEl("contactActions");
  actions.querySelectorAll("[data-contact-action]").forEach(function(el){el.remove();});
  if(CONTACT.phone){var call=document.createElement("a");call.className="btn btn-ghost";call.dataset.contactAction="call";
    call.href="tel:"+CONTACT.phone.replace(/\s+/g,"");call.textContent=t("callUs");actions.appendChild(call);}
  if(CONTACT.whatsapp){var whats=document.createElement("a");whats.className="btn btn-ghost";whats.dataset.contactAction="whatsapp";
    whats.target="_blank";whats.rel="noopener";whats.href="https://wa.me/"+digitsOf(CONTACT.whatsapp);
    whats.textContent=t("whatsUs");actions.appendChild(whats);}
  var foot=[];
  foot.push('<p>'+esc(CONTACT.business)+'</p>');
  if(CONTACT.address||CONTACT.city)foot.push('<p>'+esc([CONTACT.address,CONTACT.city].filter(Boolean).join(", "))+'</p>');
  foot.push('<p>'+esc(CONTACT.hours||t("hours"))+'</p>');
  if(CONTACT.phone)foot.push('<a dir="ltr" href="tel:'+esc(CONTACT.phone.replace(/\s+/g,""))+'">'+esc(CONTACT.phone)+'</a>');
  if(CONTACT.whatsapp)foot.push('<a dir="ltr" href="https://wa.me/'+esc(digitsOf(CONTACT.whatsapp))+'" target="_blank" rel="noopener">WhatsApp: '+esc(CONTACT.whatsapp)+'</a>');
  if(CONTACT.email)foot.push('<a dir="ltr" href="mailto:'+esc(CONTACT.email)+'">'+esc(CONTACT.email)+'</a>');
  foot.push('<a href="'+esc(directionsUrl())+'" target="_blank" rel="noopener">'+esc(t("getDirections"))+'</a>');
  [["Instagram",CONTACT.instagram],["Facebook",CONTACT.facebook],["TikTok",CONTACT.tiktok]].forEach(function(x){
    if(x[1])foot.push('<a href="'+esc(normUrl(x[1]))+'" target="_blank" rel="noopener">'+x[0]+'</a>');});
  aqiqEl("footContact").innerHTML=foot.join("");
  var fs=aqiqEl("footSocial");
  if(fs){fs.innerHTML=social;fs.hidden=!social;}
  var fr=aqiqEl("footRights");
  if(fr)fr.textContent="© "+new Date().getFullYear()+" "+CONTACT.business+" — "+t("rightsReserved");
}
function fillContactForm(){
  aqiqEl("cBusiness").value=CONTACT.business||"";
  aqiqEl("cPhone").value=CONTACT.phone||"";
  aqiqEl("cWhats").value=CONTACT.whatsapp||"";
  aqiqEl("cEmail").value=CONTACT.email||"";
  aqiqEl("cAddress").value=CONTACT.address||"";
  aqiqEl("cCity").value=CONTACT.city||"";
  aqiqEl("cHours").value=CONTACT.hours||"";
  aqiqEl("cMaps").value=CONTACT.mapsUrl||"";
  aqiqEl("cInstagram").value=CONTACT.instagram||"";
  aqiqEl("cFacebook").value=CONTACT.facebook||"";
  aqiqEl("cTiktok").value=CONTACT.tiktok||"";
  pendingLogo=null;applyLogo();
}
aqiqEl("contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  CONTACT={
    business:aqiqEl("cBusiness").value.trim()||"AQIQ Furniture & Designs",
    phone:aqiqEl("cPhone").value.trim(),
    whatsapp:aqiqEl("cWhats").value.trim(),
    email:aqiqEl("cEmail").value.trim(),
    address:aqiqEl("cAddress").value.trim(),
    city:aqiqEl("cCity").value.trim(),
    hours:aqiqEl("cHours").value.trim(),
    mapsUrl:aqiqEl("cMaps").value.trim(),
    instagram:aqiqEl("cInstagram").value.trim(),
    facebook:aqiqEl("cFacebook").value.trim(),
    tiktok:aqiqEl("cTiktok").value.trim(),
    logo:pendingLogo!==null?pendingLogo:(CONTACT.logo||"")};
  try{localStorage.setItem("aqiq-contact-v1",JSON.stringify(CONTACT));}catch(err){
    aqiqEl("contactErr").textContent=t("errStorage");return;}
  aqiqEl("contactErr").textContent="";
  applyContact();renderGrid();renderCart();
  toast(t("contactSavedToast"));
});


var _logoFile=document.getElementById("cLogoFile");
if(_logoFile)_logoFile.addEventListener("change",function(){
  var f=_logoFile.files&&_logoFile.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(){var img=new Image();img.onload=function(){
    var scale=Math.min(1,600/img.width,300/img.height);
    var cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(img.width*scale));cv.height=Math.max(1,Math.round(img.height*scale));
    cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
    pendingLogo=cv.toDataURL("image/png");
    var pv=document.getElementById("cLogoPreview");if(pv)pv.src=pendingLogo;
    toast(t("cLogoReady"));
  };img.src=rd.result;};
  rd.readAsDataURL(f);
});
var _logoRemove=document.getElementById("cLogoRemove");
if(_logoRemove)_logoRemove.addEventListener("click",function(){
  pendingLogo="";var pv=document.getElementById("cLogoPreview");
  if(pv&&window.__AQIQ_LOGO)pv.src=window.__AQIQ_LOGO.light;
  toast(t("cLogoReady"));
});

/* ---------- Professional polish: focus, legal, quick actions ---------- */
var overlayReturnFocus={};
function rememberFocus(key,overlay){
  if(overlay&&overlay.classList.contains("open"))return;
  var a=document.activeElement;
  if(a&&a!==document.body&&!(overlay&&overlay.contains(a)))overlayReturnFocus[key]=a;
}
function restoreFocus(key){
  var el=overlayReturnFocus[key];
  delete overlayReturnFocus[key];
  if(el&&el.isConnected&&el.getClientRects().length){
    try{el.focus({preventScroll:true});}catch(e){el.focus();}
  }
}
function topOverlay(){
  var ids=["viewer3d","lightbox","legalModal","dashOverlay","modal","drawer"];
  for(var i=0;i<ids.length;i++){
    var el=aqiqEl(ids[i]);
    if(el&&el.classList.contains("open"))return el;
  }
  return null;
}
document.addEventListener("keydown",function(e){
  if(e.key!=="Tab")return;
  var ov=topOverlay();
  if(!ov)return;
  var items=Array.prototype.slice.call(
    ov.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),canvas[tabindex],[tabindex]:not([tabindex="-1"])')
  ).filter(function(el){return el.getClientRects().length&&!el.closest("[hidden]");});
  if(!items.length)return;
  var first=items[0],last=items[items.length-1],a=document.activeElement;
  if(!ov.contains(a)){e.preventDefault();first.focus();}
  else if(e.shiftKey&&a===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&a===last){e.preventDefault();first.focus();}
});

/* Privacy / Terms (draft text, marked for review in the modal) */
var LEGAL={
en:{
 privacy:{title:"Privacy Policy",sections:[
  ["What we collect","When you send a design inquiry, request pieces, or join our private list, we collect the details you give us — such as your name, phone or WhatsApp number, email address, city, and information about your project or room."],
  ["How we use it","We use these details only to reply to you, prepare quotations in Saudi Riyal (SAR), arrange delivery and installation, and — if you joined the private list — send our occasional letter about new pieces and showroom evenings."],
  ["Sharing","We do not sell your personal information. We share it only with the people who need it to serve you (for example, our delivery and installation team), or where the law requires it."],
  ["Your choices","You may ask us at any time to see, correct, or delete the personal information we hold about you, or to stop sending you letters. Contact us using the phone, WhatsApp, or email shown in the Contact section."],
  ["Site preferences","This website remembers your language (English or Arabic) and theme (dark or light) in your browser so the site opens the way you left it."]]},
 terms:{title:"Terms & Conditions",sections:[
  ["Prices and quotations","All prices are shown in Saudi Riyal (SAR). A written quotation from AQIQ confirms the final price, what is included, and the expected timeline for your pieces or design project before work begins."],
  ["Pieces and finishes","Wood, stone, fabric, and gold finishes are natural materials, so grain and tone may vary slightly from photographs and 3D renders. We will always show you the closest possible preview before you confirm."],
  ["Delivery and installation","White-glove delivery, placement, and installation are arranged with you at confirmation. Please make sure the room and access route are ready on the agreed day."],
  ["Warranty","Our craft warranty covers frames, joinery, and finishes for the period confirmed with your purchase. It does not cover accidental damage, misuse, or normal wear."],
  ["Design services","Interior design concepts and 3D renders are prepared for your project. Final measurements and site conditions are confirmed before anything is made or installed."]]}
},
ar:{
 privacy:{title:"سياسة الخصوصية",sections:[
  ["ما الذي نجمعه","عند إرسال استفسار تصميم أو طلب قطع أو الانضمام إلى قائمتنا الخاصة، نجمع التفاصيل التي تقدمها لنا — مثل الاسم ورقم الهاتف أو واتساب والبريد الإلكتروني والمدينة ومعلومات عن مشروعك أو غرفتك."],
  ["كيف نستخدمها","نستخدم هذه التفاصيل فقط للرد عليك وإعداد عروض الأسعار بالريال السعودي وترتيب التوصيل والتركيب، وإذا انضممت إلى القائمة الخاصة، لإرسال رسالتنا من حين لآخر عن القطع الجديدة وأمسيات صالة العرض."],
  ["المشاركة","لا نبيع معلوماتك الشخصية، ولا نشاركها إلا مع من يحتاجها لخدمتك (مثل فريق التوصيل والتركيب) أو حيث يقتضي القانون ذلك."],
  ["خياراتك","يمكنك في أي وقت أن تطلب الاطلاع على معلوماتك الشخصية لدينا أو تصحيحها أو حذفها، أو إيقاف الرسائل. تواصل معنا عبر الهاتف أو واتساب أو البريد الإلكتروني الموضح في قسم التواصل."],
  ["تفضيلات الموقع","يتذكر هذا الموقع لغتك (الإنجليزية أو العربية) ومظهرك (الداكن أو الفاتح) في متصفحك، ليفتح الموقع كما تركته."]]},
 terms:{title:"الشروط والأحكام",sections:[
  ["الأسعار وعروض الأسعار","جميع الأسعار معروضة بالريال السعودي. ويؤكد عرض سعر مكتوب من عقيق السعر النهائي وما يشمله والمدة المتوقعة لقطعك أو مشروع التصميم قبل بدء العمل."],
  ["القطع والتشطيبات","الخشب والحجر والقماش وتشطيبات الذهب مواد طبيعية، لذا قد تختلف العروق والدرجات قليلاً عن الصور والعروض ثلاثية الأبعاد، وسنعرض عليك دائماً أقرب معاينة ممكنة قبل التأكيد."],
  ["التوصيل والتركيب","يُرتَّب التوصيل الفاخر والوضع والتركيب معك عند التأكيد. يرجى التأكد من جاهزية الغرفة ومسار الدخول في اليوم المتفق عليه."],
  ["الضمان","يغطي ضمان الحرفة لدينا الهياكل والوصلات والتشطيبات للمدة المؤكدة مع عملية الشراء، ولا يغطي التلف العرضي أو سوء الاستخدام أو التآكل الطبيعي."],
  ["خدمات التصميم","تُعدّ مفاهيم التصميم الداخلي والعروض ثلاثية الأبعاد لمشروعك، وتُؤكَّد المقاسات النهائية وظروف الموقع قبل صناعة أو تركيب أي شيء."]]}
}};
var currentLegal="privacy";
function renderLegal(kind){
  currentLegal=LEGAL.en[kind]?kind:"privacy";
  var doc=(LEGAL[LANG]&&LEGAL[LANG][currentLegal])||LEGAL.en[currentLegal];
  aqiqEl("legalTitle").textContent=doc.title;
  aqiqEl("legalContent").innerHTML=doc.sections.map(function(sec){
    return "<h4>"+esc(sec[0])+"</h4><p>"+esc(sec[1])+"</p>";
  }).join("");
}
function openLegal(kind){
  var m=aqiqEl("legalModal");
  rememberFocus("legal",m);
  renderLegal(kind);
  m.classList.add("open");m.setAttribute("aria-hidden","false");
  aqiqEl("scrim").classList.add("open");
  document.body.style.overflow="hidden";
  aqiqEl("closeLegal").focus({preventScroll:true});
}
function closeLegal(){
  var m=aqiqEl("legalModal"),was=m.classList.contains("open");
  m.classList.remove("open");m.setAttribute("aria-hidden","true");
  if(!drawer.classList.contains("open")&&!modal.classList.contains("open")){
    aqiqEl("scrim").classList.remove("open");
    document.body.style.overflow="";
  }
  if(was)restoreFocus("legal");
}
document.addEventListener("click",function(e){
  var legalBtn=e.target.closest("[data-legal]");
  if(legalBtn){openLegal(legalBtn.dataset.legal);return;}
  if(e.target.closest("[data-clear-collection]")){
    var searchEl=aqiqEl("search");
    searchEl.value="";query="";
    aqiqEl("clearSearch").hidden=true;
    setFilter("All");searchEl.focus();return;
  }
  if(e.target.closest("[data-clear-designs]")){
    designFilter="All";renderFilterTabs();renderDesigns();return;
  }
  if(e.target.closest("[data-browse-collection]")){
    closeDrawer();
    aqiqEl("collection").scrollIntoView({behavior:REDUCED?"auto":"smooth"});
    return;
  }
  var quick=e.target.closest("[data-quick-action]");
  if(quick){
    var action=quick.dataset.quickAction;
    var tabName=action==="inquiries"?"inquiries":action==="mail"?"mail":action==="employees"?"employees":(action==="text"||action==="contact")?"content":"main";
    var tab=document.querySelector('[data-dash-tab="'+tabName+'"]');
    if(tab)tab.click();
    var targetId=action==="upload"?"designFormTitle":action==="inquiries"?"dashInqPanel":action==="mail"?"dashMailPanel":action==="employees"?"dashEmployeesPanel":action==="text"?"editTextHeading":"contactSettingsHeading";
    var target=aqiqEl(targetId);
    if(target)setTimeout(function(){target.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});},60);
    var focusId=action==="upload"?"designTitle":action==="contact"?"cBusiness":action==="employees"?"empName":null;
    if(focusId)setTimeout(function(){
      var f=aqiqEl(focusId);
      if(f)f.focus({preventScroll:true});
    },REDUCED?80:520);
  }
});
aqiqEl("closeLegal").addEventListener("click",closeLegal);
aqiqEl("legalCloseBtn").addEventListener("click",closeLegal);
aqiqEl("legalModal").addEventListener("click",function(e){
  if(e.target===this)closeLegal();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&aqiqEl("legalModal").classList.contains("open"))closeLegal();
  var lb=aqiqEl("lightbox");
  if(lb.classList.contains("open")&&lbDesign&&!viewerOverlay.classList.contains("open")){
    if(e.key==="Home"){lbIndex=0;renderLightbox();}
    else if(e.key==="End"){lbIndex=lbDesign.images.length-1;renderLightbox();}
  }
  if(viewerOverlay.classList.contains("open")&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
    if(e.key==="r"||e.key==="R")aqiqEl("v3dReset").click();
    else if(e.key==="f"||e.key==="F")aqiqEl("v3dFull").click();
  }
});

/* Dashboard tabs: arrow-key navigation */
var _dashTabs=document.querySelector(".dash-tabs");if(_dashTabs)_dashTabs.addEventListener("keydown",function(e){
  var tabs=Array.prototype.slice.call(this.querySelectorAll("[data-dash-tab]")).filter(function(x){return !x.hidden;});
  var i=tabs.indexOf(document.activeElement);
  if(i<0)return;
  var rtl=document.documentElement.dir==="rtl",next=null;
  if(e.key==="ArrowRight")next=i+(rtl?-1:1);
  else if(e.key==="ArrowLeft")next=i+(rtl?1:-1);
  else if(e.key==="Home")next=0;
  else if(e.key==="End")next=tabs.length-1;
  if(next===null)return;
  e.preventDefault();
  next=((next%tabs.length)+tabs.length)%tabs.length;
  tabs[next].click();tabs[next].focus();
});

/* Search clear button */
aqiqEl("search").addEventListener("input",function(){
  aqiqEl("clearSearch").hidden=!this.value;
});
aqiqEl("clearSearch").addEventListener("click",function(){
  var searchEl=aqiqEl("search");
  searchEl.value="";query="";this.hidden=true;
  renderGrid();searchEl.focus();
});

/* Clear invalid state as the client fixes a field */
document.addEventListener("input",function(e){
  if(e.target.removeAttribute)e.target.removeAttribute("aria-invalid");
});
document.addEventListener("change",function(e){
  if(e.target.removeAttribute)e.target.removeAttribute("aria-invalid");
});

/* Graceful image fallback for any image without its own handler */
document.addEventListener("error",function(e){
  var img=e.target;
  if(!img||img.tagName!=="IMG"||img.dataset.fallbackDone)return;
  img.dataset.fallbackDone="1";
  if(img.getAttribute("src")!==window.__AQIQ_ASSETS.i3)img.src=window.__AQIQ_ASSETS.i3;
},true);

/* Toast pauses while hovered */
(function(){
  var toastEl=aqiqEl("toast");
  toastEl.addEventListener("mouseenter",function(){clearTimeout(toastTimer);});
  toastEl.addEventListener("mouseleave",function(){
    if(toastEl.classList.contains("show")){
      clearTimeout(toastTimer);
      toastTimer=setTimeout(function(){toastEl.classList.remove("show");},2200);
    }
  });
})();

/* Back to top + active nav link */
(function(){
  var backTop=aqiqEl("backTop"),ticking=false;
  function onScrollTop(){
    var showTop=(window.scrollY||0)>700;backTop.hidden=!showTop;backTop.classList.toggle("show",showTop);
    ticking=false;
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ticking=true;requestAnimationFrame(onScrollTop);}
  },{passive:true});
  onScrollTop();
  backTop.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:REDUCED?"auto":"smooth"});
  });
  if("IntersectionObserver" in window){
    var links={};
    document.querySelectorAll(".navlinks a").forEach(function(a){
      links[a.getAttribute("href").slice(1)]=a;
    });
    var spy=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        Object.keys(links).forEach(function(id){
          var on=id===en.target.id;
          links[id].classList.toggle("active",on);
          if(on)links[id].setAttribute("aria-current","true");
          else links[id].removeAttribute("aria-current");
        });
      });
    },{rootMargin:"-38% 0px -55% 0px"});
    ["categories","collection","designs","services","story","contact"].forEach(function(id){
      var el=aqiqEl(id);
      if(el)spy.observe(el);
    });
  }
})();


/* ---------- Imported data migration (aqiqfurnitures.com, v20261223-9) ----------
   Merges imported defaults into saved browser data once, preserving custom edits:
   untouched old samples are replaced; edited/custom items are kept. */
(function importMigration(){
 try{
  if(localStorage.getItem("aqiq-import-version")==="20261223-9")return;
  var oldSampleProducts={"sunday-sofa":7088,"stillwater-chair":3150,"slow-morning-bed":8025,"gather-table":5850,"by-the-window":2588,"rest-easy-nightstand":1425,"long-lunch-chair":1575,"quiet-moments-dresser":4200};
  var keptP=PRODUCTS.filter(function(p){return !(oldSampleProducts[p.id]&&+p.price===oldSampleProducts[p.id]);});
  var idsP={};keptP.forEach(function(p){idsP[p.id]=1;});
  PRODUCTS=keptP.concat(DEFAULT_PRODUCTS.filter(function(p){return !idsP[p.id];}));
  rebuildById();saveProducts();
  var oldSampleDesigns={"sample-living":1,"sample-bedroom":1,"sample-kitchen":1,"sample-office":1};
  var keptD=DESIGNS.filter(function(d){return !oldSampleDesigns[d.id];});
  var idsD={};keptD.forEach(function(d){idsD[d.id]=1;});
  DESIGNS=keptD.concat(DEFAULT_DESIGNS.filter(function(d){return !idsD[d.id];}));
  saveDesigns();
  var keptR=REVIEWS.filter(function(r){return !r.sample;});
  var idsR={};keptR.forEach(function(r){idsR[r.id]=1;});
  REVIEWS=DEFAULT_REVIEWS.filter(function(r){return !idsR[r.id];}).concat(keptR);
  saveReviews();
  ["furniture","designs"].forEach(function(g){
    var have={};CATEGORIES[g].forEach(function(c){have[c.id]=1;});
    DEFAULT_CATEGORIES[g].forEach(function(c){if(!have[c.id])CATEGORIES[g].push(JSON.parse(JSON.stringify(c)));});
  });
  saveCategories();
  var dc={phone:"+966 51 143 5450",whatsapp:"+966 51 143 5450",email:"info@aqiqdesigns.com",address:"Building No: 7348, Al Najah Street, Al Munisiyah Dist, 4380",city:"Riyadh, Saudi Arabia",hours:"Saturday – Thursday: 9:00 AM – 9:00 PM · Friday: 4:00 PM – 9:00 PM"};
  Object.keys(dc).forEach(function(k){if(!CONTACT[k]||CONTACT[k]==="hello@aqiq.example")CONTACT[k]=dc[k];});
  try{localStorage.setItem("aqiq-contact-v1",JSON.stringify(CONTACT));}catch(e){}
  ["en","ar"].forEach(function(l){if(SITE_TEXT[l])["storyEyebrow","storyTitle","storyP1","storyP2","trustLabel","trustDeliveryT","trustDeliveryP","trustInstallT","trustInstallP","trustWarrantyT","trustWarrantyP","trustConsultT","trustConsultP","catEyebrow","catTitle"].forEach(function(k){delete SITE_TEXT[l][k];});});
  try{localStorage.setItem("aqiq-site-text-v1",JSON.stringify(SITE_TEXT));}catch(e){}
  localStorage.setItem("aqiq-import-version","20261223-9");
 }catch(e){}
})();

applyContact();
applyTheme(THEME,false);
applyLang(LANG,false);
if(window.__aqiqHydrate)window.__aqiqHydrate();
if(window.__aqiqHydrateImported)window.__aqiqHydrateImported(document);
if(DASH_PAGE)openDashboard();

/* ---------- Offers & reviews forms ---------- */
(function(){
 var offerForm=document.getElementById("offerForm");
 if(offerForm){
  offerForm.addEventListener("submit",async function(e){
   e.preventDefault();
   var err=document.getElementById("offerErr");
   var title=document.getElementById("offerTitle").value.trim();
   var percent=+document.getElementById("offerPercent").value||0;
   var salePriceVal=+document.getElementById("offerSalePrice").value||0;
   var productId=document.getElementById("offerProduct").value||"all";
   if(!title||(!percent&&!salePriceVal)||percent>90){err.textContent=t("offerErr");return;}
   err.textContent="";
   await autoFillArabic([[title,document.getElementById("offerTitleAr")],
    [document.getElementById("offerDesc").value.trim(),document.getElementById("offerDescAr")]],offerForm,false);
   var data={title:title,titleAr:document.getElementById("offerTitleAr").value.trim(),
    desc:document.getElementById("offerDesc").value.trim(),descAr:document.getElementById("offerDescAr").value.trim(),
    productId:productId,percent:percent||null,salePrice:(salePriceVal&&productId!=="all")?salePriceVal:null,
    badge:document.getElementById("offerBadge").value.trim()||(percent?percent+"% OFF":""),code:(document.getElementById("offerCode")?document.getElementById("offerCode").value.trim().toUpperCase():""),
    start:document.getElementById("offerStart").value||"",end:document.getElementById("offerEnd").value||"",
    active:document.getElementById("offerActive").value==="1"};
   if(editingOfferId){var o=OFFERS.filter(function(x){return x.id===editingOfferId;})[0];if(o)Object.assign(o,data);}
   else OFFERS.unshift(Object.assign({id:"offer-"+Date.now()},data));
   editingOfferId=null;offerForm.reset();document.getElementById("offerCancel").hidden=true;
   refreshOffersReviews();toast(t("offerSavedToast"));
  });
  document.getElementById("offerCancel").addEventListener("click",function(){
   editingOfferId=null;offerForm.reset();this.hidden=true;});
  document.getElementById("offerList").addEventListener("click",function(e){
   var edit=e.target.closest("[data-offer-edit]"),tog=e.target.closest("[data-offer-toggle]"),del=e.target.closest("[data-offer-delete]");
   if(edit){var o=OFFERS.filter(function(x){return x.id===edit.dataset.offerEdit;})[0];if(!o)return;
    editingOfferId=o.id;populateOfferReviewSelects();
    document.getElementById("offerTitle").value=o.title;document.getElementById("offerTitleAr").value=o.titleAr||"";
    document.getElementById("offerDesc").value=o.desc||"";document.getElementById("offerDescAr").value=o.descAr||"";
    document.getElementById("offerProduct").value=o.productId||"all";
    document.getElementById("offerPercent").value=o.percent||"";document.getElementById("offerSalePrice").value=o.salePrice||"";
    document.getElementById("offerBadge").value=o.badge||"";if(document.getElementById("offerCode"))document.getElementById("offerCode").value=o.code||"";document.getElementById("offerStart").value=o.start||"";
    document.getElementById("offerEnd").value=o.end||"";document.getElementById("offerActive").value=o.active===false?"0":"1";
    document.getElementById("offerCancel").hidden=false;offerForm.scrollIntoView({behavior:"smooth"});return;}
   if(tog){var o2=OFFERS.filter(function(x){return x.id===tog.dataset.offerToggle;})[0];
    if(o2){o2.active=o2.active===false;refreshOffersReviews();}return;}
   if(del){OFFERS=OFFERS.filter(function(x){return x.id!==del.dataset.offerDelete;});
    refreshOffersReviews();toast(t("offerDeletedToast"));}
  });
 }
 var admForm=document.getElementById("reviewAdminForm");
 if(admForm){
  admForm.addEventListener("submit",async function(e){
   e.preventDefault();
   var err=document.getElementById("admRevErr");
   var name=document.getElementById("admRevName").value.trim(),text=document.getElementById("admRevText").value.trim();
   if(!name||!text){err.textContent=t("reviewErr");return;}
   err.textContent="";
   await autoFillArabic([[text,document.getElementById("admRevTextAr")]],admForm,false);
   var data={name:name,rating:+document.getElementById("admRevRating").value||5,
    productId:document.getElementById("admRevProduct").value||"",text:text,
    textAr:document.getElementById("admRevTextAr").value.trim(),
    status:document.getElementById("admRevStatus").value};
   if(editingReviewId){var r=REVIEWS.filter(function(x){return x.id===editingReviewId;})[0];
    if(r){Object.assign(r,data);delete r.sample;}}
   else REVIEWS.unshift(Object.assign({id:"review-"+Date.now()},data));
   editingReviewId=null;admForm.reset();document.getElementById("admRevCancel").hidden=true;
   refreshOffersReviews();toast(t("reviewSavedToast"));
  });
  document.getElementById("admRevCancel").addEventListener("click",function(){
   editingReviewId=null;admForm.reset();this.hidden=true;});
  document.getElementById("reviewAdminList").addEventListener("click",function(e){
   var ap=e.target.closest("[data-review-approve]"),hi=e.target.closest("[data-review-hide]"),
       ed=e.target.closest("[data-review-edit]"),del=e.target.closest("[data-review-delete]");
   function find(id){return REVIEWS.filter(function(x){return x.id===id;})[0];}
   if(ap){var r=find(ap.dataset.reviewApprove);if(r)r.status="published";refreshOffersReviews();return;}
   if(hi){var r2=find(hi.dataset.reviewHide);if(r2)r2.status="hidden";refreshOffersReviews();return;}
   if(ed){var r3=find(ed.dataset.reviewEdit);if(!r3)return;editingReviewId=r3.id;populateOfferReviewSelects();
    document.getElementById("admRevName").value=r3.name;document.getElementById("admRevRating").value=String(r3.rating||5);
    document.getElementById("admRevProduct").value=r3.productId||"";document.getElementById("admRevStatus").value=r3.status;
    document.getElementById("admRevText").value=r3.text;document.getElementById("admRevTextAr").value=r3.textAr||"";
    document.getElementById("admRevCancel").hidden=false;admForm.scrollIntoView({behavior:"smooth"});return;}
   if(del){REVIEWS=REVIEWS.filter(function(x){return x.id!==del.dataset.reviewDelete;});
    refreshOffersReviews();toast(t("reviewDeletedToast"));}
  });
 }
 var clientForm=document.getElementById("reviewForm");
 if(clientForm){
  clientForm.addEventListener("submit",function(e){
   e.preventDefault();
   var name=document.getElementById("revName").value.trim(),text=document.getElementById("revText").value.trim();
   var err=document.getElementById("reviewErr"),ok=document.getElementById("reviewOk");
   if(!name||!text){err.textContent=t("reviewErr");return;}
   err.textContent="";
   REVIEWS.unshift({id:"review-"+Date.now(),name:name,rating:+document.getElementById("revRating").value||5,
    productId:document.getElementById("revProduct").value||"",text:text,textAr:"",status:"pending"});
   saveReviews();renderReviews();clientForm.reset();
   ok.textContent=t("reviewPendingOk");ok.hidden=false;
  });
 }
 var textBtn=document.getElementById("autoTranslateTextBtn");
 if(textBtn){
  textBtn.addEventListener("click",async function(){
   var form=document.getElementById("siteTextForm");
   var pairs=[];
   form.querySelectorAll('[data-text-lang="en"]').forEach(function(enEl){
    var arEl=form.querySelector('[data-text-lang="ar"][data-text-key="'+enEl.dataset.textKey+'"]');
    if(arEl)pairs.push([enEl.value.trim(),arEl]);
   });
   await autoFillArabic(pairs,form,true);
  });
 }

 var faqForm=document.getElementById("faqForm");
 if(faqForm){
  faqForm.addEventListener("submit",async function(e){
   e.preventDefault();
   var err=document.getElementById("faqErr");
   var q=document.getElementById("faqQuestion").value.trim(),a=document.getElementById("faqAnswer").value.trim();
   if(!q||!a){err.textContent=t("faqErr");return;}
   err.textContent="";
   await autoFillArabic([[q,document.getElementById("faqQuestionAr")],
    [a,document.getElementById("faqAnswerAr")]],faqForm,false);
   var data={q:q,qAr:document.getElementById("faqQuestionAr").value.trim(),
    a:a,aAr:document.getElementById("faqAnswerAr").value.trim(),
    status:document.getElementById("faqStatus").value==="hidden"?"hidden":"published"};
   if(editingFaqId){var f=FAQS.filter(function(x){return x.id===editingFaqId;})[0];
    if(f){Object.assign(f,data);delete f.sample;}}
   else FAQS.push(Object.assign({id:"faq-"+Date.now()},data));
   editingFaqId=null;faqForm.reset();document.getElementById("faqCancel").hidden=true;
   refreshFaqs();toast(t("faqSavedToast"));
  });
  document.getElementById("faqCancel").addEventListener("click",function(){
   editingFaqId=null;faqForm.reset();this.hidden=true;});
  document.getElementById("faqAdminList").addEventListener("click",function(e){
   var up=e.target.closest("[data-faq-up]"),down=e.target.closest("[data-faq-down]"),
       tog=e.target.closest("[data-faq-toggle-status]"),ed=e.target.closest("[data-faq-edit]"),
       del=e.target.closest("[data-faq-delete]");
   function find(id){return FAQS.filter(function(x){return x.id===id;})[0];}
   function move(id,dir){var i=FAQS.findIndex(function(x){return x.id===id;});var j=i+dir;
    if(i<0||j<0||j>=FAQS.length)return;var tmp=FAQS[i];FAQS[i]=FAQS[j];FAQS[j]=tmp;refreshFaqs();}
   if(up){move(up.dataset.faqUp,-1);return;}
   if(down){move(down.dataset.faqDown,1);return;}
   if(tog){var f=find(tog.dataset.faqToggleStatus);
    if(f){f.status=f.status==="hidden"?"published":"hidden";refreshFaqs();}return;}
   if(ed){var f2=find(ed.dataset.faqEdit);if(!f2)return;editingFaqId=f2.id;
    document.getElementById("faqQuestion").value=f2.q;document.getElementById("faqQuestionAr").value=f2.qAr||"";
    document.getElementById("faqAnswer").value=f2.a;document.getElementById("faqAnswerAr").value=f2.aAr||"";
    document.getElementById("faqStatus").value=f2.status==="hidden"?"hidden":"published";
    document.getElementById("faqCancel").hidden=false;faqForm.scrollIntoView({behavior:"smooth"});return;}
   if(del){FAQS=FAQS.filter(function(x){return x.id!==del.dataset.faqDelete;});
    refreshFaqs();toast(t("faqDeletedToast"));}
  });
 }
 renderFaqs();renderFaqAdmin();
 renderOffers();renderReviews();
})();

/* ---------- Invoices & quotations (dashboard) ---------- */
Object.assign(I18N.en,{"tabDocs":"Invoices & Quotations","docsTitle":"Invoices & quotations","docsText":"Create quotations and invoices in SAR, convert a quotation to an invoice, preview the A4 document and download it as PDF or HTML. Company details, terms, VAT and bank details are editable in Settings.","docInvoices":"Invoices","docQuotations":"Quotations","docSettings":"Settings","docNewInvoice":"New invoice","docNewQuotation":"New quotation","docEmptyInvoice":"No invoices yet. Create your first invoice.","docEmptyQuotation":"No quotations yet. Create your first quotation.","docNumber":"Number","docDate":"Date","docDue":"Due date","docValid":"Valid until","docClient":"Client name *","docClientPhone":"Client phone / WhatsApp","docClientEmail":"Client email","docClientAddress":"Client address","docStatus":"Status","docItems":"Items","docAddProduct":"Add from products","docAddCustom":"Add custom item","docDesc":"Description (English)","docDescAr":"Description (Arabic, auto)","docQty":"Qty","docUnitPrice":"Unit price (SAR)","docDiscPct":"Discount %","docLineTotal":"Line total","docSubtotal":"Subtotal","docDiscount":"Discount","docDelivery":"Delivery charge (SAR)","docVat":"VAT %","docVatAmount":"VAT","docTotal":"Total","docPaid":"Amount paid (SAR)","docBalance":"Balance due","docNotes":"Notes","docTermsDoc":"Terms for this document (optional, overrides settings)","docSave":"Save document","docCancel":"Cancel","docPreview":"Preview","docEdit":"Edit","docDuplicate":"Duplicate","docConvert":"Convert to invoice","docDownloadPdf":"Download PDF","docDownloadHtml":"Download HTML","docWhatsShare":"WhatsApp to client","docPrintHint":"In the print window choose “Save as PDF”.","docSavedToast":"Document saved ✦","docDeletedToast":"Document deleted ✦","docConvertedToast":"Quotation converted to invoice ✦","docErrClient":"Please add the client name and at least one item with a price.","docFromInquiry":"Fill client from inquiry","docChooseInquiry":"Choose an inquiry…","docDocLang":"Document language","docSettingsTitle":"Invoice & quotation settings","docSettingsText":"Every word and detail on the printed document comes from here. Write English — Arabic auto-translates on save if left empty (needs internet; please review).","dsCompany":"Company name (English)","dsCompanyAr":"Company name (Arabic, auto)","dsLogo":"Logo text","dsAddress":"Company address (English)","dsAddressAr":"Company address (Arabic, auto)","dsPhone":"Phone","dsWhats":"WhatsApp","dsEmail":"Email","dsWebsite":"Website","dsVatNo":"VAT number","dsCrNo":"CR number","dsBank":"Bank name","dsIban":"IBAN","dsAccount":"Account name","dsInvTitle":"Invoice title (English)","dsInvTitleAr":"Invoice title (Arabic, auto)","dsQuoTitle":"Quotation title (English)","dsQuoTitleAr":"Quotation title (Arabic, auto)","dsInvFooter":"Invoice footer text (English)","dsInvFooterAr":"Invoice footer text (Arabic, auto)","dsQuoFooter":"Quotation footer text (English)","dsQuoFooterAr":"Quotation footer text (Arabic, auto)","dsTerms":"Terms & conditions (English)","dsTermsAr":"Terms & conditions (Arabic, auto)","dsInvPrefix":"Invoice prefix","dsQuoPrefix":"Quotation prefix","dsNextInv":"Next invoice number","dsNextQuo":"Next quotation number","dsVat":"Default VAT %","dsCurrency":"Currency","dsSignName":"Signature name","dsSignTitle":"Signature title (English)","dsSignTitleAr":"Signature title (Arabic, auto)","dsSave":"Save settings","dsSavedToast":"Document settings saved ✦","docBilledTo":"Billed to","docPreparedFor":"Prepared for","docItemCol":"Item","docQtyCol":"Qty","docPriceCol":"Unit price","docDiscCol":"Disc.","docAmountCol":"Amount","docBankDetails":"Bank details","docSignature":"Signature","docThankYou":"Thank you for choosing AQIQ.","docTermsLabel":"Terms & conditions","docStatusDraft":"Draft","docStatusSent":"Sent","docStatusPaid":"Paid","docStatusPartial":"Partially paid","docStatusOverdue":"Overdue","docStatusAccepted":"Accepted","docStatusRejected":"Rejected","docStatusExpired":"Expired","docWhatsMsg":"Hello {client}, here is your {kind} {number} from AQIQ Furniture & Designs. Total: {total}. Please let us know if you have any questions. Thank you.","docKindInvoice":"invoice","docKindQuotation":"quotation"});
Object.assign(I18N.ar,{"tabDocs":"الفواتير وعروض الأسعار","docsTitle":"الفواتير وعروض الأسعار","docsText":"أنشئ عروض أسعار وفواتير بالريال السعودي، وحوّل عرض السعر إلى فاتورة، وعاين المستند بحجم A4 ونزّله PDF أو HTML. بيانات الشركة والشروط والضريبة والبنك قابلة للتعديل في الإعدادات.","docInvoices":"الفواتير","docQuotations":"عروض الأسعار","docSettings":"الإعدادات","docNewInvoice":"فاتورة جديدة","docNewQuotation":"عرض سعر جديد","docEmptyInvoice":"لا توجد فواتير بعد. أنشئ أول فاتورة.","docEmptyQuotation":"لا توجد عروض أسعار بعد. أنشئ أول عرض سعر.","docNumber":"الرقم","docDate":"التاريخ","docDue":"تاريخ الاستحقاق","docValid":"صالح حتى","docClient":"اسم العميل *","docClientPhone":"هاتف العميل / واتساب","docClientEmail":"بريد العميل","docClientAddress":"عنوان العميل","docStatus":"الحالة","docItems":"البنود","docAddProduct":"إضافة من المنتجات","docAddCustom":"إضافة بند مخصص","docDesc":"الوصف (بالإنجليزية)","docDescAr":"الوصف (بالعربية، تلقائي)","docQty":"الكمية","docUnitPrice":"سعر الوحدة (SAR)","docDiscPct":"الخصم %","docLineTotal":"إجمالي البند","docSubtotal":"المجموع الفرعي","docDiscount":"الخصم","docDelivery":"رسوم التوصيل (SAR)","docVat":"ضريبة القيمة المضافة %","docVatAmount":"الضريبة","docTotal":"الإجمالي","docPaid":"المبلغ المدفوع (SAR)","docBalance":"المبلغ المتبقي","docNotes":"ملاحظات","docTermsDoc":"شروط هذا المستند (اختياري، يتجاوز الإعدادات)","docSave":"حفظ المستند","docCancel":"إلغاء","docPreview":"معاينة","docEdit":"تعديل","docDuplicate":"نسخ","docConvert":"تحويل إلى فاتورة","docDownloadPdf":"تنزيل PDF","docDownloadHtml":"تنزيل HTML","docWhatsShare":"واتساب للعميل","docPrintHint":"في نافذة الطباعة اختر «حفظ بتنسيق PDF».","docSavedToast":"تم حفظ المستند ✦","docDeletedToast":"تم حذف المستند ✦","docConvertedToast":"تم تحويل عرض السعر إلى فاتورة ✦","docErrClient":"يرجى إضافة اسم العميل وبند واحد على الأقل بسعر.","docFromInquiry":"تعبئة العميل من طلب","docChooseInquiry":"اختر طلباً…","docDocLang":"لغة المستند","docSettingsTitle":"إعدادات الفواتير وعروض الأسعار","docSettingsText":"كل كلمة وتفصيل في المستند المطبوع يأتي من هنا. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة (تحتاج إنترنت؛ يرجى المراجعة).","dsCompany":"اسم الشركة (بالإنجليزية)","dsCompanyAr":"اسم الشركة (بالعربية، تلقائي)","dsLogo":"نص الشعار","dsAddress":"عنوان الشركة (بالإنجليزية)","dsAddressAr":"عنوان الشركة (بالعربية، تلقائي)","dsPhone":"الهاتف","dsWhats":"واتساب","dsEmail":"البريد الإلكتروني","dsWebsite":"الموقع","dsVatNo":"الرقم الضريبي","dsCrNo":"رقم السجل التجاري","dsBank":"اسم البنك","dsIban":"الآيبان IBAN","dsAccount":"اسم الحساب","dsInvTitle":"عنوان الفاتورة (بالإنجليزية)","dsInvTitleAr":"عنوان الفاتورة (بالعربية، تلقائي)","dsQuoTitle":"عنوان عرض السعر (بالإنجليزية)","dsQuoTitleAr":"عنوان عرض السعر (بالعربية، تلقائي)","dsInvFooter":"نص تذييل الفاتورة (بالإنجليزية)","dsInvFooterAr":"نص تذييل الفاتورة (بالعربية، تلقائي)","dsQuoFooter":"نص تذييل عرض السعر (بالإنجليزية)","dsQuoFooterAr":"نص تذييل عرض السعر (بالعربية، تلقائي)","dsTerms":"الشروط والأحكام (بالإنجليزية)","dsTermsAr":"الشروط والأحكام (بالعربية، تلقائي)","dsInvPrefix":"بادئة الفاتورة","dsQuoPrefix":"بادئة عرض السعر","dsNextInv":"رقم الفاتورة التالي","dsNextQuo":"رقم عرض السعر التالي","dsVat":"نسبة الضريبة الافتراضية %","dsCurrency":"العملة","dsSignName":"اسم التوقيع","dsSignTitle":"مسمى التوقيع (بالإنجليزية)","dsSignTitleAr":"مسمى التوقيع (بالعربية، تلقائي)","dsSave":"حفظ الإعدادات","dsSavedToast":"تم حفظ إعدادات المستندات ✦","docBilledTo":"فاتورة إلى","docPreparedFor":"مُعدّ لـ","docItemCol":"البند","docQtyCol":"الكمية","docPriceCol":"سعر الوحدة","docDiscCol":"الخصم","docAmountCol":"المبلغ","docBankDetails":"بيانات البنك","docSignature":"التوقيع","docThankYou":"شكراً لاختياركم عقيق.","docTermsLabel":"الشروط والأحكام","docStatusDraft":"مسودة","docStatusSent":"تم الإرسال","docStatusPaid":"مدفوعة","docStatusPartial":"مدفوعة جزئياً","docStatusOverdue":"متأخرة","docStatusAccepted":"مقبول","docStatusRejected":"مرفوض","docStatusExpired":"منتهي","docWhatsMsg":"مرحباً {client}، إليك {kind} رقم {number} من عقيق للأثاث والتصميم. الإجمالي: {total}. أخبرنا إن كان لديك أي استفسار. شكراً لك.","docKindInvoice":"فاتورة","docKindQuotation":"عرض سعر"});

(function(){
var DOC_STATUSES={invoice:["Draft","Sent","Paid","Partial","Overdue"],quotation:["Draft","Sent","Accepted","Rejected","Expired"]};
function docDefaultSettings(){
 var c=(typeof CONTACT!=="undefined"&&CONTACT)?CONTACT:{};
 return {company:c.business||"AQIQ Furniture & Designs",companyAr:"عقيق للأثاث والتصميم",logoText:"A.QIQ",
  address:[c.address,c.city].filter(Boolean).join(", "),addressAr:"",phone:c.phone||"",whatsapp:c.whatsapp||"",
  email:c.email||"",website:"",vatNumber:"",crNumber:"",bankName:"",iban:"",accountName:"",
  invoiceTitle:"Tax Invoice",invoiceTitleAr:"فاتورة ضريبية",quotationTitle:"Quotation",quotationTitleAr:"عرض سعر",
  invoiceFooter:"Thank you for choosing AQIQ. We hope you live beautifully with your new pieces.",
  invoiceFooterAr:"شكراً لاختياركم عقيق. نتمنى أن تعيشوا بجمال مع قطعكم الجديدة.",
  quotationFooter:"This quotation is valid until the date shown above. Prices are in Saudi Riyal (SAR).",
  quotationFooterAr:"هذا العرض صالح حتى التاريخ الموضح أعلاه. الأسعار بالريال السعودي.",
  terms:"1. A deposit confirms the order; the balance is due on delivery unless agreed otherwise.\n2. Delivery and installation are scheduled with our team after confirmation.\n3. Custom-made pieces cannot be returned unless there is a manufacturing defect.\n4. Our pieces carry a ten-year craft warranty on frames, joinery and finishes.",
  termsAr:"١. يؤكد العربون الطلب؛ ويستحق الرصيد عند التسليم ما لم يُتفق على غير ذلك.\n٢. يتم جدولة التوصيل والتركيب مع فريقنا بعد التأكيد.\n٣. لا يمكن إرجاع القطع المصنوعة حسب الطلب إلا في حال وجود عيب تصنيع.\n٤. تتمتع قطعنا بضمان حرفي لمدة عشر سنوات على الهياكل والوصلات والتشطيبات.",
  invoicePrefix:"INV-",quotationPrefix:"QUO-",nextInvoice:1,nextQuotation:1,defaultVat:15,currency:"SAR",
  signatureName:"",signatureTitle:"AQIQ Furniture & Designs",signatureTitleAr:"عقيق للأثاث والتصميم"};
}
var DOC_SETTINGS=docDefaultSettings();
try{var _ds=JSON.parse(localStorage.getItem("aqiq-doc-settings-v1")||"null");if(_ds&&typeof _ds==="object")Object.assign(DOC_SETTINGS,_ds);}catch(e){}
var DOCUMENTS=[];
try{var _dc=JSON.parse(localStorage.getItem("aqiq-documents-v1")||"[]");if(Array.isArray(_dc))DOCUMENTS=_dc.filter(function(d){return d&&d.id&&d.type&&Array.isArray(d.items);});}catch(e){}
function saveDocs(){try{localStorage.setItem("aqiq-documents-v1",JSON.stringify(DOCUMENTS));}catch(e){}}
function saveDocSettings(){try{localStorage.setItem("aqiq-doc-settings-v1",JSON.stringify(DOC_SETTINGS));}catch(e){}}
var docView="invoice",editingDocId=null,docDraftItems=[],previewDocId=null,previewLang=null;
function r2(n){return Math.round((+n||0)*100)/100;}
function docMoney(n){return (DOC_SETTINGS.currency||"SAR")+" "+r2(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
function docTotals(d){
 var sub=0,disc=0;
 (d.items||[]).forEach(function(it){var gross=(+it.qty||0)*(+it.price||0);sub+=gross;disc+=gross*Math.min(100,Math.max(0,+it.discount||0))/100;});
 var delivery=Math.max(0,+d.delivery||0);
 var taxable=Math.max(0,sub-disc+delivery);
 var vat=r2(taxable*Math.max(0,+d.vatRate||0)/100);
 var total=r2(taxable+vat),paid=r2(Math.max(0,+d.paid||0));
 return {subtotal:r2(sub),discount:r2(disc),delivery:r2(delivery),taxable:r2(taxable),vat:vat,total:total,paid:paid,balance:r2(Math.max(0,total-paid))};
}
function docStatusLabel(s){return t("docStatus"+s)||s;}
function nextDocNumber(type){
 var s=DOC_SETTINGS,prefix=type==="invoice"?(s.invoicePrefix||"INV-"):(s.quotationPrefix||"QUO-");
 var n=type==="invoice"?(+s.nextInvoice||1):(+s.nextQuotation||1);
 return prefix+String(n).padStart(4,"0");
}
function bumpDocNumber(type){
 if(type==="invoice")DOC_SETTINGS.nextInvoice=(+DOC_SETTINGS.nextInvoice||1)+1;
 else DOC_SETTINGS.nextQuotation=(+DOC_SETTINGS.nextQuotation||1)+1;
 saveDocSettings();
}
function todayStr(offsetDays){var d=new Date();d.setDate(d.getDate()+(offsetDays||0));return d.toISOString().slice(0,10);}
function newDoc(type){
 return {id:"doc-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),type:type,number:nextDocNumber(type),
  date:todayStr(0),dueDate:todayStr(type==="invoice"?14:30),status:"Draft",
  client:{name:"",phone:"",email:"",address:""},items:[{desc:"",descAr:"",qty:1,price:0,discount:0}],
  delivery:0,vatRate:+DOC_SETTINGS.defaultVat||0,paid:0,notes:"",terms:"",createdAt:new Date().toISOString()};
}
function findDoc(id){return DOCUMENTS.filter(function(d){return d.id===id;})[0]||null;}

function renderDocs(){
 var panel=document.getElementById("dashDocsPanel");if(!panel)return;
 var ci=document.getElementById("docCountInvoice"),cq=document.getElementById("docCountQuotation");
 if(ci)ci.textContent=DOCUMENTS.filter(function(d){return d.type==="invoice";}).length;
 if(cq)cq.textContent=DOCUMENTS.filter(function(d){return d.type==="quotation";}).length;
 document.querySelectorAll("[data-doc-view]").forEach(function(b){
  var on=b.dataset.docView===docView;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));});
 var list=document.getElementById("docListWrap"),ed=document.getElementById("docEditorWrap"),
     st=document.getElementById("docSettingsWrap"),pv=document.getElementById("docPreviewWrap");
 if(docView==="settings"){list.hidden=true;ed.hidden=true;pv.hidden=true;st.hidden=false;renderDocSettings();return;}
 st.hidden=true;
 if(editingDocId!==null){list.hidden=true;pv.hidden=true;ed.hidden=false;return;}
 if(previewDocId){list.hidden=true;ed.hidden=true;pv.hidden=false;renderDocPreview();return;}
 ed.hidden=true;pv.hidden=true;list.hidden=false;renderDocList();
}
window.renderDocs=renderDocs;

function renderDocList(){
 var box=document.getElementById("docListWrap");if(!box)return;
 var type=docView,list=DOCUMENTS.filter(function(d){return d.type===type;});
 var head='<div class="form-btns" style="margin:14px 0"><button class="btn btn-gold" type="button" data-doc-new="'+type+'">'+esc(t(type==="invoice"?"docNewInvoice":"docNewQuotation"))+'</button></div>';
 if(!list.length){box.innerHTML=head+'<div class="empty"><span class="empty-ic" aria-hidden="true">✦</span><span class="serif">'+esc(t(type==="invoice"?"docEmptyInvoice":"docEmptyQuotation"))+'</span></div>';return;}
 box.innerHTML=head+list.map(function(d){
  var tot=docTotals(d);
  var meta=[esc(d.date||""),esc(t(type==="invoice"?"docDue":"docValid"))+": "+esc(d.dueDate||"—"),docMoney(tot.total)];
  if(type==="invoice")meta.push(esc(t("docBalance"))+": "+docMoney(tot.balance));
  return '<div class="dash-row doc-row"><div><h4><span dir="ltr">'+esc(d.number)+'</span> · '+esc(d.client&&d.client.name||"—")+'</h4>'+
   '<p class="meta">'+meta.join(" · ")+'</p></div>'+
   '<span class="status-pill status-'+esc(String(d.status||"Draft").toLowerCase())+'">'+esc(docStatusLabel(d.status))+'</span>'+
   '<span class="row-actions">'+
   '<button class="ctrl-btn" type="button" data-doc-preview="'+esc(d.id)+'">'+esc(t("docPreview"))+'</button>'+
   '<button class="ctrl-btn" type="button" data-doc-edit="'+esc(d.id)+'">'+esc(t("docEdit"))+'</button>'+
   '<button class="ctrl-btn" type="button" data-doc-duplicate="'+esc(d.id)+'">'+esc(t("docDuplicate"))+'</button>'+
   (type==="quotation"?'<button class="ctrl-btn" type="button" data-doc-convert="'+esc(d.id)+'">'+esc(t("docConvert"))+'</button>':"")+
   '<button class="del-btn" type="button" data-doc-delete="'+esc(d.id)+'">'+esc(t("delete"))+'</button></span></div>';
 }).join("");
}

function docField(id,label,value,attrs){
 return '<label class="field"><span>'+esc(label)+'</span><input id="'+id+'" value="'+esc(value==null?"":value)+'" '+(attrs||"")+"></label>";
}
function renderDocEditor(d){
 var box=document.getElementById("docEditorWrap");if(!box)return;
 docDraftItems=JSON.parse(JSON.stringify(d.items&&d.items.length?d.items:[{desc:"",descAr:"",qty:1,price:0,discount:0}]));
 var statuses=DOC_STATUSES[d.type].map(function(s){return '<option value="'+s+'"'+(d.status===s?" selected":"")+'>'+esc(docStatusLabel(s))+'</option>';}).join("");
 var prodOpts=(typeof PRODUCTS!=="undefined"?PRODUCTS:[]).map(function(p){return '<option value="'+esc(p.id)+'">'+esc(prodName(p))+" — "+docMoney(salePrice(p))+"</option>";}).join("");
 var inqOpts=(typeof INQUIRIES!=="undefined"?INQUIRIES:[]).map(function(q){return '<option value="'+esc(q.id)+'">'+esc(q.name)+" · "+esc(q.phone||"")+"</option>";}).join("");
 box.innerHTML='<form id="docForm"><div class="add-grid">'+
  docField("docNumber",t("docNumber"),d.number,'dir="ltr"')+
  docField("docDate",t("docDate"),d.date,'type="date"')+
  docField("docDue",t(d.type==="invoice"?"docDue":"docValid"),d.dueDate,'type="date"')+
  '<label class="field"><span>'+esc(t("docStatus"))+'</span><select id="docStatus">'+statuses+"</select></label>"+
  (inqOpts?'<label class="field wide"><span>'+esc(t("docFromInquiry"))+'</span><select id="docInquiry"><option value="">'+esc(t("docChooseInquiry"))+"</option>"+inqOpts+"</select></label>":"")+
  docField("docClientName",t("docClient"),d.client.name)+
  docField("docClientPhone",t("docClientPhone"),d.client.phone,'type="tel" dir="ltr"')+
  docField("docClientEmail",t("docClientEmail"),d.client.email,'type="email" dir="ltr"')+
  '<label class="field wide"><span>'+esc(t("docClientAddress"))+'</span><input id="docClientAddress" value="'+esc(d.client.address||"")+'"></label>'+
  "</div>"+
  '<h4 class="dash-sec">'+esc(t("docItems"))+"</h4>"+
  '<div class="form-btns"><label class="field" style="flex:1 1 260px"><span>'+esc(t("docAddProduct"))+'</span><select id="docProductPick">'+prodOpts+'</select></label>'+
  '<button class="ctrl-btn" type="button" id="docAddProductBtn">+ '+esc(t("docAddProduct"))+"</button>"+
  '<button class="ctrl-btn" type="button" id="docAddCustomBtn">+ '+esc(t("docAddCustom"))+"</button></div>"+
  '<div id="docItemsWrap"></div>'+
  '<div class="add-grid" style="margin-top:14px">'+
  docField("docDelivery",t("docDelivery"),d.delivery,'type="number" min="0" step="0.01"')+
  docField("docVatRate",t("docVat"),d.vatRate,'type="number" min="0" max="100" step="0.01"')+
  (d.type==="invoice"?docField("docPaid",t("docPaid"),d.paid,'type="number" min="0" step="0.01"'):"")+
  '<label class="field wide"><span>'+esc(t("docNotes"))+'</span><textarea id="docNotes" rows="2">'+esc(d.notes||"")+"</textarea></label>"+
  '<label class="field wide"><span>'+esc(t("docTermsDoc"))+'</span><textarea id="docTerms" rows="3">'+esc(d.terms||"")+"</textarea></label>"+
  "</div>"+
  '<div class="doc-totals" id="docTotalsBox"></div>'+
  '<div class="form-btns"><button class="btn btn-gold" type="submit">'+esc(t("docSave"))+"</button>"+
  '<button class="ctrl-btn" type="button" id="docAutoArBtn">'+esc(t("autoTranslate"))+"</button>"+
  '<button class="ctrl-btn" type="button" id="docCancelBtn">'+esc(t("docCancel"))+"</button></div>"+
  '<p class="translate-status" data-translate-status></p><p class="form-err" id="docErr" role="alert"></p></form>';
 renderDocItems();updateDocTotalsBox(d.type);
 var inqSel=document.getElementById("docInquiry");
 if(inqSel)inqSel.addEventListener("change",function(){
  var q=(typeof INQUIRIES!=="undefined"?INQUIRIES:[]).filter(function(x){return x.id===this.value;})[0];if(!q)return;
  document.getElementById("docClientName").value=q.name||"";
  document.getElementById("docClientPhone").value=q.phone||"";
  document.getElementById("docClientEmail").value=q.email||"";
  document.getElementById("docClientAddress").value=q.city||"";
 });
 document.getElementById("docAddProductBtn").addEventListener("click",function(){
  var p=(typeof byId!=="undefined")?byId[document.getElementById("docProductPick").value]:null;if(!p)return;
  docDraftItems.push({desc:p.name,descAr:p.nameAr||"",qty:1,price:salePrice(p),discount:0});
  renderDocItems();updateDocTotalsBox(d.type);
 });
 document.getElementById("docAddCustomBtn").addEventListener("click",function(){
  docDraftItems.push({desc:"",descAr:"",qty:1,price:0,discount:0});renderDocItems();updateDocTotalsBox(d.type);
 });
 document.getElementById("docCancelBtn").addEventListener("click",function(){editingDocId=null;renderDocs();});
 document.getElementById("docAutoArBtn").addEventListener("click",function(){autoTranslateDocItems(true);});
 ["docDelivery","docVatRate","docPaid"].forEach(function(id){
  var el=document.getElementById(id);if(el)el.addEventListener("input",function(){updateDocTotalsBox(d.type);});});
 document.getElementById("docForm").addEventListener("submit",function(e){e.preventDefault();saveDocFromForm(d);});
}
function renderDocItems(){
 var wrap=document.getElementById("docItemsWrap");if(!wrap)return;
 wrap.innerHTML=docDraftItems.map(function(it,i){
  var line=r2((+it.qty||0)*(+it.price||0)*(1-Math.min(100,Math.max(0,+it.discount||0))/100));
  return '<div class="doc-item-row" data-doc-item="'+i+'">'+
   '<label class="field doc-item-desc"><span>'+esc(t("docDesc"))+'</span><input data-it="desc" value="'+esc(it.desc||"")+'"></label>'+
   '<label class="field doc-item-desc"><span>'+esc(t("docDescAr"))+'</span><input data-it="descAr" dir="rtl" value="'+esc(it.descAr||"")+'"></label>'+
   '<label class="field"><span>'+esc(t("docQty"))+'</span><input data-it="qty" type="number" min="0" step="0.01" value="'+esc(it.qty)+'"></label>'+
   '<label class="field"><span>'+esc(t("docUnitPrice"))+'</span><input data-it="price" type="number" min="0" step="0.01" value="'+esc(it.price)+'"></label>'+
   '<label class="field"><span>'+esc(t("docDiscPct"))+'</span><input data-it="discount" type="number" min="0" max="100" step="0.01" value="'+esc(it.discount||0)+'"></label>'+
   '<div class="field"><span>'+esc(t("docLineTotal"))+'</span><strong class="doc-line-total" dir="ltr">'+docMoney(line)+"</strong></div>"+
   '<button class="del-btn" type="button" data-doc-item-remove="'+i+'" aria-label="'+esc(t("delete"))+'">✕</button></div>';
 }).join("");
 wrap.querySelectorAll("[data-doc-item]").forEach(function(row){
  var i=+row.dataset.docItem;
  row.querySelectorAll("[data-it]").forEach(function(inp){
   inp.addEventListener("input",function(){
    var k=inp.dataset.it;
    docDraftItems[i][k]=(k==="desc"||k==="descAr")?inp.value:(+inp.value||0);
    var it=docDraftItems[i];
    var lt=row.querySelector(".doc-line-total");
    if(lt)lt.textContent=docMoney(r2((+it.qty||0)*(+it.price||0)*(1-Math.min(100,Math.max(0,+it.discount||0))/100)));
    var cur=editingDocId&&editingDocId!=="new"?findDoc(editingDocId):null;
    updateDocTotalsBox(cur?cur.type:docView);
   });
  });
 });
 wrap.querySelectorAll("[data-doc-item-remove]").forEach(function(b){
  b.addEventListener("click",function(){
   docDraftItems.splice(+b.dataset.docItemRemove,1);
   if(!docDraftItems.length)docDraftItems.push({desc:"",descAr:"",qty:1,price:0,discount:0});
   renderDocItems();updateDocTotalsBox(docView);
  });
 });
}
function draftTotals(type){
 var del=document.getElementById("docDelivery"),vat=document.getElementById("docVatRate"),paid=document.getElementById("docPaid");
 return docTotals({items:docDraftItems,delivery:del?+del.value||0:0,vatRate:vat?+vat.value||0:0,paid:paid?+paid.value||0:0});
}
function updateDocTotalsBox(type){
 var box=document.getElementById("docTotalsBox");if(!box)return;
 var tot=draftTotals(type),vatEl=document.getElementById("docVatRate");
 box.innerHTML=
  '<div><span>'+esc(t("docSubtotal"))+'</span><b dir="ltr">'+docMoney(tot.subtotal)+"</b></div>"+
  (tot.discount?'<div><span>'+esc(t("docDiscount"))+'</span><b dir="ltr">− '+docMoney(tot.discount)+"</b></div>":"")+
  (tot.delivery?'<div><span>'+esc(t("docDelivery"))+'</span><b dir="ltr">'+docMoney(tot.delivery)+"</b></div>":"")+
  '<div><span>'+esc(t("docVatAmount"))+" ("+esc(vatEl?vatEl.value:0)+"%)</span><b dir=\"ltr\">"+docMoney(tot.vat)+"</b></div>"+
  '<div class="doc-grand"><span>'+esc(t("docTotal"))+'</span><b dir="ltr">'+docMoney(tot.total)+"</b></div>"+
  (type==="invoice"?'<div><span>'+esc(t("docPaid"))+'</span><b dir="ltr">'+docMoney(tot.paid)+"</b></div>"+
   '<div><span>'+esc(t("docBalance"))+'</span><b dir="ltr">'+docMoney(tot.balance)+"</b></div>":"");
}
function autoTranslateDocItems(force){
 var form=document.getElementById("docForm");
 var rows=document.querySelectorAll("[data-doc-item]");
 var pairs=[];
 rows.forEach(function(row,i){
  var en=row.querySelector('[data-it="desc"]'),ar=row.querySelector('[data-it="descAr"]');
  if(en&&ar)pairs.push([en.value.trim(),ar]);
 });
 return autoFillArabic(pairs,form,!!force).then(function(){
  rows.forEach(function(row,i){
   var ar=row.querySelector('[data-it="descAr"]');
   if(ar&&docDraftItems[i])docDraftItems[i].descAr=ar.value;
  });
 });
}
async function saveDocFromForm(d){
 var err=document.getElementById("docErr");
 var name=document.getElementById("docClientName").value.trim();
 var items=docDraftItems.filter(function(it){return (it.desc||"").trim()&&(+it.price||0)>0&&(+it.qty||0)>0;});
 if(!name||!items.length){err.textContent=t("docErrClient");return;}
 err.textContent="";
 await autoTranslateDocItems(false);
 items=docDraftItems.filter(function(it){return (it.desc||"").trim()&&(+it.price||0)>0&&(+it.qty||0)>0;});
 var isNew=editingDocId==="new";
 var doc=isNew?d:(findDoc(editingDocId)||d);
 doc.type=d.type;
 doc.number=document.getElementById("docNumber").value.trim()||doc.number;
 doc.date=document.getElementById("docDate").value||todayStr(0);
 doc.dueDate=document.getElementById("docDue").value||"";
 doc.status=document.getElementById("docStatus").value;
 doc.client={name:name,phone:document.getElementById("docClientPhone").value.trim(),
  email:document.getElementById("docClientEmail").value.trim(),
  address:document.getElementById("docClientAddress").value.trim()};
 doc.items=items.map(function(it){return {desc:it.desc.trim(),descAr:(it.descAr||"").trim(),qty:+it.qty||1,price:r2(it.price),discount:Math.min(100,Math.max(0,+it.discount||0))};});
 doc.delivery=r2(document.getElementById("docDelivery").value);
 doc.vatRate=Math.min(100,Math.max(0,+document.getElementById("docVatRate").value||0));
 var paidEl=document.getElementById("docPaid");doc.paid=paidEl?r2(paidEl.value):0;
 doc.notes=document.getElementById("docNotes").value.trim();
 doc.terms=document.getElementById("docTerms").value.trim();
 doc.updatedAt=new Date().toISOString();
 if(isNew){DOCUMENTS.unshift(doc);bumpDocNumber(doc.type);}
 saveDocs();editingDocId=null;docView=doc.type;previewDocId=doc.id;previewLang=null;
 renderDocs();toast(t("docSavedToast"));
}

/* ----- Settings ----- */
var DOC_SETTING_FIELDS=[
 ["company","dsCompany"],["companyAr","dsCompanyAr","rtl"],["logoText","dsLogo"],
 ["address","dsAddress"],["addressAr","dsAddressAr","rtl"],["phone","dsPhone","ltr"],
 ["whatsapp","dsWhats","ltr"],["email","dsEmail","ltr"],["website","dsWebsite","ltr"],
 ["vatNumber","dsVatNo","ltr"],["crNumber","dsCrNo","ltr"],["bankName","dsBank"],
 ["iban","dsIban","ltr"],["accountName","dsAccount"],
 ["invoiceTitle","dsInvTitle"],["invoiceTitleAr","dsInvTitleAr","rtl"],
 ["quotationTitle","dsQuoTitle"],["quotationTitleAr","dsQuoTitleAr","rtl"],
 ["invoicePrefix","dsInvPrefix","ltr"],["quotationPrefix","dsQuoPrefix","ltr"],
 ["nextInvoice","dsNextInv","number"],["nextQuotation","dsNextQuo","number"],
 ["defaultVat","dsVat","number"],["currency","dsCurrency","ltr"],
 ["signatureName","dsSignName"],["signatureTitle","dsSignTitle"],["signatureTitleAr","dsSignTitleAr","rtl"]];
var DOC_SETTING_AREAS=[["invoiceFooter","dsInvFooter"],["invoiceFooterAr","dsInvFooterAr","rtl"],
 ["quotationFooter","dsQuoFooter"],["quotationFooterAr","dsQuoFooterAr","rtl"],
 ["terms","dsTerms"],["termsAr","dsTermsAr","rtl"]];
function renderDocSettings(){
 var box=document.getElementById("docSettingsWrap");if(!box)return;
 box.innerHTML='<h4 class="dash-sec">'+esc(t("docSettingsTitle"))+'</h4><p class="dash-sec-sub">'+esc(t("docSettingsText"))+"</p>"+
 '<form id="docSettingsForm"><div class="add-grid">'+
 DOC_SETTING_FIELDS.map(function(f){
  var attrs=f[2]==="rtl"?'dir="rtl"':f[2]==="ltr"?'dir="ltr"':f[2]==="number"?'type="number" min="0" step="1" dir="ltr"':"";
  return '<label class="field"><span>'+esc(t(f[1]))+'</span><input id="ds-'+f[0]+'" value="'+esc(DOC_SETTINGS[f[0]]==null?"":DOC_SETTINGS[f[0]])+'" '+attrs+"></label>";
 }).join("")+
 DOC_SETTING_AREAS.map(function(f){
  return '<label class="field wide"><span>'+esc(t(f[1]))+'</span><textarea id="ds-'+f[0]+'" rows="3" '+(f[2]==="rtl"?'dir="rtl"':"")+">"+esc(DOC_SETTINGS[f[0]]||"")+"</textarea></label>";
 }).join("")+
 '</div><div class="form-btns"><button class="btn btn-gold" type="submit">'+esc(t("dsSave"))+"</button>"+
 '<button class="ctrl-btn" type="button" id="dsAutoArBtn">'+esc(t("autoTranslate"))+"</button></div>"+
 '<p class="translate-status" data-translate-status></p></form>';
 function pairs(force){
  return [["company","companyAr"],["address","addressAr"],["invoiceTitle","invoiceTitleAr"],
   ["quotationTitle","quotationTitleAr"],["invoiceFooter","invoiceFooterAr"],
   ["quotationFooter","quotationFooterAr"],["terms","termsAr"],["signatureTitle","signatureTitleAr"]]
   .map(function(pr){var en=document.getElementById("ds-"+pr[0]),ar=document.getElementById("ds-"+pr[1]);
    return [en?en.value.trim():"",ar];});
 }
 document.getElementById("dsAutoArBtn").addEventListener("click",function(){
  autoFillArabic(pairs(),document.getElementById("docSettingsForm"),true);});
 document.getElementById("docSettingsForm").addEventListener("submit",async function(e){
  e.preventDefault();
  await autoFillArabic(pairs(),this,false);
  DOC_SETTING_FIELDS.concat(DOC_SETTING_AREAS).forEach(function(f){
   var el=document.getElementById("ds-"+f[0]);if(!el)return;
   DOC_SETTINGS[f[0]]=f[2]==="number"?(+el.value||0):el.value.trim();
  });
  if(!DOC_SETTINGS.currency)DOC_SETTINGS.currency="SAR";
  saveDocSettings();toast(t("dsSavedToast"));renderDocs();
 });
}

/* ----- A4 document ----- */
function docText(en,ar,lang){return lang==="ar"&&(ar||"").trim()?ar:en;}
function docHtml(d,lang,standalone){
 var s=DOC_SETTINGS,tot=docTotals(d),ar=lang==="ar";
 var title=d.type==="invoice"?docText(s.invoiceTitle,s.invoiceTitleAr,lang):docText(s.quotationTitle,s.quotationTitleAr,lang);
 var footer=d.type==="invoice"?docText(s.invoiceFooter,s.invoiceFooterAr,lang):docText(s.quotationFooter,s.quotationFooterAr,lang);
 var terms=(d.terms||"").trim()||docText(s.terms,s.termsAr,lang);
 var company=docText(s.company,s.companyAr,lang);
 var rows=d.items.map(function(it,i){
  var line=r2((+it.qty||0)*(+it.price||0)*(1-Math.min(100,Math.max(0,+it.discount||0))/100));
  return "<tr><td>"+(i+1)+"</td><td>"+esc(docText(it.desc,it.descAr,lang))+"</td>"+
   '<td class="num">'+esc(it.qty)+'</td><td class="num">'+docMoney(it.price)+"</td>"+
   '<td class="num">'+(+it.discount?esc(it.discount)+"%":"—")+'</td><td class="num">'+docMoney(line)+"</td></tr>";
 }).join("");
 var bank=(s.bankName||s.iban||s.accountName)?
  '<div class="doc-bank"><h4>'+esc(t("docBankDetails"))+"</h4>"+
  (s.bankName?"<p>"+esc(s.bankName)+"</p>":"")+
  (s.accountName?"<p>"+esc(s.accountName)+"</p>":"")+
  (s.iban?'<p dir="ltr">IBAN: '+esc(s.iban)+"</p>":"")+"</div>":"";
 var html='<div class="a4-doc" dir="'+(ar?"rtl":"ltr")+'" lang="'+lang+'">'+
  '<div class="a4-head"><div>'+(((typeof CONTACT!=="undefined"&&CONTACT.logo)||(window.__AQIQ_LOGO&&window.__AQIQ_LOGO.light))?'<img class="a4-logo-img" alt="'+esc(company)+'" src="'+esc((typeof CONTACT!=="undefined"&&CONTACT.logo)||window.__AQIQ_LOGO.light)+'">':'<div class="a4-logo">'+esc(s.logoText||"A.QIQ")+"</div>")+
  '<div class="a4-company">'+esc(company)+"</div>"+
  (docText(s.address,s.addressAr,lang)?"<p>"+esc(docText(s.address,s.addressAr,lang))+"</p>":"")+
  (s.phone?'<p dir="ltr">'+esc(s.phone)+"</p>":"")+
  (s.whatsapp?'<p dir="ltr">WhatsApp: '+esc(s.whatsapp)+"</p>":"")+
  (s.email?'<p dir="ltr">'+esc(s.email)+"</p>":"")+
  (s.website?'<p dir="ltr">'+esc(s.website)+"</p>":"")+
  (s.vatNumber?"<p>"+esc(t("dsVatNo"))+': <span dir="ltr">'+esc(s.vatNumber)+"</span></p>":"")+
  (s.crNumber?"<p>"+esc(t("dsCrNo"))+': <span dir="ltr">'+esc(s.crNumber)+"</span></p>":"")+
  '</div><div class="a4-title"><h1>'+esc(title)+'</h1><p class="a4-num" dir="ltr">'+esc(d.number)+"</p>"+
  "<p>"+esc(t("docDate"))+": "+esc(d.date||"")+"</p>"+
  (d.dueDate?"<p>"+esc(t(d.type==="invoice"?"docDue":"docValid"))+": "+esc(d.dueDate)+"</p>":"")+
  '<p><span class="a4-status">'+esc(docStatusLabel(d.status))+"</span></p></div></div>"+
  '<div class="a4-client"><h4>'+esc(t(d.type==="invoice"?"docBilledTo":"docPreparedFor"))+"</h4>"+
  "<p><b>"+esc(d.client.name)+"</b></p>"+
  (d.client.address?"<p>"+esc(d.client.address)+"</p>":"")+
  (d.client.phone?'<p dir="ltr">'+esc(d.client.phone)+"</p>":"")+
  (d.client.email?'<p dir="ltr">'+esc(d.client.email)+"</p>":"")+"</div>"+
  '<table class="a4-table"><thead><tr><th>#</th><th>'+esc(t("docItemCol"))+"</th><th>"+esc(t("docQtyCol"))+"</th><th>"+esc(t("docPriceCol"))+"</th><th>"+esc(t("docDiscCol"))+"</th><th>"+esc(t("docAmountCol"))+"</th></tr></thead><tbody>"+rows+"</tbody></table>"+
  '<div class="a4-bottom"><div class="a4-notes">'+
  (d.notes?"<h4>"+esc(t("docNotes"))+"</h4><p>"+esc(d.notes)+"</p>":"")+bank+
  (terms?"<h4>"+esc(t("docTermsLabel"))+'</h4><p class="a4-terms">'+esc(terms)+"</p>":"")+
  '</div><div class="a4-totals">'+
  "<div><span>"+esc(t("docSubtotal"))+'</span><b dir="ltr">'+docMoney(tot.subtotal)+"</b></div>"+
  (tot.discount?"<div><span>"+esc(t("docDiscount"))+'</span><b dir="ltr">− '+docMoney(tot.discount)+"</b></div>":"")+
  (tot.delivery?"<div><span>"+esc(t("docDelivery"))+'</span><b dir="ltr">'+docMoney(tot.delivery)+"</b></div>":"")+
  "<div><span>"+esc(t("docVatAmount"))+" ("+esc(d.vatRate)+"%)</span><b dir=\"ltr\">"+docMoney(tot.vat)+"</b></div>"+
  '<div class="a4-grand"><span>'+esc(t("docTotal"))+'</span><b dir="ltr">'+docMoney(tot.total)+"</b></div>"+
  (d.type==="invoice"?"<div><span>"+esc(t("docPaid"))+'</span><b dir="ltr">'+docMoney(tot.paid)+"</b></div>"+
   "<div><span>"+esc(t("docBalance"))+'</span><b dir="ltr">'+docMoney(tot.balance)+"</b></div>":"")+
  "</div></div>"+
  '<div class="a4-sign"><p>'+esc(t("docSignature"))+'</p><div class="a4-sign-line"></div>'+
  (s.signatureName?"<p><b>"+esc(s.signatureName)+"</b></p>":"")+
  (docText(s.signatureTitle,s.signatureTitleAr,lang)?"<p>"+esc(docText(s.signatureTitle,s.signatureTitleAr,lang))+"</p>":"")+"</div>"+
  '<div class="a4-foot">'+esc(footer)+"</div></div>";
 if(!standalone)return html;
 return "<!doctype html><html lang=\""+lang+"\" dir=\""+(ar?"rtl":"ltr")+"\"><head><meta charset=\"utf-8\">"+
  "<title>"+esc(d.number)+" — "+esc(company)+"</title><style>"+DOC_CSS+"</style></head><body>"+html+"</body></html>";
}
var DOC_CSS=
"body{margin:0;background:#e9e2d2;font-family:Jost,'IBM Plex Sans Arabic',system-ui,sans-serif}"+
".a4-doc{background:#fffdf7;color:#241d12;width:210mm;min-height:296mm;margin:18px auto;padding:16mm 15mm;box-sizing:border-box;box-shadow:0 12px 44px rgba(0,0,0,.28)}"+
".a4-head{display:flex;justify-content:space-between;gap:24px;border-bottom:2px solid #c9a45c;padding-bottom:16px}"+
".a4-logo-img{width:196px;height:auto;display:block;margin-bottom:6px}"+
".a4-logo{font-family:'Cormorant Garamond',Georgia,serif;font-size:38px;letter-spacing:.14em;color:#171207}"+
".a4-company{font-size:15px;font-weight:600;letter-spacing:.06em;color:#8a6d35;margin:2px 0 8px}"+
".a4-head p{margin:2px 0;font-size:12.5px;color:#5c5142}"+
".a4-title{text-align:end}.a4-title h1{font-family:'Cormorant Garamond',Georgia,serif;font-size:34px;margin:0;color:#171207}"+
".a4-num{font-size:16px;font-weight:600;color:#8a6d35}.a4-status{border:1px solid #c9a45c;color:#8a6d35;padding:2px 10px;border-radius:99px;font-size:11px;letter-spacing:.14em;text-transform:uppercase}"+
".a4-client{margin:20px 0}.a4-client h4,.a4-notes h4{font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#8a6d35;margin:0 0 8px}"+
".a4-client p{margin:2px 0;font-size:14px}"+
".a4-table{width:100%;border-collapse:collapse;margin:10px 0 20px;font-size:13.5px}"+
".a4-table th{background:#171207;color:#e6c987;text-align:start;padding:10px;font-size:11px;letter-spacing:.18em;text-transform:uppercase}"+
".a4-table td{padding:10px;border-bottom:1px solid #e4d9c2}.a4-table .num{text-align:end;white-space:nowrap}"+
".a4-bottom{display:flex;gap:28px;justify-content:space-between;align-items:flex-start}"+
".a4-notes{flex:1;font-size:12.5px;color:#5c5142}.a4-notes p{margin:2px 0 12px;white-space:pre-line}.a4-terms{font-size:11.5px}"+
".a4-totals{min-width:250px;font-size:14px}.a4-totals div{display:flex;justify-content:space-between;gap:24px;padding:6px 0;border-bottom:1px solid #eee3cb}"+
".a4-grand{font-size:18px;color:#8a6d35;border-top:2px solid #c9a45c!important;border-bottom:2px solid #c9a45c!important}"+
".a4-sign{margin-top:44px;width:240px;font-size:13px}.a4-sign-line{border-bottom:1px solid #8a6d35;height:36px;margin-bottom:8px}"+
".a4-foot{margin-top:34px;border-top:1px solid #e4d9c2;padding-top:12px;text-align:center;font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:16px;color:#8a6d35}"+
"@media print{body{background:#fff}.a4-doc{box-shadow:none;margin:0;width:auto;min-height:auto}}"+
"@page{size:A4;margin:10mm}";
function renderDocPreview(){
 var box=document.getElementById("docPreviewWrap");if(!box)return;
 var d=findDoc(previewDocId);if(!d){previewDocId=null;renderDocs();return;}
 var lang=previewLang||LANG,tot=docTotals(d);
 box.innerHTML='<div class="form-btns doc-preview-actions">'+
  '<button class="ctrl-btn" type="button" data-doc-back>← '+esc(t("docCancel"))+"</button>"+
  '<label class="field" style="min-width:170px"><span>'+esc(t("docDocLang"))+'</span><select id="docLangSel">'+
  '<option value="en"'+(lang==="en"?" selected":"")+'>English</option><option value="ar"'+(lang==="ar"?" selected":"")+'>العربية</option></select></label>'+
  '<button class="btn btn-gold" type="button" data-doc-pdf>'+esc(t("docDownloadPdf"))+"</button>"+
  '<button class="ctrl-btn" type="button" data-doc-html>'+esc(t("docDownloadHtml"))+"</button>"+
  '<button class="ctrl-btn" type="button" data-doc-whats>'+esc(t("docWhatsShare"))+"</button>"+
  '<button class="ctrl-btn" type="button" data-doc-edit="'+esc(d.id)+'">'+esc(t("docEdit"))+"</button></div>"+
  '<p class="dash-sec-sub">'+esc(t("docPrintHint"))+"</p>"+
  '<div class="doc-preview-scroll"><div id="docPrintArea">'+docHtml(d,lang,false)+"</div></div>";
 var sel=document.getElementById("docLangSel");
 if(sel)sel.addEventListener("change",function(){previewLang=this.value;renderDocPreview();});
}
function downloadDocHtml(d,lang){
 var blob=new Blob([docHtml(d,lang,true)],{type:"text/html;charset=utf-8"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=d.number+".html";document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
}
function printDoc(d,lang){
 var w=window.open("","_blank");
 if(w){
  w.document.open();w.document.write(docHtml(d,lang,true));w.document.close();
  w.focus();setTimeout(function(){try{w.print();}catch(e){}},350);
  return;
 }
 var area=document.getElementById("docPrintArea");
 if(!area){previewDocId=d.id;previewLang=lang;renderDocs();}
 document.body.classList.add("printing-doc");
 setTimeout(function(){window.print();setTimeout(function(){document.body.classList.remove("printing-doc");},400);},60);
}
function whatsDoc(d){
 var tot=docTotals(d);
 var msg=t("docWhatsMsg").replace("{client}",d.client.name)
  .replace("{kind}",t(d.type==="invoice"?"docKindInvoice":"docKindQuotation"))
  .replace("{number}",d.number).replace("{total}",docMoney(tot.total));
 var digits=String(d.client.phone||"").replace(/\D/g,"");
 if(digits.length<7)digits=String(DOC_SETTINGS.whatsapp||"").replace(/\D/g,"");
 if(digits.length<7&&typeof waDigits==="function")digits=waDigits();
 if(digits.length<7){toast(esc(t("whatsNotSet")));return;}
 window.open("https://wa.me/"+digits+"?text="+encodeURIComponent(msg),"_blank","noopener");
}

/* ----- Panel events ----- */
var docsPanel=document.getElementById("dashDocsPanel");
if(docsPanel){
 docsPanel.addEventListener("click",function(e){
  var view=e.target.closest("[data-doc-view]");
  if(view){docView=view.dataset.docView;editingDocId=null;previewDocId=null;renderDocs();return;}
  var nw=e.target.closest("[data-doc-new]");
  if(nw){var d=newDoc(nw.dataset.docNew);editingDocId="new";previewDocId=null;
   document.getElementById("docListWrap").hidden=true;
   document.getElementById("docPreviewWrap").hidden=true;
   document.getElementById("docSettingsWrap").hidden=true;
   document.getElementById("docEditorWrap").hidden=false;
   renderDocEditor(d);return;}
  var pv=e.target.closest("[data-doc-preview]");
  if(pv){previewDocId=pv.dataset.docPreview;previewLang=null;editingDocId=null;renderDocs();return;}
  var ed=e.target.closest("[data-doc-edit]");
  if(ed){var doc=findDoc(ed.dataset.docEdit);if(!doc)return;editingDocId=doc.id;previewDocId=null;
   document.getElementById("docListWrap").hidden=true;
   document.getElementById("docPreviewWrap").hidden=true;
   document.getElementById("docEditorWrap").hidden=false;
   renderDocEditor(JSON.parse(JSON.stringify(doc)));return;}
  var dup=e.target.closest("[data-doc-duplicate]");
  if(dup){var src=findDoc(dup.dataset.docDuplicate);if(!src)return;
   var copy=JSON.parse(JSON.stringify(src));
   copy.id="doc-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);
   copy.number=nextDocNumber(copy.type);copy.date=todayStr(0);copy.status="Draft";copy.paid=0;
   DOCUMENTS.unshift(copy);bumpDocNumber(copy.type);saveDocs();renderDocs();toast(t("docSavedToast"));return;}
  var conv=e.target.closest("[data-doc-convert]");
  if(conv){var q=findDoc(conv.dataset.docConvert);if(!q)return;
   var inv=JSON.parse(JSON.stringify(q));
   inv.id="doc-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);
   inv.type="invoice";inv.number=nextDocNumber("invoice");inv.date=todayStr(0);
   inv.dueDate=todayStr(14);inv.status="Draft";inv.paid=0;
   DOCUMENTS.unshift(inv);bumpDocNumber("invoice");saveDocs();
   docView="invoice";previewDocId=inv.id;previewLang=null;renderDocs();
   toast(t("docConvertedToast"));return;}
  var del=e.target.closest("[data-doc-delete]");
  if(del){DOCUMENTS=DOCUMENTS.filter(function(x){return x.id!==del.dataset.docDelete;});
   saveDocs();renderDocs();toast(t("docDeletedToast"));return;}
  if(e.target.closest("[data-doc-back]")){previewDocId=null;renderDocs();return;}
  var cur=findDoc(previewDocId),lang=previewLang||LANG;
  if(cur&&e.target.closest("[data-doc-pdf]")){printDoc(cur,lang);return;}
  if(cur&&e.target.closest("[data-doc-html]")){downloadDocHtml(cur,lang);return;}
  if(cur&&e.target.closest("[data-doc-whats]")){whatsDoc(cur);return;}
 });
 var langBtn=document.getElementById("langBtn");
 if(langBtn)langBtn.addEventListener("click",function(){setTimeout(function(){if(!docsPanel.hidden)renderDocs();},80);});
 renderDocs();
}
})();

/* Dashboard section pages: refresh labels whose i18n keys register late (docs etc.) */
(function(){
  document.querySelectorAll('[data-dash-open] [data-i18n],#dashBackBtn,#dashPageBar [data-i18n]').forEach(function(el){
    el.textContent=t(el.dataset.i18n);
  });
  if(typeof dashRoute!=="undefined"&&dashRoute!=="home"){
    var pt=document.getElementById("dashPageTitle");
    if(pt)pt.textContent=t(DASH_SECTIONS[dashRoute]);
  }
})();
/* boot flag for the inline failsafe in index/dashboard */

/* Preview-parity: mobile menu + copyable offer codes */
(function(){
 var btn=document.getElementById("menuBtn"),menu=document.getElementById("mobileMenu");
 if(btn&&menu){
  function setMenu(open){menu.hidden=!open;btn.setAttribute("aria-expanded",open?"true":"false");
   btn.setAttribute("aria-label",typeof t==="function"?t(open?"menuClose":"menuOpen"):(open?"Close menu":"Open menu"));
   document.body.classList.toggle("menu-open",open);}
  btn.addEventListener("click",function(){setMenu(menu.hidden);});
  menu.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!menu.hidden){setMenu(false);btn.focus();}});
 }
 document.addEventListener("click",function(e){
  var c=e.target.closest("[data-copy-code]");if(!c)return;
  var code=c.dataset.copyCode;
  function done(){if(typeof toast==="function")toast(t("offerCopied"));c.classList.add("copied");setTimeout(function(){c.classList.remove("copied");},1600);}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done).catch(done);
  else{var ta=document.createElement("textarea");ta.value=code;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(_){}ta.remove();done();}
 });
})();

window.__aqiqBooted=true;
try{sessionStorage.removeItem("aqiq-boot-retry");}catch(e){}

/* ---------- Product details (imported from aqiqfurnitures.com) ----------
   Detail data: assets/product-details.js (window.__AQIQ_PRODUCT_DETAILS).
   Dashboard edits are stored on the product itself (p.details) and win
   over imported defaults; untouched products keep imported data. */
(function(){
var PD=window.__AQIQ_PRODUCT_DETAILS||{};
var GAL=window.__AQIQ_PRODUCT_GALLERY||{};
var S_EN=null;
function pdStrings(){return document.documentElement.lang==="ar"?{back:"← العودة إلى المجموعة",starting:"ابتداءً من",reviews:"تقييم",ready:"خيار الجاهز",customize:"خصّص قطعتك",desc:"وصف المنتج",features:"المميزات",specs:"المواصفات",custReviews:"آراء العملاء",notes:"ملاحظات أو متطلبات إضافية",name:"اسمك",email:"بريدك الإلكتروني",phone:"رقم الهاتف",summary:"ملخص التخصيص",summaryHint:"اختر الخيارات أعلاه لرؤية ملخص التخصيص",send:"إرسال عبر واتساب",addBag:"أضف إلى الحقيبة",orderWa:"اطلب عبر واتساب",enquireReady:"استفسر عن الجاهز",sent:"تم إرسال طلبك ✦",fillName:"يرجى إضافة اسمك ورقم هاتفك",details:"التفاصيل",editDetails:"تعديل تفاصيل المنتج",save:"حفظ التفاصيل",longDesc:"الوصف الكامل (إنجليزي)",longDescAr:"الوصف الكامل (عربي — يُملأ تلقائياً)",featList:"المميزات (سطر لكل ميزة)",specList:"المواصفات (سطر لكل بند)",revCount:"عدد التقييمات",rating:"التقييم (0-5)",readyText:"نص خيار الجاهز",groups:"خيارات التخصيص (مجموعة: قيمة، قيمة في كل سطر)",gallery:"صور المعرض (رابط أو اسم ملف في كل سطر)",galleryAdd:"إضافة صور للمعرض",startPrice:"السعر الابتدائي SAR",close:"إغلاق",genericNote:"خيارات تخصيص عامة — عدّلها من لوحة التحكم"}
:{back:"← Back to collection",starting:"Starting from",reviews:"Reviews",ready:"Ready-Made Option",customize:"Customize Yours",desc:"Product Description",features:"Features",specs:"Specifications",custReviews:"Customer Reviews",notes:"Additional Notes or Requirements",name:"Your Name",email:"Your Email",phone:"Phone Number",summary:"Your Customization Summary",summaryHint:"Select options above to see your customization summary",send:"Send via WhatsApp",addBag:"Add to Bag",orderWa:"Order via WhatsApp",enquireReady:"Enquire for Ready-Made",sent:"Request sent ✦",fillName:"Please add your name and phone number",details:"Details",editDetails:"Edit product details",save:"Save details",longDesc:"Full description (English)",longDescAr:"Full description (Arabic — auto-filled)",featList:"Features (one per line)",specList:"Specifications (one per line)",revCount:"Reviews count",rating:"Rating (0–5)",readyText:"Ready-made text",groups:"Customization options (Group: value, value — one group per line)",gallery:"Gallery images (URL or filename, one per line)",galleryAdd:"Add gallery images",startPrice:"Starting price SAR",close:"Close",genericNote:"Generic customization options — edit in dashboard"};}
var S=pdStrings();
function detailsOf(p){
  if(!p)return null;
  var base=PD[p.id]||null;
  if(p.details)return Object.assign({},base||{},p.details);
  if(base)return base;
  return {generic:true,short:p.description||p.detail||"",longDesc:p.description||"",features:[],specs:[],reviewsText:[],groups:[],gallery:[],readyMade:"",startingPrice:p.price,reviewsCount:null};
}
function gallerySrc(g){
  if(!g)return "";
  if(g.indexOf("gallery:")===0)return GAL[g.slice(8)]||"";
  if(g.indexOf("assets/imported/")===0)return importedSrc(g);
  return g;
}
function galleryOf(p,d){
  var list=[p.image].concat((d.gallery||[]).filter(function(g){return g;}));
  var seen={},out=[];
  list.forEach(function(g){var src=gallerySrc(g);if(src&&!seen[src]){seen[src]=1;out.push(src);}});
  return out;
}
/* ----- shop detail overlay ----- */
var overlay=null,curId=null,sel={},mode="custom";
function ensureOverlay(){
  if(overlay)return overlay;
  overlay=document.createElement("div");
  overlay.id="pdOverlay";overlay.className="pd-overlay";overlay.hidden=true;
  overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
  document.body.appendChild(overlay);
  overlay.addEventListener("click",function(e){
    var chip=e.target.closest("[data-pd-opt]"),thumb=e.target.closest("[data-pd-thumb]");
    if(e.target.closest("[data-pd-back]")){closeDetail();return;}
    if(thumb){var main=overlay.querySelector(".pd-main-img");if(main)main.src=thumb.dataset.pdThumb;
      overlay.querySelectorAll("[data-pd-thumb]").forEach(function(x){x.classList.toggle("active",x===thumb);});return;}
    if(chip){var g=chip.dataset.pdGroup;
      if(sel[g]===chip.dataset.pdOpt)delete sel[g];else sel[g]=chip.dataset.pdOpt;
      overlay.querySelectorAll('[data-pd-group="'+CSS.escape(g)+'"]').forEach(function(x){x.classList.toggle("active",sel[g]===x.dataset.pdOpt);x.setAttribute("aria-pressed",String(sel[g]===x.dataset.pdOpt));});
      renderSummary();return;}
    var modeBtn=e.target.closest("[data-pd-mode]");
    if(modeBtn){mode=modeBtn.dataset.pdMode;
      overlay.querySelectorAll("[data-pd-mode]").forEach(function(x){x.classList.toggle("active",x===modeBtn);});
      var cf=overlay.querySelector(".pd-custom");if(cf)cf.hidden=mode!=="custom";
      var rf=overlay.querySelector(".pd-ready-box");if(rf)rf.hidden=mode!=="ready";
      renderSummary();return;}
    if(e.target.closest("[data-pd-add]")){closeDetail();addToBag(curId,true);return;}
    if(e.target.closest("[data-pd-wa]")){var p=byId[curId];if(p)waOpen(waProductMessage(p));return;}
    if(e.target.closest("[data-pd-send]")){sendCustomization();return;}
  });
  overlay.addEventListener("input",function(e){if(e.target.id==="pdNotes")renderSummary();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&overlay&&!overlay.hidden)closeDetail();});
  return overlay;
}
function summaryLines(){
  var p=byId[curId];if(!p)return [];
  var lines=[prodName(p)+" — "+money(salePrice(p))];
  if(mode==="ready")lines.push(S.ready);
  else Object.keys(sel).forEach(function(g){lines.push(g+": "+sel[g]);});
  var notes=overlay?overlay.querySelector("#pdNotes"):null;
  if(notes&&notes.value.trim())lines.push(S.notes+": "+notes.value.trim());
  return lines;
}
function renderSummary(){
  var box=overlay?overlay.querySelector(".pd-summary-body"):null;if(!box)return;
  var lines=summaryLines();
  box.innerHTML=lines.length>1||mode==="ready"?lines.map(function(l){return "<div>"+esc(l)+"</div>";}).join(""):"<div class=\"pd-muted\">"+esc(S.summaryHint)+"</div>";
}
function sendCustomization(){
  var p=byId[curId];if(!p)return;
  var name=overlay.querySelector("#pdName").value.trim(),
      email=overlay.querySelector("#pdEmail").value.trim(),
      phone=overlay.querySelector("#pdPhone").value.trim();
  if(!name||phone.replace(/\D/g,"").length<7){toast(esc(S.fillName));return;}
  var lines=summaryLines();
  var msg="Hello AQIQ,\n\n"+(mode==="ready"?"Ready-made enquiry":"Customization request")+":\n"+lines.join("\n")+
    "\n\nName: "+name+"\nPhone: "+phone+(email?"\nEmail: "+email:"");
  try{
    INQUIRIES.unshift({id:"inq-"+Date.now(),name:name,phone:phone,email:email,service:"custom",
      room:catName(p.category),city:"",budget:"",size:"",contact:"whatsapp",status:"New",
      message:msg,createdAt:new Date().toISOString(),productId:p.id,productName:p.name});
    saveInquiries();
    if(typeof renderInquiries==="function")renderInquiries();
  }catch(e){}
  waOpen(msg);
  toast(esc(S.sent));
}
function openDetail(id){
  S=pdStrings();
  var p=byId[id];if(!p)return;
  curId=id;sel={};mode="custom";modalId=id;
  var d=detailsOf(p),gal=galleryOf(p,d);
  var start=d.startingPrice||p.price;
  var longDesc=(document.documentElement.lang==="ar"&&d.longDescAr)?d.longDescAr:(d.longDesc||"");
  var short=(document.documentElement.lang==="ar"&&p.descAr)?p.descAr:(d.short||descOf(p));
  ensureOverlay();
  overlay.innerHTML=
  '<div class="pd-page"><div class="pd-top"><button class="pd-back" type="button" data-pd-back>'+esc(S.back)+'</button>'+
  '<span class="pd-crumb">'+esc(catName(p.category))+'</span></div>'+
  '<div class="pd-grid"><div class="pd-gallery"><div class="pd-main"><img class="pd-main-img" src="'+esc(gal[0]||importedSrc(p.image))+'" alt="'+esc(prodName(p))+'" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'+
  (p.badge?'<span class="badge">'+esc(badgeName(p.badge))+'</span>':"")+'</div>'+
  (gal.length>1?'<div class="pd-thumbs">'+gal.map(function(src,i){return '<button type="button" class="pd-thumb'+(i===0?" active":"")+'" data-pd-thumb="'+esc(src)+'" aria-label="'+esc(prodName(p))+" "+(i+1)+'"><img src="'+esc(src)+'" alt="" loading="lazy"></button>';}).join("")+"</div>":"")+
  '</div><div class="pd-info"><p class="eyebrow">'+esc(catName(p.category))+'</p><h2 class="pd-title">'+esc(prodName(p))+'</h2>'+
  (d.reviewsCount?'<p class="pd-reviews">★★★★★ <span>('+d.reviewsCount+" "+esc(S.reviews)+")</span></p>":"")+
  '<p class="pd-start">'+esc(S.starting)+'</p><p class="pd-price">'+money(start)+'</p>'+
  '<p class="pd-short">'+esc(short)+'</p>'+
  '<div class="pd-actions"><button class="pd-btn gold" type="button" data-pd-add>'+esc(S.addBag)+'</button>'+
  '<button class="pd-btn wa" type="button" data-pd-wa>✆ '+esc(S.orderWa)+'</button>'+
  (hasAny3d(p)?'<button class="pd-btn" type="button" data-view3d-product="'+esc(p.id)+'">'+esc(t("view3d"))+"</button>":"")+'<button class="pd-btn gold" type="button" data-ai3d-create="'+esc(p.id)+'">✦ '+(document.documentElement.lang==="ar"?"إنشاء نموذج حقيقي بالذكاء الاصطناعي (مجاني)":"Generate Real 3D with AI (Free)")+'</button><button class="pd-btn" type="button" data-photo3d-create="'+esc(p.id)+'">'+(document.documentElement.lang==="ar"?"معاينة سريعة من الصورة":"Quick photo preview")+"</button></div>"+
  '<div class="pd-modes" role="tablist"><button type="button" class="pd-mode" data-pd-mode="ready">'+esc(S.ready)+'</button>'+
  '<button type="button" class="pd-mode active" data-pd-mode="custom">'+esc(S.customize)+'</button></div>'+
  '<div class="pd-ready-box" hidden><p>'+esc(d.readyMade||"")+'</p></div>'+
  '<div class="pd-custom">'+(d.generic?'<p class="pd-muted">'+esc(S.genericNote)+"</p>":"")+
  (d.groups||[]).map(function(g){
    return '<div class="pd-group"><h4>'+esc(g.group)+'</h4><div class="pd-chips">'+
      (g.values||[]).map(function(v){return '<button type="button" class="pd-chip" aria-pressed="false" data-pd-group="'+esc(g.group)+'" data-pd-opt="'+esc(v)+'">'+esc(v)+"</button>";}).join("")+"</div></div>";
  }).join("")+
  '<label class="pd-field"><span>'+esc(S.notes)+'</span><textarea id="pdNotes" rows="3"></textarea></label></div>'+
  '<form class="pd-form" onsubmit="return false"><label class="pd-field"><span>'+esc(S.name)+'</span><input id="pdName" autocomplete="name" required></label>'+
  '<label class="pd-field"><span>'+esc(S.email)+'</span><input id="pdEmail" type="email" autocomplete="email"></label>'+
  '<label class="pd-field"><span>'+esc(S.phone)+'</span><input id="pdPhone" type="tel" autocomplete="tel" required></label>'+
  '<div class="pd-summary"><h4>'+esc(S.summary)+'</h4><div class="pd-summary-body"></div></div>'+
  '<button class="pd-btn gold wide" type="button" data-pd-send>'+esc(S.send)+"</button></form>"+
  "</div></div>"+
  (longDesc||(d.features||[]).length?'<section class="pd-section"><h3>'+esc(S.desc)+"</h3>"+
    longDesc.split(/\n\n+/).filter(Boolean).map(function(par){return "<p>"+esc(par)+"</p>";}).join("")+
    ((d.features||[]).length?'<h4>'+esc(S.features)+'</h4><ul class="pd-feats">'+d.features.map(function(f){return "<li>"+esc(f)+"</li>";}).join("")+"</ul>":"")+"</section>":"")+
  ((d.specs||[]).length?'<section class="pd-section"><h3>'+esc(S.specs)+'</h3><ul class="pd-specs">'+d.specs.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul></section>":"")+
  ((d.reviewsText||[]).length?'<section class="pd-section"><h3>'+esc(S.custReviews)+'</h3><div class="pd-rev-grid">'+
    (function(){var out=[],r=d.reviewsText;for(var i=0;i+2<r.length+1&&i<r.length;i+=3){if(!r[i+1])break;
      out.push('<article class="pd-rev"><h4>'+esc(r[i])+"</h4><p>"+esc(r[i+1])+"</p><span>"+esc(r[i+2]||"")+"</span></article>");}return out.join("");})()+
    "</div></section>":"")+
  "</div>";
  overlay.hidden=false;overlay.scrollTop=0;
  document.body.style.overflow="hidden";
  renderSummary();
  var back=overlay.querySelector("[data-pd-back]");if(back)back.focus({preventScroll:true});
}
function closeDetail(){
  if(!overlay||overlay.hidden)return;
  overlay.hidden=true;document.body.style.overflow="";
}
/* product card click -> detail page (replaces small modal) */
if(document.getElementById("grid")){
  var origOpenModal=openModal;
  openModal=function(id){openDetail(id);};
  var origCloseModal=closeModal;
  closeModal=function(){closeDetail();origCloseModal();};
  /* title click also opens details */
  document.addEventListener("click",function(e){
    var h=e.target.closest?e.target.closest(".card .body h3"):null;
    if(h){var card=h.closest(".card"),btn=card?card.querySelector("[data-preview]"):null;
      if(btn)openDetail(btn.dataset.preview);}
  });
}
/* ----- dashboard details editor ----- */
function groupsToText(groups){return (groups||[]).map(function(g){return g.group+": "+(g.values||[]).join(", ");}).join("\n");}
function textToGroups(txt){
  return txt.split("\n").map(function(l){return l.trim();}).filter(Boolean).map(function(l){
    var i=l.indexOf(":");
    if(i<0)return {group:l,values:[]};
    return {group:l.slice(0,i).trim(),values:l.slice(i+1).split(",").map(function(v){return v.trim();}).filter(Boolean)};
  }).filter(function(g){return g.group;});
}
var editingId=null;
function ensureEditor(){
  var list=document.getElementById("dashList");if(!list||document.getElementById("pdEditor"))return;
  var ed=document.createElement("div");
  ed.id="pdEditor";ed.className="pd-editor";ed.hidden=true;
  ed.innerHTML='<h3 id="pdEdTitle"></h3>'+
  '<label class="pd-field"><span>'+esc(S.startPrice)+'</span><input id="pdEdPrice" type="number" min="0" step="1"></label>'+
  '<label class="pd-field"><span>'+esc(S.revCount)+'</span><input id="pdEdRev" type="number" min="0" step="1"></label>'+
  '<label class="pd-field"><span>'+esc(S.rating)+'</span><input id="pdEdRating" type="number" min="0" max="5" step="0.1"></label>'+
  '<label class="pd-field"><span>'+esc(S.longDesc)+'</span><textarea id="pdEdLong" rows="6"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.longDescAr)+'</span><textarea id="pdEdLongAr" rows="4"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.featList)+'</span><textarea id="pdEdFeats" rows="5"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.specList)+'</span><textarea id="pdEdSpecs" rows="5"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.readyText)+'</span><textarea id="pdEdReady" rows="3"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.groups)+'</span><textarea id="pdEdGroups" rows="7"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.gallery)+'</span><textarea id="pdEdGallery" rows="4"></textarea></label>'+
  '<label class="pd-field"><span>'+esc(S.galleryAdd)+'</span><input id="pdEdGalleryFiles" type="file" accept="image/*" multiple></label>'+
  '<div class="pd-ed-actions"><button class="pd-btn gold" type="button" id="pdEdSave">'+esc(S.save)+'</button>'+
  '<button class="pd-btn" type="button" id="pdEdClose">'+esc(S.close)+"</button></div>";
  list.parentNode.insertBefore(ed,list);
  ed.querySelector("#pdEdClose").addEventListener("click",function(){ed.hidden=true;editingId=null;});
  ed.querySelector("#pdEdGalleryFiles").addEventListener("change",function(){
    var files=Array.prototype.slice.call(this.files||[]);
    files.forEach(function(f){
      var r=new FileReader();
      r.onload=function(){
        var img=new Image();
        img.onload=function(){
          var c=document.createElement("canvas"),max=720,sc=Math.min(1,max/Math.max(img.width,img.height));
          c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);
          c.getContext("2d").drawImage(img,0,0,c.width,c.height);
          var ta=document.getElementById("pdEdGallery");
          ta.value=(ta.value.trim()?ta.value.trim()+"\n":"")+c.toDataURL("image/jpeg",0.72);
        };
        img.src=r.result;
      };
      r.readAsDataURL(f);
    });
    this.value="";
  });
  ed.querySelector("#pdEdSave").addEventListener("click",async function(){
    var p=byId[editingId];if(!p)return;
    var longEl=document.getElementById("pdEdLong"),longArEl=document.getElementById("pdEdLongAr");
    try{await autoFillArabic([[longEl.value.trim(),longArEl]],ed,false);}catch(e){}
    var prev=detailsOf(p);
    p.details={
      startingPrice:Math.round(+document.getElementById("pdEdPrice").value)||p.price,
      reviewsCount:document.getElementById("pdEdRev").value===""?null:Math.round(+document.getElementById("pdEdRev").value),
      rating:+document.getElementById("pdEdRating").value||0,
      longDesc:longEl.value.trim(),longDescAr:longArEl.value.trim(),
      features:document.getElementById("pdEdFeats").value.split("\n").map(function(x){return x.trim();}).filter(Boolean),
      specs:document.getElementById("pdEdSpecs").value.split("\n").map(function(x){return x.trim();}).filter(Boolean),
      readyMade:document.getElementById("pdEdReady").value.trim(),
      groups:textToGroups(document.getElementById("pdEdGroups").value),
      gallery:document.getElementById("pdEdGallery").value.split("\n").map(function(x){return x.trim();}).filter(Boolean),
      short:prev.short||"",reviewsText:prev.reviewsText||[],sourcePage:prev.sourcePage||null,generic:false,edited:true
    };
    saveProducts();if(typeof refreshShop==="function")refreshShop();
    toast(t("savedToast"));
  });
}
function openEditor(id){
  var p=byId[id];if(!p)return;
  ensureEditor();editingId=id;
  var d=detailsOf(p),ed=document.getElementById("pdEditor");
  document.getElementById("pdEdTitle").textContent=S.editDetails+" — "+p.name;
  document.getElementById("pdEdPrice").value=d.startingPrice||p.price;
  document.getElementById("pdEdRev").value=d.reviewsCount==null?"":d.reviewsCount;
  document.getElementById("pdEdRating").value=d.rating||"";
  document.getElementById("pdEdLong").value=d.longDesc||"";
  document.getElementById("pdEdLongAr").value=d.longDescAr||"";
  document.getElementById("pdEdFeats").value=(d.features||[]).join("\n");
  document.getElementById("pdEdSpecs").value=(d.specs||[]).join("\n");
  document.getElementById("pdEdReady").value=d.readyMade||"";
  document.getElementById("pdEdGroups").value=groupsToText(d.groups);
  document.getElementById("pdEdGallery").value=(d.gallery||[]).join("\n");
  ed.hidden=false;ed.scrollIntoView({behavior:"smooth",block:"start"});
}
if(document.getElementById("dashList")){
  var origRenderDashboard=renderDashboard;
  renderDashboard=function(){
    origRenderDashboard();ensureEditor();
    document.querySelectorAll("#dashList .dash-row").forEach(function(row){
      if(row.querySelector("[data-pd-edit]"))return;
      var price=row.querySelector("[data-dash-price]");if(!price)return;
      var btn=document.createElement("button");
      btn.type="button";btn.className="ctrl-btn pd-edit-btn";
      btn.dataset.pdEdit=price.dataset.dashPrice;btn.textContent=S.details;
      var wrap=row.querySelector(".pub-wrap")||row;
      wrap.appendChild(btn);
    });
  };
  document.addEventListener("click",function(e){
    var b=e.target.closest?e.target.closest("[data-pd-edit]"):null;
    if(b)openEditor(b.dataset.pdEdit);
  });
  if(typeof renderDashboard==="function")renderDashboard();
}
window.__aqiqOpenProductDetail=openDetail;
})();

/* ---------- Create 3D from Photos (photo-based preview) ---------- */
(function(){
function L(){return document.documentElement.lang==="ar"?{title:"معاينة سريعة من الصورة (بدون ذكاء اصطناعي)",hint:"بديل سريع: الصورة على شكل ثلاثي بسيط. للشكل الحقيقي استخدم إنشاء نموذج حقيقي بالذكاء الاصطناعي.",front:"١ · أمامي",side:"٢ · جانبي (اختياري)",back:"٣ · خلفي (اختياري)",depth:"العمق / البروز",removeBg:"إزالة الخلفية البسيطة (لون موحّد)",room:"خلفية الغرفة",create:"إنشاء المعاينة",save:"حفظ في المنتج/التصميم",saved:"تم حفظ المعاينة ثلاثية الأبعاد ✦",need:"ارفع صورة واحدة على الأقل",close:"إغلاق",useProduct:"استخدام صور المنتج الحالية",drag:"اسحب للتدوير · قرّب بإصبعين أو العجلة"}
:{title:"Quick Photo Preview (no AI)",hint:"Fast fallback: photo placed on a simple 3D form. For the real product shape, use Generate Real 3D with AI.",front:"1 · Front",side:"2 · Side (optional)",back:"3 · Back (optional)",depth:"Depth / parallax",removeBg:"Remove simple background (solid colour)",room:"Room backdrop",create:"Create preview",save:"Save to product / design",saved:"Photo 3D preview saved ✦",need:"Upload at least one photo",close:"Close",useProduct:"Use current product photos",drag:"Drag to rotate · pinch or scroll to zoom"};}
var ctx=null,photos=[null,null,null],viewer=null,ov=null;
function processPhoto(file,removeBg){
 return new Promise(function(resolve,reject){
  if(!/^image\//.test(file.type||"")){reject(new Error("image"));return;}
  var url=URL.createObjectURL(file),img=new Image();
  img.onload=function(){try{
   var max=512,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   var w=Math.max(1,Math.round(img.naturalWidth*sc)),h=Math.max(1,Math.round(img.naturalHeight*sc));
   var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");
   x.drawImage(img,0,0,w,h);URL.revokeObjectURL(url);
   if(removeBg){
     var d=x.getImageData(0,0,w,h),px=d.data;
     function corner(cx,cy){var i=(cy*w+cx)*4;return[px[i],px[i+1],px[i+2]];}
     var cs=[corner(2,2),corner(w-3,2),corner(2,h-3),corner(w-3,h-3)];
     var bg=[0,1,2].map(function(k){return cs.reduce(function(a,c){return a+c[k];},0)/4;});
     for(var i=0;i<px.length;i+=4){
       var dist=Math.sqrt(Math.pow(px[i]-bg[0],2)+Math.pow(px[i+1]-bg[1],2)+Math.pow(px[i+2]-bg[2],2));
       px[i+3]=dist<42?0:(dist<95?Math.round((dist-42)/53*255):255);
     }
     x.putImageData(d,0,0);
     resolve(c.toDataURL("image/png"));
   }else resolve(c.toDataURL("image/jpeg",0.82));
  }catch(e){URL.revokeObjectURL(url);reject(e);}};
  img.onerror=function(){URL.revokeObjectURL(url);reject(new Error("image"));};
  img.src=url;
 });
}
function dataFromUi(){
 var list=photos.filter(Boolean);
 return {photos:list,depth:+ov.querySelector("#p3dDepth").value,removeBg:ov.querySelector("#p3dRemoveBg").checked,createdAt:new Date().toISOString(),kind:"photo3d"};
}
function ensure(){
 if(ov)return ov;
 ov=document.createElement("div");ov.id="photo3dCreator";ov.className="p3d-overlay";ov.hidden=true;
 ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 document.body.appendChild(ov);
 return ov;
}
function render(){
 var s=L();ensure();
 ov.innerHTML='<div class="p3d-card"><div class="p3d-head"><div><p class="eyebrow">AQIQ 3D</p><h2>'+esc(s.title)+'</h2><p>'+esc(s.hint)+'</p></div><button type="button" class="p3d-x" data-p3d-close aria-label="'+esc(s.close)+'">✕</button></div>'+
 '<div class="p3d-grid"><div class="p3d-controls">'+
 [s.front,s.side,s.back].map(function(label,i){return '<label class="p3d-upload"><span>'+esc(label)+'</span>'+(photos[i]?'<img src="'+photos[i]+'" alt="">':'<strong>+</strong>')+'<input type="file" accept="image/*" data-p3d-file="'+i+'"></label>';}).join("")+
 (ctx&&ctx.productId?'<button type="button" class="pd-btn" data-p3d-use>'+esc(s.useProduct)+'</button>':"")+
 '<label class="p3d-range"><span>'+esc(s.depth)+' <b id="p3dDepthVal"></b></span><input id="p3dDepth" type="range" min="0.15" max="1" step="0.05" value="'+(ctx&&ctx.existing?ctx.existing.depth||0.55:0.55)+'"></label>'+
 '<label class="p3d-check"><input id="p3dRemoveBg" type="checkbox" '+(ctx&&ctx.existing&&ctx.existing.removeBg?"checked":"")+'> '+esc(s.removeBg)+'</label>'+
 '<label class="p3d-field"><span>'+esc(s.room)+'</span><select id="p3dRoom">'+BACKDROP_ORDER.map(function(r){return '<option value="'+r+'">'+esc(t(r.toLowerCase()))+'</option>';}).join("")+'</select></label>'+
 '<div class="p3d-actions"><button type="button" class="pd-btn gold" data-p3d-create>'+esc(s.create)+'</button><button type="button" class="pd-btn" data-p3d-save>'+esc(s.save)+'</button></div>'+
 '<p class="p3d-drag">'+esc(s.drag)+'</p></div>'+
 '<div class="model-stage p3d-stage"><img class="model-backdrop" id="p3dBackdrop" alt=""><div class="model-host" id="p3dHost"></div>'+
 '<div class="model-loading" id="p3dLoading" hidden><span class="spinner"></span></div>'+
 '<div class="model-error" id="p3dError" hidden><div class="err-card"><p id="p3dErrMsg"></p></div></div>'+
 '<div class="model-toolbar"><button class="model-tool" type="button" data-p3d-auto>Auto-rotate</button><button class="model-tool" type="button" data-p3d-reset>'+esc(t("resetView"))+'</button></div></div></div></div>';
 var dv=ov.querySelector("#p3dDepthVal"),dr=ov.querySelector("#p3dDepth");
 function upd(){dv.textContent=Math.round(dr.value*100)+"%";if(viewer&&viewer.setPhotoDepth)viewer.setPhotoDepth(+dr.value);}
 dr.addEventListener("input",upd);upd();
 ov.querySelectorAll("[data-p3d-file]").forEach(function(inp){
   inp.addEventListener("change",async function(){
     var f=this.files&&this.files[0];this.value="";if(!f)return;
     try{photos[+inp.dataset.p3dFile]=await processPhoto(f,ov.querySelector("#p3dRemoveBg").checked);render();preview();}
     catch(e){toast(esc(t("errImageType")));}
   });
 });
 ov.querySelector("[data-p3d-close]").addEventListener("click",close);
 ov.querySelector("[data-p3d-create]").addEventListener("click",preview);
 ov.querySelector("[data-p3d-save]").addEventListener("click",save);
 var use=ov.querySelector("[data-p3d-use]");
 if(use)use.addEventListener("click",function(){
   var p=byId[ctx.productId];if(!p)return;
   var srcs=[importedSrc(p.image)];
   var d=(window.__AQIQ_PRODUCT_DETAILS||{})[p.id];
   if(d&&d.gallery)d.gallery.slice(0,2).forEach(function(g){
     if(g.indexOf("gallery:")===0&&window.__AQIQ_PRODUCT_GALLERY)srcs.push(window.__AQIQ_PRODUCT_GALLERY[g.slice(8)]);
     else if(g.indexOf("assets/imported/")===0)srcs.push(importedSrc(g));else srcs.push(g);
   });
   photos=[srcs[0]||null,srcs[1]||null,srcs[2]||null];render();preview();
 });
 ov.querySelector("#p3dRoom").addEventListener("change",function(){if(viewer)viewer.setBackdrop(this.value);});
 ov.querySelector("[data-p3d-auto]").addEventListener("click",function(){if(viewer)viewer.setAutoRotate(!viewer.isAutoRotate());});
 ov.querySelector("[data-p3d-reset]").addEventListener("click",function(){if(viewer)viewer.resetView();});
 ov.addEventListener("click",function(e){if(e.target===ov)close();});
}
function preview(){
 if(!photos.filter(Boolean).length){toast(esc(L().need));return Promise.resolve(false);}
 if(viewer)viewer.dispose();
 viewer=createViewer3D({host:ov.querySelector("#p3dHost"),backdropImg:ov.querySelector("#p3dBackdrop"),loadingEl:ov.querySelector("#p3dLoading"),errorEl:ov.querySelector("#p3dError"),errorMsgEl:ov.querySelector("#p3dErrMsg"),backdrop:ov.querySelector("#p3dRoom").value,autoRotate:!REDUCED});
 return viewer.loadPhoto(dataFromUi());
}
function save(){
 if(!photos.filter(Boolean).length){toast(esc(L().need));return;}
 var data=dataFromUi();
 try{
  if(ctx&&ctx.productId){var p=byId[ctx.productId];if(p){p.photo3d=data;saveProducts();refreshShop();}}
  else if(ctx&&ctx.designId){var d=designById(ctx.designId);if(d){d.photo3d=data;saveDesigns();renderDesigns();}}
  else if(ctx&&ctx.formKind){MODEL_UI[ctx.formKind].pendingPhoto=data;toast(esc(L().saved));close();return;}
  if(typeof renderDashboard==="function"&&document.getElementById("dashList"))renderDashboard();
 }catch(e){}
 toast(esc(L().saved));close();
 /* if the product detail page is open underneath, refresh it so the
    new "View in 3D" button appears without reopening the product */
 if(ctx&&ctx.productId&&window.__aqiqOpenProductDetail){
   var cb=document.querySelector('[data-photo3d-create="'+ctx.productId+'"]');
   if(cb&&cb.getClientRects().length)window.__aqiqOpenProductDetail(ctx.productId);
 }
}
function open(c){
 ctx=c||{};photos=[null,null,null];
 if(ctx.existing&&ctx.existing.photos)photos=ctx.existing.photos.slice(0,3).concat([null,null,null]).slice(0,3);
 render();ov.hidden=false;document.body.style.overflow="hidden";
 if(photos.filter(Boolean).length)preview();
}
function close(){if(ov)ov.hidden=true;if(viewer){viewer.dispose();viewer=null;}document.body.style.overflow="";}
window.__aqiqOpenPhoto3d=open;
/* buttons: dashboard forms + rows, product detail */
function injectButtons(){
 var s=L();
 [["designModelBox","design"],["productModelBox","product"]].forEach(function(pair){
   var box=document.getElementById(pair[0]);
   if(box&&!document.querySelector('[data-p3d-form="'+pair[1]+'"]')){
     var b=document.createElement("button");b.type="button";b.className="pd-btn gold p3d-form-btn";
     b.dataset.p3dForm=pair[1];b.textContent="✦ "+s.title;
     box.parentNode.insertBefore(b,box.nextSibling);
   }
 });
 document.querySelectorAll("#dashList .dash-row").forEach(function(row){
   if(row.querySelector("[data-p3d-row]"))return;
   var price=row.querySelector("[data-dash-price]");if(!price)return;
   var b=document.createElement("button");b.type="button";b.className="ctrl-btn";b.dataset.p3dRow=price.dataset.dashPrice;b.textContent=document.documentElement.lang==="ar"?"معاينة سريعة":"Quick preview";
   (row.querySelector(".pub-wrap")||row).appendChild(b);
 });
}
document.addEventListener("click",function(e){
 var f=e.target.closest("[data-p3d-form]");
 if(f){open({formKind:f.dataset.p3dForm,existing:MODEL_UI[f.dataset.p3dForm].pendingPhoto});return;}
 var r=e.target.closest("[data-p3d-row]");
 if(r){var p=byId[r.dataset.p3dRow];open({productId:r.dataset.p3dRow,existing:p?p.photo3d:null});return;}
 var c=e.target.closest("[data-photo3d-create]");
 if(c){var pp=byId[c.dataset.photo3dCreate];open({productId:c.dataset.photo3dCreate,existing:pp?pp.photo3d:null});return;}
});
if(document.getElementById("dashList")||document.getElementById("designModelBox")){
 injectButtons();
 var orig=renderDashboard;
 if(typeof orig==="function"){renderDashboard=function(){orig();injectButtons();};}
}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov&&!ov.hidden)close();});
})();

/* ---------- Generate Real 3D with AI (free Hugging Face Spaces) ----------
   Real shape reconstruction (sofa/bed/etc.) from one photo using free
   Gradio Spaces: TRELLIS -> Stable Fast 3D -> TripoSR. No token needed
   (free quota); optional free HF token in dashboard settings raises quota.
   Result is a textured GLB saved like an uploaded 3D file (IndexedDB). */
(function(){
function L(){return document.documentElement.lang==="ar"?{
 title:"إنشاء نموذج ثلاثي الأبعاد حقيقي بالذكاء الاصطناعي (مجاني)",
 hint:"ارفع صورة واحدة واضحة للمنتج وسيقوم الذكاء الاصطناعي ببناء شكله الحقيقي ثلاثي الأبعاد — كنبة، سرير، طاولة — لتدويره ومعاينته في الغرفة. مجاني عبر Hugging Face، وقد يستغرق من دقيقة إلى عدة دقائق حسب الازدحام.",
 tips:"أفضل نتيجة: منتج واحد فقط، خلفية بسيطة، إضاءة جيدة، والمنتج كامل داخل الصورة.",
 photo:"صورة المنتج",useProduct:"استخدام صورة المنتج الحالية",engine:"محرك الذكاء الاصطناعي",
 auto:"تلقائي (الأفضل أولاً)",generate:"✦ إنشاء النموذج ثلاثي الأبعاد",generating:"جارٍ الإنشاء…",
 save:"حفظ في المنتج/التصميم",saved:"تم حفظ النموذج ثلاثي الأبعاد ✦",download:"تنزيل GLB",
 need:"ارفع صورة أولاً",close:"إغلاق",room:"خلفية الغرفة",drag:"اسحب للتدوير · قرّب بإصبعين أو العجلة",
 quick:"معاينة سريعة من الصورة (بدون ذكاء اصطناعي)",
 stepUpload:"رفع الصورة",stepQueue:"في قائمة الانتظار",stepGen:"الذكاء الاصطناعي يبني الشكل",stepDown:"تنزيل النموذج",stepDone:"تم ✦ اسحب للتدوير",
 fail:"تعذّر الإنشاء. قد تكون الحصة المجانية مزدحمة — جرّب محركاً آخر أو أعد المحاولة بعد قليل، أو أضف رمز Hugging Face المجاني في إعدادات لوحة التحكم.",
 retry:"إعادة المحاولة",trying:"المحاولة عبر",quota:"الحصة/الازدحام",tokenHint:"رمز Hugging Face اختياري (مجاني) لزيادة الحصة — من لوحة التحكم ← النصوص والتواصل."}
:{title:"Generate Real 3D with AI (Free)",
 hint:"Upload one clear product photo and AI builds its real 3D shape — sofa, bed, table — to rotate and preview in the room. Free via Hugging Face; takes about 1 to several minutes depending on queue.",
 tips:"Best result: one product only, plain background, good light, whole product in frame.",
 photo:"Product photo",useProduct:"Use current product photo",engine:"AI engine",
 auto:"Auto (best first)",generate:"✦ Generate 3D Model",generating:"Generating…",
 save:"Save to product / design",saved:"AI 3D model saved ✦",download:"Download GLB",
 need:"Upload a photo first",close:"Close",room:"Room backdrop",drag:"Drag to rotate · pinch or scroll to zoom",
 quick:"Quick photo preview (no AI)",
 stepUpload:"Uploading photo",stepQueue:"Waiting in queue",stepGen:"AI building the shape",stepDown:"Downloading model",stepDone:"Done ✦ drag to rotate",
 fail:"Generation failed. The free quota may be busy — try another engine, retry in a few minutes, or add a free Hugging Face token in dashboard settings.",
 retry:"Retry",trying:"Trying",quota:"quota / busy",tokenHint:"Optional free Hugging Face token raises quota — Dashboard → Website Text & Contact."};}
var ENGINES={
 cpu:{label:"TripoSR CPU (free, no quota)",base:"https://werecooking2-dust3r-triposr.hf.space",api:"/gradio_api/"},
 sf3d:{label:"Stable Fast 3D (fast)",base:"https://stabilityai-stable-fast-3d.hf.space",api:"/"},
 trellis2:{label:"TRELLIS.2 (best quality)",base:"https://microsoft-trellis-2.hf.space",api:"/gradio_api/"},
 trellis:{label:"TRELLIS",base:"https://trellis-community-trellis.hf.space",api:"/gradio_api/"},
 hunyuan:{label:"Hunyuan3D 2.1",base:"https://tencent-hunyuan3d-2-1.hf.space",api:"/"},
 frogleo:{label:"Hunyuan3D Shape (frogleo)",base:"https://frogleo-image-to-3d.hf.space",api:"/"}
};
var aiSession="aqiq"+Math.random().toString(36).slice(2,12);
function hfToken(){try{return localStorage.getItem("aqiq-hf-token-v1")||"";}catch(e){return "";}}
function authHeaders(extra){var h=extra||{};var tok=hfToken();if(tok)h["Authorization"]="Bearer "+tok;return h;}
function fetchT(url,opts,ms){
 var ctl=("AbortController" in window)?new AbortController():null;
 var timer=ctl?setTimeout(function(){ctl.abort();},ms||120000):null;
 opts=opts||{};if(ctl)opts.signal=ctl.signal;
 return fetch(url,opts).then(function(r){if(timer)clearTimeout(timer);return r;},
  function(e){if(timer)clearTimeout(timer);throw e;});
}
function gradioUpload(base,blob,name,apiPrefix){
 var paths=apiPrefix?[apiPrefix+"upload"] : ["/gradio_api/upload","/upload"],i=0;
 function attempt(){
  var fd=new FormData();fd.append("files",blob,name);
  return fetchT(base+paths[i],{method:"POST",body:fd,headers:authHeaders()},300000).then(function(r){
   if(!r.ok)throw new Error("upload HTTP "+r.status);
   return r.json();
  }).then(function(j){
   var p=Array.isArray(j)?j[0]:(j&&j.path);
   if(!p)throw new Error("upload: no path");
   return {path:p,orig_name:name,meta:{_type:"gradio.FileData"}};
  }).catch(function(e){i++;if(i<paths.length)return attempt();
   /* fallback: inline base64 FileData (no upload endpoint needed) */
   return new Promise(function(resolve,reject){
    var r=new FileReader();
    r.onload=function(){resolve({url:r.result,orig_name:name,meta:{_type:"gradio.FileData"}});};
    r.onerror=function(){reject(e);};
    r.readAsDataURL(blob);
   });
  });
 }
 return attempt();
}
function gradioCall(base,api,data,onMsg,timeoutMs,apiPrefix){
 var prefixes=apiPrefix?[apiPrefix+"call/"]:["/gradio_api/call/","/call/"],i=0;
 function attempt(){
  return fetchT(base+prefixes[i]+api+"?session_hash="+aiSession,{method:"POST",headers:authHeaders({"Content-Type":"application/json"}),
   body:JSON.stringify({data:data})},120000).then(function(r){
   if(r.status===404||r.status===405)throw new Error("no-endpoint");
   if(!r.ok)return r.text().then(function(tx){throw new Error("HTTP "+r.status+" "+String(tx).slice(0,160));});
   return r.json();
  }).then(function(j){
   if(!j||!j.event_id)throw new Error("no event_id");
   return readStream(base+prefixes[i]+api+"/"+j.event_id+"?session_hash="+aiSession,onMsg,timeoutMs);
  }).catch(function(e){
   if(e&&e.message==="no-endpoint"&&i<prefixes.length-1){i++;return attempt();}
   throw e;
  });
 }
 return attempt();
}
function readStream(url,onMsg,timeoutMs){
 return fetchT(url,{headers:authHeaders({"Accept":"text/event-stream"})},timeoutMs||600000).then(function(r){
  if(!r.ok)throw new Error("stream HTTP "+r.status);
  if(!r.body||!r.body.getReader)return r.text().then(function(tx){return parseSseText(tx,onMsg);});
  var reader=r.body.getReader(),dec=new TextDecoder(),buf="";
  function pump(){
   return reader.read().then(function(res){
    if(res.done){
     var out=parseSseText(buf,onMsg,true);
     if(out!==undefined)return out;
     throw new Error("stream ended without result");
    }
    buf+=dec.decode(res.value,{stream:true});
    var parts=buf.split(/\n\n/);buf=parts.pop();
    for(var k=0;k<parts.length;k++){
     var out=handleSseBlock(parts[k],onMsg);
     if(out!==undefined){try{reader.cancel();}catch(e){}return out;}
    }
    return pump();
   });
  }
  return pump();
 });
}
function handleSseBlock(block,onMsg){
 var lines=block.split(/\n/),event="",data="";
 lines.forEach(function(ln){
  if(ln.indexOf("event:")===0)event=ln.slice(6).trim();
  else if(ln.indexOf("data:")===0)data+=ln.slice(5).trim();
 });
 if(!data)return undefined;
 var msg;try{msg=JSON.parse(data);}catch(e){return undefined;}
 if(onMsg&&msg)onMsg(msg,event);
 if(event==="error")throw new Error("free AI quota/busy (error) — trying next engine");
 if(msg&&msg.msg==="process_completed"){
  if(msg.success===false)throw new Error("AI error: "+JSON.stringify(msg.output||msg).slice(0,220));
  return (msg.output&&msg.output.data)||[];
 }
 if(event==="error")throw new Error("free AI quota/busy (error) — trying next engine");
 if(msg&&msg.msg==="error")throw new Error("AI error: "+String(msg.message||JSON.stringify(msg)).slice(0,220));
 if(event==="complete")return Array.isArray(msg)?msg:(msg.data||msg);
 return undefined;
}
function parseSseText(tx,onMsg,final){
 var blocks=String(tx||"").split(/\n\n/);
 for(var k=0;k<blocks.length;k++){var out=handleSseBlock(blocks[k],onMsg);if(out!==undefined)return out;}
 return undefined;
}
function findGlb(outputs,base){
 var found=[];
 (function walk(v){
  if(!v)return;
  if(typeof v==="string"){if(/\.glb(\?|$)/i.test(v))found.push(v);return;}
  if(Array.isArray(v)){v.forEach(walk);return;}
  if(typeof v==="object"){
   if(v.url&&/\.glb(\?|$)/i.test(v.url))found.push(v.url);
   else if(v.path&&/\.glb(\?|$)/i.test(v.path))found.push(v.path);
   Object.keys(v).forEach(function(k){walk(v[k]);});
  }
 })(outputs);
 if(!found.length)return null;
 var u=found[0];
 if(/^https?:\/\//i.test(u))return u;
 return base+"/gradio_api/file="+u.replace(/^\//,"");
}
function downloadGlb(url,base){
 var urls=[url];
 if(url.indexOf("/gradio_api/file=")>-1)urls.push(url.replace("/gradio_api/file=","/file="));
 var i=0;
 function attempt(){
  return fetchT(urls[i],{headers:authHeaders()},300000).then(function(r){
   if(!r.ok)throw new Error("download HTTP "+r.status);
   return r.blob();
  }).then(function(blob){
   if(!blob||blob.size<1024)throw new Error("model file too small");
   return blob;
  }).catch(function(e){i++;if(i<urls.length)return attempt();throw e;});
 }
 return attempt();
}
function runEngine(key,blob,onStep){
 var eng=ENGINES[key],base=eng.base,api=eng.api,s=L();
 aiSession="aqiq"+Math.random().toString(36).slice(2,12);
 onStep(s.stepUpload+" \u00b7 "+eng.label,8);
 return gradioUpload(base,blob,"product.jpg",api).then(function(fd){
  function msg(m){
   if(!m)return;
   if(m.msg==="estimation")onStep(s.stepQueue+" \u00b7 "+eng.label+(m.queue_size!=null?" ("+m.queue_size+")":""),22);
   else if(m.msg==="process_starts")onStep(s.stepGen+" \u00b7 "+eng.label,40);
   else if(m.msg==="progress"&&m.progress_data&&m.progress_data[0])
    onStep(s.stepGen+" \u00b7 "+(m.progress_data[0].desc||eng.label),55);
  }
  function call(name,data,ms){return gradioCall(base,name,data,msg,ms||1200000,api);}
  onStep(s.stepQueue+" \u00b7 "+eng.label,18);
  if(key==="cpu"){
   return call("preprocess",[fd,true,0.85],600000).then(function(out){
    return call("generate",[(out&&out[0])||fd,160],1800000);
   });
  }
  if(key==="sf3d")return call("run_button",[fd,0.85,"None",-1,1024],900000);
  if(key==="frogleo")return call("gen_shape",[fd,5,5.5,1234,256,8000,10000,true],1200000);
  if(key==="hunyuan")
   return call("generation_all",[fd,null,null,null,null,30,5.0,1234,256,true,8000,true],1200000);
  if(key==="trellis2"){
   return call("start_session",[],120000).catch(function(){return [];}).then(function(){
    return call("preprocess_image",[fd],600000).catch(function(){return [fd];});
   }).then(function(out){
    return call("generate_glb",[(out&&out[0])||fd,42,"1024",7.5,0.7,12,5.0,7.5,0.5,12,3.0,1.0,0.0,12,3.0,300000,2048],1200000);
   });
  }
  /* trellis community */
  return call("start_session",[],120000).catch(function(){return [];}).then(function(){
   return call("preprocess_image",[fd],600000).catch(function(){return [fd];});
  }).then(function(out){
   return call("generate_and_extract_glb",[(out&&out[0])||fd,[],42,7.5,12,3.0,12,"stochastic",0.95,1024],1200000);
  });
 }).then(function(outputs){
  var url=findGlb(outputs,base);
  if(!url)throw new Error("no GLB in AI output");
  onStep(s.stepDown+" \u00b7 "+eng.label,88);
  return downloadGlb(url,base);
 }).then(function(glb){return {blob:glb,engine:key};});
}
function generate(blob,engineChoice,onStep){
 var order=engineChoice==="auto"?["cpu","sf3d","trellis2","hunyuan","frogleo","trellis"]:[engineChoice];
 var errors=[],i=0;
 function attempt(){
  var key=order[i];
  onStep(L().trying+" "+ENGINES[key].label+"…",5);
  return runEngine(key,blob,onStep).catch(function(e){
   errors.push(ENGINES[key].label+": "+(e&&e.message||e));
   i++;
   if(i<order.length)return attempt();
   var err=new Error(errors.join(" | "));err.allErrors=errors;throw err;
  });
 }
 return attempt();
}
window.__aqiqAi3d={ENGINES:ENGINES,generate:generate,runEngine:runEngine,
 gradioCall:gradioCall,gradioUpload:gradioUpload,findGlb:findGlb};

/* ----- UI ----- */
var ctx=null,photoData=null,viewer=null,ov=null,resultFile=null,busy=false;
function ensure(){
 if(ov)return ov;
 ov=document.createElement("div");ov.id="ai3dCreator";ov.className="p3d-overlay";ov.hidden=true;
 ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 document.body.appendChild(ov);return ov;
}
function productPhotoSrc(p){
 var srcs=[importedSrc(p.image)];
 var d=(window.__AQIQ_PRODUCT_DETAILS||{})[p.id];
 if(d&&d.gallery&&d.gallery.length){
  var g=d.gallery[0];
  if(g.indexOf("gallery:")===0&&window.__AQIQ_PRODUCT_GALLERY)srcs.unshift(window.__AQIQ_PRODUCT_GALLERY[g.slice(8)]);
 }
 return srcs[0];
}
function render(){
 var s=L();ensure();
 ov.innerHTML='<div class="p3d-card"><div class="p3d-head"><div><p class="eyebrow">AQIQ AI 3D ✦ FREE</p><h2>'+esc(s.title)+'</h2><p>'+esc(s.hint)+'</p><p class="ai3d-tips">'+esc(s.tips)+'</p></div><button type="button" class="p3d-x" data-ai3d-close aria-label="'+esc(s.close)+'">✕</button></div>'+
 '<div class="p3d-grid"><div class="p3d-controls">'+
 '<label class="p3d-upload"><span>'+esc(s.photo)+'</span>'+(photoData?'<img src="'+photoData+'" alt="">':'<strong>+</strong>')+'<input type="file" accept="image/*" data-ai3d-file></label>'+
 (ctx&&(ctx.productId||ctx.designId)?'<button type="button" class="pd-btn" data-ai3d-use>'+esc(s.useProduct)+'</button>':"")+
 '<label class="p3d-field"><span>'+esc(s.engine)+'</span><select id="ai3dEngine">'+
 '<option value="auto">'+esc(s.auto)+'</option><option value="cpu">TripoSR CPU (free, no quota)</option>'+
 '<option value="sf3d">Stable Fast 3D</option><option value="trellis2">TRELLIS.2</option>'+
 '<option value="hunyuan">Hunyuan3D 2.1</option><option value="frogleo">Hunyuan3D Shape</option>'+
 '<option value="trellis">TRELLIS</option></select></label>'+
 '<label class="p3d-field"><span>'+esc(s.room)+'</span><select id="ai3dRoom">'+BACKDROP_ORDER.map(function(r){return '<option value="'+r+'">'+esc(t(r.toLowerCase()))+'</option>';}).join("")+'</select></label>'+
 '<div class="p3d-actions"><button type="button" class="pd-btn gold" data-ai3d-generate>'+esc(s.generate)+'</button></div>'+
 '<div class="ai3d-progress" id="ai3dProgress" hidden><div class="ai3d-bar"><i id="ai3dBar"></i></div><p id="ai3dStep" role="status"></p></div>'+
 '<p class="ai3d-error" id="ai3dError" role="alert" hidden></p>'+
 '<div class="p3d-actions" id="ai3dResultBtns" hidden><button type="button" class="pd-btn gold" data-ai3d-save>'+esc(s.save)+'</button>'+
 '<button type="button" class="pd-btn" data-ai3d-download>'+esc(s.download)+'</button></div>'+
 '<button type="button" class="link-btn ai3d-quick" data-ai3d-quick>'+esc(s.quick)+'</button>'+
 '<p class="p3d-drag">'+esc(s.drag)+'<br>'+esc(s.tokenHint)+'</p></div>'+
 '<div class="model-stage p3d-stage"><img class="model-backdrop" id="ai3dBackdrop" alt=""><div class="model-host" id="ai3dHost"></div>'+
 '<div class="model-loading" id="ai3dLoading" hidden><span class="spinner"></span></div>'+
 '<div class="model-error" id="ai3dErrBox" hidden><div class="err-card"><p id="ai3dErrMsg"></p></div></div>'+
 '<div class="model-toolbar"><button class="model-tool" type="button" data-ai3d-auto>Auto-rotate</button><button class="model-tool" type="button" data-ai3d-reset>'+esc(t("resetView"))+'</button></div></div></div></div>';
 ov.querySelector("[data-ai3d-file]").addEventListener("change",function(){
  var f=this.files&&this.files[0];this.value="";if(!f)return;
  var r=new FileReader();
  r.onload=function(){photoData=r.result;resultFile=null;render();};
  r.readAsDataURL(f);
 });
 var use=ov.querySelector("[data-ai3d-use]");
 if(use)use.addEventListener("click",function(){
  var src=null;
  if(ctx.productId&&byId[ctx.productId])src=productPhotoSrc(byId[ctx.productId]);
  else if(ctx.designId&&designById(ctx.designId)){
   var d=designById(ctx.designId);src=d.images&&d.images[0]?importedSrc(d.images[0]):null;
  }
  if(src){photoData=src;resultFile=null;render();}
 });
 ov.querySelector("[data-ai3d-close]").addEventListener("click",close);
 ov.querySelector("[data-ai3d-generate]").addEventListener("click",doGenerate);
 ov.querySelector("[data-ai3d-save]").addEventListener("click",saveResult);
 ov.querySelector("[data-ai3d-download]").addEventListener("click",downloadResult);
 ov.querySelector("[data-ai3d-quick]").addEventListener("click",function(){
  close();
  if(window.__aqiqOpenPhoto3d)window.__aqiqOpenPhoto3d(ctx);
 });
 ov.querySelector("#ai3dRoom").addEventListener("change",function(){if(viewer)viewer.setBackdrop(this.value);});
 ov.querySelector("[data-ai3d-auto]").addEventListener("click",function(){if(viewer)viewer.setAutoRotate(!viewer.isAutoRotate());});
 ov.querySelector("[data-ai3d-reset]").addEventListener("click",function(){if(viewer)viewer.resetView();});
 ov.addEventListener("click",function(e){if(e.target===ov&&!busy)close();});
}
function setStep(text,pct){
 var box=ov.querySelector("#ai3dProgress");if(!box)return;
 box.hidden=false;
 ov.querySelector("#ai3dStep").textContent=text;
 if(pct!=null)ov.querySelector("#ai3dBar").style.width=Math.min(100,pct)+"%";
}
function photoBlob(){
 return new Promise(function(resolve,reject){
  var img=new Image();
  img.onload=function(){
   var max=512,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   var c=document.createElement("canvas");
   c.width=Math.max(1,Math.round(img.naturalWidth*sc));
   c.height=Math.max(1,Math.round(img.naturalHeight*sc));
   var x=c.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,c.width,c.height);
   x.drawImage(img,0,0,c.width,c.height);
   if(c.toBlob)c.toBlob(function(b){b?resolve(b):reject(new Error("image"));},"image/jpeg",0.9);
   else reject(new Error("image"));
  };
  img.onerror=function(){reject(new Error("image"));};
  img.src=photoData;
 });
}
function doGenerate(){
 var s=L();
 if(busy)return;
 if(!photoData){toast(esc(s.need));return;}
 busy=true;resultFile=null;
 var btn=ov.querySelector("[data-ai3d-generate]");
 btn.disabled=true;btn.textContent=s.generating;
 ov.querySelector("#ai3dError").hidden=true;
 ov.querySelector("#ai3dResultBtns").hidden=true;
 var engine=ov.querySelector("#ai3dEngine").value;
 photoBlob().then(function(blob){
  return generate(blob,engine,setStep);
 }).then(function(res){
  var name="aqiq-ai-3d.glb";
  try{name=((ctx&&ctx.productId&&byId[ctx.productId]?byId[ctx.productId].name:"aqiq")+"-ai-3d")
   .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+".glb";}catch(e){}
  resultFile=new File([res.blob],name,{type:"model/gltf-binary"});
  resultFile._aiEngine=res.engine;
  setStep(s.stepDone,100);
  ov.querySelector("#ai3dResultBtns").hidden=false;
  if(viewer)viewer.dispose();
  viewer=createViewer3D({host:ov.querySelector("#ai3dHost"),backdropImg:ov.querySelector("#ai3dBackdrop"),
   loadingEl:ov.querySelector("#ai3dLoading"),errorEl:ov.querySelector("#ai3dErrBox"),
   errorMsgEl:ov.querySelector("#ai3dErrMsg"),backdrop:ov.querySelector("#ai3dRoom").value,autoRotate:!REDUCED});
  return viewer.loadBlob(resultFile,{format:"glb",size:resultFile.size});
 }).catch(function(e){
  var err=ov.querySelector("#ai3dError");
  err.hidden=false;
  err.textContent=s.fail+" ("+String(e&&e.message||e).slice(0,300)+")";
  setStep(s.fail,0);
 }).then(function(){
  busy=false;btn.disabled=false;btn.textContent=s.generate;
 });
}
function downloadResult(){
 if(!resultFile)return;
 var a=document.createElement("a");
 a.href=URL.createObjectURL(resultFile);a.download=resultFile.name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
}
function saveResult(){
 var s=L();
 if(!resultFile)return;
 var done=function(){
  toast(esc(s.saved));close();
  if(ctx&&ctx.productId&&window.__aqiqOpenProductDetail){
   var cb=document.querySelector('[data-ai3d-create="'+ctx.productId+'"]');
   if(cb&&cb.getClientRects().length)window.__aqiqOpenProductDetail(ctx.productId);
  }
  if(typeof renderDashboard==="function"&&document.getElementById("dashList"))renderDashboard();
 };
 if(ctx&&ctx.formKind){
  MODEL_UI[ctx.formKind].pending={file:resultFile,name:resultFile.name,format:"glb",
   size:resultFile.size,sessionOnly:resultFile.size>MODEL_STORE_BYTES};
  if(typeof renderPendingModel==="function")renderPendingModel(ctx.formKind);
  done();return;
 }
 var item=null,key=null;
 if(ctx&&ctx.productId){item=byId[ctx.productId];key="product-"+ctx.productId;}
 else if(ctx&&ctx.designId){item=designById(ctx.designId);key="design-"+ctx.designId;}
 if(!item){downloadResult();return;}
 var old=item.model3d;
 storeModelFile(key,resultFile).then(function(meta){
  meta.ai={engine:resultFile._aiEngine||"ai",generatedAt:new Date().toISOString()};
  item.model3d=meta;
  if(old&&old.key!==meta.key)deleteModelFile(old);
  if(ctx.productId){saveProducts();refreshShop();}
  else{saveDesigns();if(typeof renderDesigns==="function")renderDesigns();}
  done();
 });
}
function open(c){
 ctx=c||{};photoData=null;resultFile=null;busy=false;
 if(ctx.productId&&byId[ctx.productId])photoData=productPhotoSrc(byId[ctx.productId]);
 else if(ctx.designId&&designById(ctx.designId)){
  var d=designById(ctx.designId);
  if(d.images&&d.images[0])photoData=importedSrc(d.images[0]);
 }
 render();ov.hidden=false;document.body.style.overflow="hidden";
}
function close(){
 if(busy)return;
 if(ov)ov.hidden=true;
 if(viewer){viewer.dispose();viewer=null;}
 document.body.style.overflow="";
}
window.__aqiqOpenAi3d=open;

/* buttons: dashboard forms + product rows + product detail */
function injectButtons(){
 var s=L();
 [["designModelBox","design"],["productModelBox","product"]].forEach(function(pair){
  var box=document.getElementById(pair[0]);
  if(box&&!document.querySelector('[data-ai3d-form="'+pair[1]+'"]')){
   var b=document.createElement("button");b.type="button";
   b.className="pd-btn gold p3d-form-btn";b.dataset.ai3dForm=pair[1];
   b.textContent=s.generate;
   box.parentNode.insertBefore(b,box.nextSibling);
  }
 });
 document.querySelectorAll("#dashList .dash-row").forEach(function(row){
  if(row.querySelector("[data-ai3d-row]"))return;
  var price=row.querySelector("[data-dash-price]");if(!price)return;
  var b=document.createElement("button");b.type="button";b.className="ctrl-btn";
  b.dataset.ai3dRow=price.dataset.dashPrice;b.textContent="✦ AI 3D";
  (row.querySelector(".pub-wrap")||row).appendChild(b);
 });
 /* optional free HF token in dashboard settings (browser-local only) */
 var contactForm=document.getElementById("contactForm");
 if(contactForm&&!document.getElementById("hfTokenField")){
  var ar=document.documentElement.lang==="ar";
  var wrap=document.createElement("div");wrap.id="hfTokenField";wrap.className="ai3d-token";
  wrap.innerHTML='<h4 class="dash-sec">'+(ar?"إنشاء ثلاثي الأبعاد بالذكاء الاصطناعي (مجاني)":"AI 3D generation (free)")+'</h4>'+
   '<p class="dash-sec-sub">'+(ar?"يعمل بدون رمز ضمن الحصة المجانية. رمز Hugging Face المجاني يزيد الحصة. يُحفظ في هذا المتصفح فقط ولا يُرسل إلى GitHub.":"Works without a token on the free quota. A free Hugging Face token raises the quota. Stored only in this browser — never sent to GitHub.")+'</p>'+
   '<label class="field wide"><span>Hugging Face token (optional)</span>'+
   '<input id="hfTokenInput" type="password" dir="ltr" autocomplete="off" placeholder="hf_…"></label>'+
   '<div class="p3d-actions"><button class="ctrl-btn" type="button" id="hfTokenSave">'+(ar?"حفظ الرمز":"Save token")+'</button>'+
   '<a class="ctrl-btn" href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener">'+(ar?"احصل على رمز مجاني":"Get a free token")+'</a></div>';
  contactForm.parentNode.insertBefore(wrap,contactForm.nextSibling);
  var inp=wrap.querySelector("#hfTokenInput");inp.value=hfToken();
  wrap.querySelector("#hfTokenSave").addEventListener("click",function(){
   try{
    if(inp.value.trim())localStorage.setItem("aqiq-hf-token-v1",inp.value.trim());
    else localStorage.removeItem("aqiq-hf-token-v1");
   }catch(e){}
   toast(ar?"تم حفظ الرمز ✦":"Token saved ✦");
  });
 }
}
document.addEventListener("click",function(e){
 var f=e.target.closest("[data-ai3d-form]");
 if(f){open({formKind:f.dataset.ai3dForm});return;}
 var r=e.target.closest("[data-ai3d-row]");
 if(r){open({productId:r.dataset.ai3dRow});return;}
 var c=e.target.closest("[data-ai3d-create]");
 if(c){open({productId:c.dataset.ai3dCreate});return;}
});
if(document.getElementById("dashList")||document.getElementById("designModelBox")){
 injectButtons();
 var orig=renderDashboard;
 if(typeof orig==="function"&&!orig._ai3dWrapped){
  var wrapped=function(){orig();injectButtons();};
  wrapped._ai3dWrapped=true;renderDashboard=wrapped;
 }
}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov&&!ov.hidden)close();});
})();
