/* AQIQ shared app (shop + dashboard page) */
window.__aqiqVersion="20270102-1";var AQIQ_VERSION="20270102-1";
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
Object.assign(I18N.en,{"lgMastEyebrow":"Interior Design Studio · Riyadh","lgMastTag":"Bespoke furniture & interiors, crafted in Saudi Arabia.","lgMadeSaudi":"Made in Saudi Arabia","lgProjectsDone":"Projects completed"});
Object.assign(I18N.ar,{"lgMastEyebrow":"استوديو تصميم داخلي · الرياض","lgMastTag":"أثاث وتصاميم داخلية حسب الطلب، صُنعت في السعودية.","lgMadeSaudi":"صُنع في السعودية","lgProjectsDone":"مشروع منجز"});

Object.assign(I18N.en,{"navServices":"Services","svcEyebrow":"Services","svcTitle":"We design, <em>you live</em>","svcText":"From a single corner to the full home — measured, designed, delivered and installed by one team.","requestService":"Request this service","svcLivingT":"Living Room Design","svcLivingP":"Layout, sofa, lighting and storage composed around how you actually live.","svcBedroomT":"Bedroom Design","svcBedroomP":"Beds, wardrobes and calm palettes for deeper sleep.","svcKitchenT":"Kitchen Design","svcKitchenP":"Islands, cabinetry and stone — measured and installed by our team.","svcOfficeT":"Office Design","svcOfficeP":"Home offices and workspaces with presence and focus.","svcFullT":"Full Home Design","svcFullP":"Every room, one language — from first sketch to final cushion.","svcCustomT":"Custom Furniture","svcCustomP":"A piece made only for you — sketched, rendered in 3D, then hand-finished in our atelier.","inqEyebrow":"Start a project","inqTitle":"Tell us about <em>your room.</em>","inqText":"Send a design inquiry and our team will reply with next steps, ideas and a quotation in SAR.","inqStep1":"Share your room, budget and what you dream of.","inqStep2":"We reply on your preferred channel to discuss details.","inqStep3":"You preview the design and 3D renders before we build.","inqName":"Your name *","inqPhone":"Phone / WhatsApp *","inqEmail":"Email (optional)","inqCity":"City","inqService":"Service needed *","inqChoose":"Choose a service…","roomFullHome":"Full home","roomOther":"Other","inqBudget":"Budget (SAR)","budget1":"Under SAR 10,000","budget2":"SAR 10,000 – 25,000","budget3":"SAR 25,000 – 50,000","budget4":"SAR 50,000 – 100,000","budget5":"Over SAR 100,000","budget6":"Not sure yet","inqSize":"Room size","inqSizePh":"e.g. 5 × 4 m","inqContact":"Preferred contact method","contactWhats":"WhatsApp","contactPhone":"Phone call","contactEmail":"Email","inqMessage":"Message / details","inqMessagePh":"Tell us about the space, the style you love, colours, timing…","inqSend":"Send design inquiry","inqOkTitle":"Thank you — inquiry received ✦","inqOkText":"Our design team will contact you soon on your preferred channel.","inqAgain":"Send another inquiry","inqErrRequired":"Please add your name, phone / WhatsApp and the service you need.","inqErrPhone":"Please enter a valid phone / WhatsApp number.","inqErrEmail":"That email address does not look right.","inqToast":"Inquiry sent — <b>thank you</b> ✦","tabMain":"Designs & Products","tabInquiries":"Inquiries","inqManage":"Client inquiries","inqManageText":"Design inquiries sent from the website. Update the status as you work with each client.","inqEmptyTitle":"No inquiries yet.","inqEmptyText":"When a client sends a design inquiry from the website, it will appear here.","statInquiries":"Inquiries","statNewInquiries":"New inquiries","statusNew":"New","statusContacted":"Contacted","statusQuoted":"Quoted","statusDone":"Done","inqClient":"Client","inqPrefers":"Prefers","inqStatusSaved":"Inquiry status saved ✦","inqDeleted":"Inquiry deleted ✦"});
Object.assign(I18N.ar,{"navServices":"الخدمات","svcEyebrow":"خدمات التصميم الداخلي — سكني وتجاري وفنادق","svcTitle":"نصمم الغرفة،<br><em>وأنت تعيش فيها.</em>","svcText":"من ركن واحد إلى منزل كامل — يصمم فريق عقيق التوزيع والألوان والأثاث واللمسات الأخيرة، ثم يعرض عليك الصور ثلاثية الأبعاد قبل صناعة أي شيء.","requestService":"اطلب هذه الخدمة","svcLivingT":"تصميم غرفة المعيشة","svcLivingP":"غرفة معيشة مصممة لأمسيات طويلة — الجلوس والإضاءة والألوان والقطع التي تجعلها غرفتك.","svcBedroomT":"تصميم غرفة النوم","svcBedroomP":"راحة تتشكل في ضوء ناعم — السرير والتخزين وألوان هادئة لصباحات أبطأ.","svcKitchenT":"تصميم المطبخ","svcKitchenP":"مطبخ دافئ للاجتماع — التوزيع والخزائن والحجر وتفاصيل ذهبية تعمل بجمال.","svcOfficeT":"تصميم المكتب","svcOfficeP":"مكتب هادئ بمساحة للتركيز — مكتب وتخزين وضوء يُبقي الأفكار متدفقة.","svcFullT":"تصميم منزل كامل","svcFullP":"كل الغرف، وفخامة هادئة واحدة — منزل كامل يصممه عقيق ويعرضه ويفرشه.","svcCustomT":"أثاث حسب الطلب","svcCustomP":"قطعة تُصنع لك وحدك — تُرسم وتُعرض ثلاثية الأبعاد ثم تُشطّب يدوياً في مشغلنا.","inqEyebrow":"ابدأ مشروعاً","inqTitle":"أخبرنا عن <em>غرفتك.</em>","inqText":"أرسل طلب تصميم وسيرد فريقنا بالخطوات التالية والأفكار وعرض سعر بالريال السعودي.","inqStep1":"شاركنا غرفتك وميزانيتك وما تحلم به.","inqStep2":"نرد عليك عبر قناتك المفضلة لمناقشة التفاصيل.","inqStep3":"تعاين التصميم والصور ثلاثية الأبعاد قبل أن نصنع.","inqName":"اسمك *","inqPhone":"الهاتف / واتساب *","inqEmail":"البريد الإلكتروني (اختياري)","inqCity":"المدينة","inqService":"الخدمة المطلوبة *","inqChoose":"اختر خدمة…","roomFullHome":"منزل كامل","roomOther":"أخرى","inqBudget":"الميزانية (SAR)","budget1":"أقل من SAR 10,000","budget2":"SAR 10,000 – 25,000","budget3":"SAR 25,000 – 50,000","budget4":"SAR 50,000 – 100,000","budget5":"أكثر من SAR 100,000","budget6":"لست متأكداً بعد","inqSize":"حجم الغرفة","inqSizePh":"مثال: 5 × 4 م","inqContact":"طريقة التواصل المفضلة","contactWhats":"واتساب","contactPhone":"مكالمة هاتفية","contactEmail":"البريد الإلكتروني","inqMessage":"الرسالة / التفاصيل","inqMessagePh":"أخبرنا عن المساحة والطراز الذي تحبه والألوان والتوقيت…","inqSend":"أرسل طلب التصميم","inqOkTitle":"شكراً — تم استلام طلبك ✦","inqOkText":"سيتواصل معك فريق التصميم قريباً عبر قناتك المفضلة.","inqAgain":"أرسل طلباً آخر","inqErrRequired":"يرجى إضافة اسمك ورقم الهاتف / واتساب والخدمة التي تحتاجها.","inqErrPhone":"يرجى إدخال رقم هاتف / واتساب صحيح.","inqErrEmail":"يبدو أن البريد الإلكتروني غير صحيح.","inqToast":"تم إرسال الطلب — <b>شكراً لك</b> ✦","tabMain":"التصاميم والمنتجات","tabInquiries":"الطلبات","inqManage":"طلبات العملاء","inqManageText":"طلبات التصميم المرسلة من الموقع. حدّث الحالة أثناء عملك مع كل عميل.","inqEmptyTitle":"لا توجد طلبات بعد.","inqEmptyText":"عندما يرسل عميل طلب تصميم من الموقع، سيظهر هنا.","statInquiries":"الطلبات","statNewInquiries":"طلبات جديدة","statusNew":"جديد","statusContacted":"تم التواصل","statusQuoted":"تم التسعير","statusDone":"منجز","inqClient":"العميل","inqPrefers":"يفضل","inqStatusSaved":"تم حفظ حالة الطلب ✦","inqDeleted":"تم حذف الطلب ✦"});

Object.assign(I18N.en,{"navContact":"Contact","contactEyebrow":"Contact","contactTitle":"Talk to <em>A.QIQ</em>","contactText":"Fastest on WhatsApp. Call us, or come see the pieces in person.","contactSideText":"Private showroom appointments, design consultations and white-glove delivery across the city. Get directions, call, or start a WhatsApp chat with the AQIQ team.","getDirections":"Get Directions","callUs":"Call Us","whatsUs":"WhatsApp Us","cBusiness":"Business","cAddressLbl":"Address","cHoursLbl":"Working hours","tabContent":"Website Text & Contact","editTextTitle":"Edit website text","editTextText":"Change the words on the website in English and Arabic. Saving updates the website immediately in both languages. Tip: wrap words in <em>…</em> for gold italic.","saveText":"Save website text","resetText":"Reset text to default","resetTextConfirm":"Tap again to reset all text","textSavedToast":"Website text saved — the site is updated ✦","textResetToast":"Website text restored to default ✦","contactSettingsTitle":"Contact & location settings","contactSettingsText":"Your business details for the Contact section and footer. The Get Directions button uses your Google Maps link, or builds one from your address.","bizName":"Business name","cPhone":"Phone","cWhats":"WhatsApp number","cEmail":"Email","cAddress":"Address","cAddressPh":"Street, district","cHours":"Working hours","cHoursPh":"Mon – Sat · 10am – 8pm","cMaps":"Google Maps link / directions URL","cMapQuery":"Map location / search query (showroom)","cMapQueryHint":"Shown as the Google Map on the Contact tab. Leave empty to use the business name + address + city.","mapTitle":"Visit our showroom","mapOpen":"Open in Google Maps","saveContact":"Save contact settings","cLogo":"Website logo","cLogoRemove":"Use default AQIQ logo","cLogoHint":"Shown in the website header, footer and invoices. Transparent PNG works best. Leave empty to use the AQIQ logo.","cLogoReady":"Logo ready — press Save contact settings to apply it.","contactSavedToast":"Contact settings saved — the site is updated ✦","tfTopbar":"Announcement bar","tfHeroEyebrow":"Hero — small line","tfHeroLine1":"Hero — headline line 1","tfHeroLine2":"Hero — headline line 2","tfHeroLede":"Hero — description","tfExplore":"Hero — first button","tfViewDesigns":"Hero — second button","tfCatTitle":"Rooms heading","tfColEyebrow":"Collection — small line","tfColTitle":"Pieces heading","tfColText":"Collection — description","tfDesignsEyebrow":"Designs — small line","tfDesignsTitle":"Designs & renders heading","tfDesignsText":"Designs — description","tfSvcEyebrow":"Services — small line","tfSvcTitle":"Services heading","tfSvcText":"Services — description","tfStoryEyebrow":"Story / showroom — small line","tfStoryTitle":"Story heading","tfStoryP1":"Story — paragraph 1","tfStoryP2":"Showroom — paragraph 2","tfNewsEyebrow":"Newsletter — small line","tfNewsTitle":"Newsletter heading","tfNewsText":"Newsletter — description","tfFootText":"Footer text"});
Object.assign(I18N.ar,{"navContact":"تواصل معنا","contactEyebrow":"زورونا","contactTitle":"تفضلوا <em>واجلسوا قليلاً.</em>","contactText":"زوروا صالة العرض، أو اتصلوا بنا، أو راسلونا على واتساب — يسعدنا مساعدتكم في تكوين غرفتكم.","contactSideText":"مواعيد خاصة في صالة العرض، واستشارات تصميم، وتوصيل فاخر في أنحاء المدينة. احصلوا على الاتجاهات، أو اتصلوا، أو ابدأوا محادثة واتساب مع فريق عقيق.","getDirections":"احصل على الاتجاهات","callUs":"اتصل بنا","whatsUs":"واتساب","cBusiness":"النشاط","cAddressLbl":"العنوان","cHoursLbl":"ساعات العمل","tabContent":"نصوص الموقع والتواصل","editTextTitle":"تعديل نصوص الموقع","editTextText":"غيّر كلمات الموقع بالإنجليزية والعربية. الحفظ يحدّث الموقع فوراً باللغتين. تلميح: ضع الكلمات بين <em>…</em> لتظهر بذهبي مائل.","saveText":"حفظ نصوص الموقع","resetText":"استعادة النصوص الافتراضية","resetTextConfirm":"اضغط مرة أخرى لاستعادة كل النصوص","textSavedToast":"تم حفظ نصوص الموقع — الموقع محدّث ✦","textResetToast":"تمت استعادة نصوص الموقع الافتراضية ✦","contactSettingsTitle":"إعدادات التواصل والموقع","contactSettingsText":"بيانات نشاطك لقسم التواصل وتذييل الموقع. زر الاتجاهات يستخدم رابط خرائط Google الخاص بك، أو يبنيه من عنوانك.","bizName":"اسم النشاط","cPhone":"الهاتف","cWhats":"رقم واتساب","cEmail":"البريد الإلكتروني","cAddress":"العنوان","cAddressPh":"الشارع، الحي","cHours":"ساعات العمل","cHoursPh":"الاثنين – السبت · 10 صباحاً – 8 مساءً","cMaps":"رابط خرائط Google / الاتجاهات","cMapQuery":"موقع الخريطة / نص البحث (المعرض)","cMapQueryHint":"يظهر كخريطة Google في تبويب التواصل. اتركه فارغاً لاستخدام اسم النشاط + العنوان + المدينة.","mapTitle":"زوروا معرضنا","mapOpen":"افتح في خرائط Google","saveContact":"حفظ إعدادات التواصل","cLogo":"شعار الموقع","cLogoRemove":"استخدام شعار عقيق الافتراضي","cLogoHint":"يظهر في ترويسة الموقع وتذييله والفواتير. يُفضّل PNG بخلفية شفافة. اتركه فارغاً لاستخدام شعار عقيق.","cLogoReady":"الشعار جاهز — اضغط حفظ إعدادات التواصل لتطبيقه.","contactSavedToast":"تم حفظ إعدادات التواصل — الموقع محدّث ✦","tfTopbar":"شريط الإعلان","tfHeroEyebrow":"الرئيسية — السطر الصغير","tfHeroLine1":"الرئيسية — العنوان سطر 1","tfHeroLine2":"الرئيسية — العنوان سطر 2","tfHeroLede":"الرئيسية — الوصف","tfExplore":"الرئيسية — الزر الأول","tfViewDesigns":"الرئيسية — الزر الثاني","tfCatTitle":"عنوان الغرف","tfColEyebrow":"المجموعة — السطر الصغير","tfColTitle":"عنوان القطع","tfColText":"المجموعة — الوصف","tfDesignsEyebrow":"التصاميم — السطر الصغير","tfDesignsTitle":"عنوان التصاميم والعروض","tfDesignsText":"التصاميم — الوصف","tfSvcEyebrow":"الخدمات — السطر الصغير","tfSvcTitle":"عنوان الخدمات","tfSvcText":"الخدمات — الوصف","tfStoryEyebrow":"قصتنا / صالة العرض — السطر الصغير","tfStoryTitle":"عنوان القصة","tfStoryP1":"قصتنا — فقرة 1","tfStoryP2":"صالة العرض — فقرة 2","tfNewsEyebrow":"النشرة — السطر الصغير","tfNewsTitle":"عنوان النشرة","tfNewsText":"النشرة — الوصف","tfFootText":"نص التذييل"});
Object.assign(I18N.en,{"view3d": "View in 3D", "upload3d": "Upload 3D file (optional)", "choose3d": "Tap to upload a 3D file — or drop it here", "modelHelp": "Supported: GLB, glTF, OBJ, STL, PLY, FBX, DAE (Collada), 3DS and USDZ. STEP, IGES, SKP, MAX and BLEND files need conversion to GLB, FBX or OBJ first. For glTF with separate texture files, upload a single GLB instead. The model previews here immediately, before you save.", "modelHelpShort": "Designs and furniture with a 3D file show a “View in 3D” button — drag to rotate the piece, pinch or scroll to zoom — the product is shown on a plain background.", "modelStorageNote": "In this preview, 3D files are saved in this browser (IndexedDB) — best under 50 MB. Larger files preview and stay for this session only.", "remove3d": "Remove 3D file", "add3d": "Add 3D file", "preview3d": "Preview 3D", "viewerEyebrow": "3D Preview", "viewerHint": "Drag to rotate · Scroll or pinch to zoom · Right-drag to pan", "autoRotate": "Auto-rotate", "resetView": "Reset view", "fullscreen": "Fullscreen", "loading3d": "Loading 3D model…", "err3dTitle": "This 3D file could not be opened", "err3dFormat": "Unsupported file type. Please upload GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS or USDZ.", "err3dTooLarge": "That 3D file is too large for the preview (max 120 MB). Please export a smaller, optimised version — ideally GLB.", "err3dMissing": "The 3D file is no longer saved in this browser. Please upload it again from the dashboard.", "err3dGeneric": "The file may be damaged, or it may need separate texture files. A single GLB file works best.", "err3dGltfExternal": "This glTF file needs separate .bin / texture files, which a single upload cannot include. Please export it as one GLB file and upload that instead.", "errFullscreen": "Fullscreen is not available in this browser.", "closeViewer": "Close 3D viewer", "modelSavedSession": "this session only", "modelAttached": "3D file attached", "modelRemoved": "3D file removed"});
Object.assign(I18N.ar,{"view3d": "عرض ثلاثي الأبعاد", "upload3d": "رفع ملف ثلاثي الأبعاد (اختياري)", "choose3d": "اضغط لرفع ملف ثلاثي الأبعاد — أو اسحبه إلى هنا", "modelHelp": "الصيغ المدعومة: GLB وglTF وOBJ وSTL وPLY وFBX وDAE (Collada) و3DS وUSDZ. ملفات STEP وIGES وSKP وMAX وBLEND تحتاج أولاً إلى التحويل إلى GLB أو FBX أو OBJ. وإذا كان ملف glTF يعتمد على ملفات خامات منفصلة، فارفع ملف GLB واحداً بدلاً منه. تظهر معاينة النموذج هنا فوراً قبل الحفظ.", "modelHelpShort": "التصاميم وقطع الأثاث التي لها ملف ثلاثي الأبعاد يظهر عليها زر «عرض ثلاثي الأبعاد» — اسحب لتدوير القطعة، وقرّب بإصبعين أو بعجلة الفأرة — يظهر المنتج على خلفية بسيطة.", "modelStorageNote": "في هذه المعاينة، تُحفظ الملفات ثلاثية الأبعاد في هذا المتصفح (IndexedDB) — والأفضل أن تكون أقل من 50 ميغابايت. الملفات الأكبر تُعاين وتبقى لهذه الجلسة فقط.", "remove3d": "إزالة الملف ثلاثي الأبعاد", "add3d": "إضافة ملف ثلاثي الأبعاد", "preview3d": "معاينة ثلاثية الأبعاد", "viewerEyebrow": "معاينة ثلاثية الأبعاد", "viewerHint": "اسحب للتدوير · قرّب بعجلة الفأرة أو بإصبعين · اسحب بالزر الأيمن للتحريك", "autoRotate": "تدوير تلقائي", "resetView": "إعادة العرض", "fullscreen": "ملء الشاشة", "loading3d": "جارٍ تحميل النموذج ثلاثي الأبعاد…", "err3dTitle": "تعذّر فتح هذا الملف ثلاثي الأبعاد", "err3dFormat": "نوع ملف غير مدعوم. يرجى رفع GLB أو glTF أو OBJ أو STL أو PLY أو FBX أو DAE أو 3DS أو USDZ.", "err3dTooLarge": "هذا الملف ثلاثي الأبعاد كبير جداً للمعاينة (الحد الأقصى 120 ميغابايت). يرجى تصدير نسخة أصغر ومحسّنة — ويفضل GLB.", "err3dMissing": "لم يعد الملف ثلاثي الأبعاد محفوظاً في هذا المتصفح. يرجى رفعه مجدداً من لوحة التحكم.", "err3dGeneric": "قد يكون الملف تالفاً، أو قد يحتاج إلى ملفات خامات منفصلة. ملف GLB واحد يعمل بشكل أفضل.", "err3dGltfExternal": "يحتاج ملف glTF هذا إلى ملفات .bin / خامات منفصلة لا يمكن أن يشملها رفع واحد. يرجى تصديره كملف GLB واحد ورفعه بدلاً منه.", "errFullscreen": "وضع ملء الشاشة غير متاح في هذا المتصفح.", "closeViewer": "إغلاق العارض ثلاثي الأبعاد", "modelSavedSession": "لهذه الجلسة فقط", "modelAttached": "تم إرفاق الملف ثلاثي الأبعاد", "modelRemoved": "تمت إزالة الملف ثلاثي الأبعاد"});
Object.assign(I18N.en,{"skipContent": "Skip to collection", "trustLabel": "Why Choose AQIQ Furniture?", "trustDeliveryT": "Premium Quality", "trustDeliveryP": "We use only the finest materials sourced locally and internationally, ensuring durability and timeless beauty.", "trustInstallT": "Custom Designs", "trustInstallP": "Tailor every detail to match your unique style and needs with our bespoke design service.", "trustWarrantyT": "Fast Delivery", "trustWarrantyP": "Quick and reliable delivery across Saudi Arabia with professional installation services.", "trustConsultT": "Expert Team", "trustConsultP": "Professional designers and craftsmen with years of experience dedicated to excellence.", "footLabel": "Footer", "footQuick": "Quick Links", "footLegal": "Legal", "privacy": "Privacy Policy", "terms": "Terms & Conditions", "close": "Close", "legalReview": "Draft for review — please review and replace this text with your final policy before launch.", "backTop": "Back to top", "loadingCollection": "Loading the collection…", "loadingDesigns": "Loading designs…", "clearSearch": "Clear search", "clearFilters": "Clear search & filters", "viewAllDesigns": "View all designs", "browseCollection": "Browse the collection", "quickTitle": "Quick actions", "quickUploadT": "Upload a new design", "quickUploadP": "Add render images and a 3D file", "quickInquiriesT": "Review inquiries", "quickInquiriesP": "Client requests and their status", "quickTextT": "Edit website text", "quickTextP": "English and Arabic wording", "quickContactT": "Contact & location", "quickContactP": "Phone, WhatsApp and directions", "overviewSummary": "Published designs: {designs} · Products: {products} · New inquiries: {inquiries}", "statModels": "3D Models", "inqSending": "Sending…", "saving": "Saving…", "newsInvalid": "Please enter a valid email address.", "contactSideTitle": "Showroom & concierge", "rightsReserved": "All rights reserved.", "logoHome": "AQIQ Furniture and Designs — home"});
Object.assign(I18N.ar,{"skipContent": "تخطَّ إلى المحتوى", "trustLabel": "لماذا تختار عقيق للأثاث؟", "trustDeliveryT": "جودة عالية", "trustDeliveryP": "نستخدم أجود المواد المحلية والعالمية لضمان المتانة والجمال الدائم.", "trustInstallT": "تصاميم مخصصة", "trustInstallP": "صمّم كل التفاصيل بما يناسب أسلوبك واحتياجاتك مع خدمة التصميم الخاصة بنا.", "trustWarrantyT": "توصيل سريع", "trustWarrantyP": "توصيل سريع وموثوق في أنحاء السعودية مع خدمات تركيب احترافية.", "trustConsultT": "فريق خبير", "trustConsultP": "مصممون وحرفيون محترفون بخبرة سنوات ملتزمون بالتميز.", "footLabel": "تذييل الصفحة", "footQuick": "روابط سريعة", "footLegal": "قانوني", "privacy": "سياسة الخصوصية", "terms": "الشروط والأحكام", "close": "إغلاق", "legalReview": "مسودة للمراجعة — يرجى مراجعة هذا النص واستبداله بسياستك النهائية قبل الإطلاق.", "backTop": "العودة إلى الأعلى", "loadingCollection": "جارٍ تحميل المجموعة…", "loadingDesigns": "جارٍ تحميل التصاميم…", "clearSearch": "مسح البحث", "clearFilters": "مسح البحث والفلاتر", "viewAllDesigns": "عرض كل التصاميم", "browseCollection": "تصفح المجموعة", "quickTitle": "إجراءات سريعة", "quickUploadT": "رفع تصميم جديد", "quickUploadP": "أضف صور العرض وملفاً ثلاثي الأبعاد", "quickInquiriesT": "مراجعة الاستفسارات", "quickInquiriesP": "طلبات العملاء وحالاتها", "quickTextT": "تحرير نص الموقع", "quickTextP": "الصياغة بالإنجليزية والعربية", "quickContactT": "التواصل والموقع", "quickContactP": "الهاتف وواتساب والاتجاهات", "overviewSummary": "التصاميم المنشورة: {designs} · المنتجات: {products} · الاستفسارات الجديدة: {inquiries}", "statModels": "نماذج ثلاثية الأبعاد", "inqSending": "جارٍ الإرسال…", "saving": "جارٍ الحفظ…", "newsInvalid": "يرجى إدخال بريد إلكتروني صحيح.", "contactSideTitle": "صالة العرض وخدمة العملاء", "rightsReserved": "جميع الحقوق محفوظة.", "logoHome": "عقيق للأثاث والتصميم — الرئيسية"});
Object.assign(I18N.en,{"dashNavHome":"Overview","dashBack":"← Back","dashSectionsTitle":"Dashboard sections","secDescMain":"Upload designs, renders, 3D files and products","secDescCategories":"Create filter tabs and subcategories","secDescOffers":"Discounts, sale prices and offer dates","secDescReviews":"Approve and manage customer reviews","secDescFaq":"Questions and answers on the website","secDescDocs":"Create, download and send documents","secDescInquiries":"Client requests and their status","secDescMail":"Inbox, sent and new messages","secDescEmployees":"Staff logins, roles and access","secDescContent":"Wording, phone, WhatsApp and directions"});
Object.assign(I18N.ar,{"dashNavHome":"نظرة عامة","dashBack":"العودة →","dashSectionsTitle":"أقسام لوحة التحكم","secDescMain":"رفع التصاميم والصور والملفات ثلاثية الأبعاد والمنتجات","secDescCategories":"إنشاء تبويبات التصفية والفئات الفرعية","secDescOffers":"الخصومات وأسعار البيع وتواريخ العروض","secDescReviews":"اعتماد وإدارة تقييمات العملاء","secDescFaq":"الأسئلة والأجوبة على الموقع","secDescDocs":"إنشاء المستندات وتنزيلها وإرسالها","secDescInquiries":"طلبات العملاء وحالاتها","secDescMail":"الوارد والمرسل والرسائل الجديدة","secDescEmployees":"دخول الموظفين والأدوار والصلاحيات","secDescContent":"النصوص والهاتف وواتساب والاتجاهات"});
Object.assign(I18N.en,{"dashGroupOverview":"Overview","dashGroupShop":"Shop","dashGroupContent":"Content","dashGroupBusiness":"Business","dashSearchPh":"Search dashboard sections… ( / )","dashSearchLabel":"Search dashboard sections","dashNoSection":"No section matches","dashMenu":"Open dashboard menu","dashMenuShort":"Menu","dashMore":"More","dashNavProducts":"Products","quickAddProduct":"Add product","quickCatalog":"Download catalog","quickInvoice":"New invoice","quickOffer":"New offer"});
Object.assign(I18N.ar,{"dashGroupOverview":"نظرة عامة","dashGroupShop":"المتجر","dashGroupContent":"المحتوى","dashGroupBusiness":"الأعمال","dashSearchPh":"ابحث في أقسام لوحة التحكم… ( / )","dashSearchLabel":"بحث أقسام لوحة التحكم","dashNoSection":"لا يوجد قسم مطابق","dashMenu":"فتح قائمة لوحة التحكم","dashMenuShort":"القائمة","dashMore":"المزيد","dashNavProducts":"المنتجات","quickAddProduct":"إضافة منتج","quickCatalog":"تنزيل الكتالوج","quickInvoice":"فاتورة جديدة","quickOffer":"عرض جديد"});

Object.assign(I18N.en,{"tabServices":"Services","secDescServices":"Highlight services on home, Services tab and catalog","svcHighlightKicker":"Services highlight","svcHighlightTitle":"Design for every space — residential, commercial, hotels & more","svcHighlightCta":"Explore all services","svcTabTitle":"Our design services","svcTabSub":"Choose a service to start your project inquiry — interior, outdoor, furniture, electrical and mechanical design for residential, commercial, hotels, restaurants, retail, offices and every space that needs interior design.","svcRequest":"Request this service","svcIndoorT":"Interior Design — Residential, Commercial & Hotels","svcIndoorP":"Complete interior design wherever it is needed — homes and villas, offices, hotels, restaurants, cafés, retail and commercial spaces — layout, colours, materials, lighting and furniture composed as one calm, balanced space.","svcOutdoorT":"Outdoor Space Design","svcOutdoorP":"Terraces, balconies, gardens, hotel and restaurant outdoor seating designed for shade, comfort and evening gatherings, with furniture and finishes chosen for outdoor life.","svcFurnitureT":"Furniture Design","svcFurnitureP":"Furniture designed for homes, hotels, restaurants, offices and commercial spaces — proportions, materials and details drawn first, then made to fit the space they belong to.","svcElectricalT":"Electrical Design — Residential, Commercial & Hotels","svcElectricalP":"Electrical design for residential, commercial, hotels, restaurants, retail, offices and every interior space: lighting layouts, power points, switches and cable routes planned with the interior, so light and power land exactly where the design needs them.","svcMechanicalT":"Mechanical Design — Residential, Commercial & Hotels","svcMechanicalP":"Mechanical design for residential, commercial, hotels, restaurants, retail, offices and every interior space: air-conditioning, ventilation and plumbing layouts coordinated with ceilings, walls and furniture, so systems stay quiet, hidden and easy to maintain.","svcIncLayout":"Layout & space planning","svcIncColour":"Colour & material palette","svcIncLighting":"Lighting design","svcIncFurnitureSel":"Furniture selection","svcIncShade":"Shade & seating zones","svcIncOutFurniture":"Outdoor furniture","svcIncPlanting":"Planting & finishes","svcIncEvening":"Evening lighting","svcIncDrawings":"Design drawings","svcIncMaterials":"Material selection","svcIncMadeMeasure":"Made-to-measure sizing","svcIncFinish":"Finish & detailing","svcIncLightLayout":"Lighting layout","svcIncPower":"Power & switch points","svcIncCable":"Cable routes","svcIncLoads":"Load planning","svcIncAc":"AC layout","svcIncVent":"Ventilation","svcIncPlumbing":"Plumbing layout","svcIncCoord":"Coordination with interiors","svcManage":"Services highlight","svcManageText":"Edit the services shown on the home page, Services tab and catalog. Write English — Arabic auto-translates on save if left empty. Tick Highlight to feature a service on the home page.","svcAdd":"Add a service","svcEdit":"Edit service","svcTitleEn":"Service title (English) *","svcTitleAr":"Service title (Arabic, auto)","svcDescEn":"Description (English)","svcDescAr":"Description (Arabic, auto)","svcIncludesEn":"Includes (English, comma separated)","svcIncludesAr":"Includes (Arabic, auto)","svcIcon":"Icon","svcHighlight":"Highlight on home page","svcSave":"Save service","svcSaved":"Service saved — website updated ✦","svcDeleted":"Service deleted ✦","svcReset":"Restore default services","svcResetConfirm":"Tap again to restore defaults","svcErrTitle":"Please add a service title.","svcHide":"Hide","svcShow":"Show","svcHighlighted":"Highlighted","svcHiddenLbl":"Hidden"});
Object.assign(I18N.ar,{"tabServices":"الخدمات","secDescServices":"إبراز الخدمات في الرئيسية وتبويب الخدمات والكتالوج","svcHighlightKicker":"أبرز خدماتنا","svcHighlightTitle":"تصميم لكل مساحة — سكني وتجاري وفنادق وأكثر","svcHighlightCta":"استكشف كل الخدمات","svcTabTitle":"خدمات التصميم لدينا","svcTabSub":"اختر خدمة لبدء طلب مشروعك — تصميم داخلي وخارجي وأثاث وكهرباء وميكانيكا للمساحات السكنية والتجارية والفنادق والمطاعم والمحلات والمكاتب وكل مساحة تحتاج تصميماً داخلياً.","svcRequest":"اطلب هذه الخدمة","svcIndoorT":"التصميم الداخلي — سكني وتجاري وفنادق","svcIndoorP":"تصميم داخلي متكامل أينما احتيج إليه — المنازل والفلل والمكاتب والفنادق والمطاعم والمقاهي والمحلات والمساحات التجارية — التوزيع والألوان والمواد والإضاءة والأثاث في مساحة واحدة هادئة ومتوازنة.","svcOutdoorT":"تصميم المساحات الخارجية","svcOutdoorP":"تراسات وشرفات وحدائق ومناطق جلوس خارجية مصممة للظل والراحة وجلسات المساء، مع أثاث وتشطيبات مختارة للحياة الخارجية.","svcFurnitureT":"تصميم الأثاث","svcFurnitureP":"قطع أثاث مصممة لمساحتك وأسلوب حياتك — تُرسم المقاسات والمواد والتفاصيل أولاً، ثم تُصنع لتناسب الغرفة التي تنتمي إليها.","svcElectricalT":"التصميم الكهربائي — سكني وتجاري وفنادق","svcElectricalP":"تصميم كهربائي للمساحات الداخلية والتجارية: مخططات الإضاءة ونقاط الكهرباء والمفاتيح ومسارات الكابلات مخططة مع التصميم الداخلي — سكني وتجاري وفنادق، لتصل الإضاءة والطاقة تماماً حيث يحتاجها التصميم.","svcMechanicalT":"التصميم الميكانيكي — سكني وتجاري وفنادق","svcMechanicalP":"تصميم ميكانيكي للمساحات السكنية والتجارية والفنادق والمطاعم والمحلات والمكاتب وكل مساحة داخلية: مخططات التكييف والتهوية والسباكة منسّقة مع الأسقف والجدران والأثاث، لتبقى الأنظمة هادئة ومخفية وسهلة الصيانة.","svcIncLayout":"التوزيع وتخطيط المساحة","svcIncColour":"لوحة الألوان والمواد","svcIncLighting":"تصميم الإضاءة","svcIncFurnitureSel":"اختيار الأثاث","svcIncShade":"مناطق الظل والجلوس","svcIncOutFurniture":"أثاث خارجي","svcIncPlanting":"الزراعة والتشطيبات","svcIncEvening":"إضاءة المساء","svcIncDrawings":"رسومات التصميم","svcIncMaterials":"اختيار المواد","svcIncMadeMeasure":"مقاسات حسب الطلب","svcIncFinish":"التشطيب والتفاصيل","svcIncLightLayout":"مخطط الإضاءة","svcIncPower":"نقاط الكهرباء والمفاتيح","svcIncCable":"مسارات الكابلات","svcIncLoads":"تخطيط الأحمال","svcIncAc":"مخطط التكييف","svcIncVent":"التهوية","svcIncPlumbing":"مخطط السباكة","svcIncCoord":"التنسيق مع التصميم الداخلي — سكني وتجاري وفنادق","svcManage":"أبرز الخدمات","svcManageText":"عدّل الخدمات المعروضة في الصفحة الرئيسية وتبويب الخدمات والكتالوج. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة. فعّل «إبراز» لعرض الخدمة في الرئيسية.","svcAdd":"إضافة خدمة","svcEdit":"تعديل الخدمة","svcTitleEn":"عنوان الخدمة (بالإنجليزية) *","svcTitleAr":"عنوان الخدمة (بالعربية، تلقائي)","svcDescEn":"الوصف (بالإنجليزية)","svcDescAr":"الوصف (بالعربية، تلقائي)","svcIncludesEn":"يشمل (بالإنجليزية، مفصول بفواصل)","svcIncludesAr":"يشمل (بالعربية، تلقائي)","svcIcon":"الأيقونة","svcHighlight":"إبراز في الصفحة الرئيسية","svcSave":"حفظ الخدمة","svcSaved":"تم حفظ الخدمة — الموقع محدّث ✦","svcDeleted":"تم حذف الخدمة ✦","svcReset":"استعادة الخدمات الافتراضية","svcResetConfirm":"اضغط مرة أخرى للاستعادة","svcErrTitle":"يرجى إضافة عنوان الخدمة.","svcHide":"إخفاء","svcShow":"إظهار","svcHighlighted":"مُبرزة","svcHiddenLbl":"مخفية"});
var AR_PRODUCTS={"sunday-sofa": {"detail": "مكانك المفضل للاسترخاء", "desc": "وسائد عميقة وسخية بشكل ناعم يسهل حبه. صُنعت لأمسيات طويلة وصحبة طيبة وقيلولة أحياناً."}, "stillwater-chair": {"detail": "مساحة صغيرة خاصة بك", "desc": "مكان منحوت للوقوف والتأمل، بمنحنيات مرحبة وراحة تجعل فصلاً آخر من الكتاب لا مفر منه."}, "slow-morning-bed": {"detail": "استيقظ على مهل أكثر", "desc": "هيكل دافئ وثابت بحضور مدروس. صُنع ليجعل غرفة نومك سببك المفضل للبقاء."}, "gather-table": {"detail": "مكان لشخص آخر", "desc": "خشب صادق ومنحنيات لطيفة ومساحة لمن تنوي دعوتهم منذ زمن. دائماً هناك مكان على الطاولة."}, "by-the-window": {"detail": "لأمسيات مشمسة", "desc": "استقر في شكل مدروس صُنع لطقوس يومية صغيرة: قهوة قبل استيقاظ الجميع وآخر ضوء العصر."}, "rest-easy-nightstand": {"detail": "مكان لأشيائك الصغيرة", "desc": "رفيق بسيط بجانب السرير فيه مكان للكتاب الذي تقرأه وكوب ماء وكل ما تحب أن يكون في متناولك."}, "long-lunch-chair": {"detail": "ابقَ لقصة أخرى", "desc": "مريحة بما يكفي للبقاء، ومدروسة بما يكفي لحبها لسنوات. هذه هي الكراسي التي تُبقي الأحاديث الجميلة مستمرة."}, "quiet-moments-dresser": {"detail": "اجعل الصباح لك", "desc": "بيت مدروس للأشياء الصغيرة التي تبدأ يومك وتنهيه، بشكل يليق بأي مكان."}};
var BADGE_AR={"Made in Saudi Arabia":"صُنع في السعودية","A new favorite": "المفضل الجديد", "Made for rest": "صُنع للراحة", "A slow-living pick": "اختيار للحياة الهادئة"};
Object.assign(I18N.en,{"tabMail": "Mail", "tabEmployees": "Employees", "quickMailT": "Company mail", "quickMailP": "Inbox, sent and new messages", "quickEmployeesT": "Employees", "quickEmployeesP": "Add staff logins and roles", "roleAdmin": "Admin", "roleEmployee": "Employee", "loginText": "Log in with your username and password. Employees: use the login your admin created for you.", "createText": "First visit? Create the admin login for this preview dashboard. Then add employee logins in Dashboard → Employees. Everything is saved only in this browser.", "previewNote": "<b>Preview only:</b> logins, employees and mail live in your browser (localStorage), not on a server. Your downloadable real website has the full secure dashboard.", "realSiteNote": "<b>Preview dashboard:</b> designs, products, employees and mail here are saved only in this browser. Your downloadable real website has the full secure dashboard — and it can run free (see the free launch + email guide in the download).", "freeLoginNote": "<span class=\"free-badge\">Free</span><b>Free company mail is built in.</b> The admin creates employee logins in Dashboard → Employees; each employee then signs in here with their own username and password to use Mail and Inquiries.", "mailTitle": "Company mail", "mailText": "Free built-in mail for your team — send to one employee, several, or everyone at once. New client inquiries also arrive here for the admin.", "freeMailNote": "<span class=\"free-badge\">Free</span><b>Free built-in company mail (preview).</b> Messages are saved in this browser, so try the full flow here: compose, send to all, sign out, and sign in as an employee to see it in their inbox. Sending/receiving external email (like Gmail addresses) needs the free SMTP / Zoho Mail setup in your real hosted website — the step-by-step guide is included in the download.", "mailCompose": "Compose", "mailSearchPh": "Search mail…", "mailTo": "To", "mailSubject": "Subject", "mailBody": "Message", "mailAttach": "Attachments (optional)", "mailAttachHint": "Small files (up to 1 MB each) are attached in this preview; larger files are listed by name and size only.", "mailSend": "Send", "mailCancel": "Cancel", "mailInbox": "Inbox", "mailSent": "Sent", "mailArchived": "Archived", "mailAll": "All employees / whole team", "mailYou": "you", "mailFrom": "From", "mailToLbl": "To", "mailDate": "Date", "mailReply": "Reply", "mailArchive": "Archive", "mailUnarchive": "Move to inbox", "mailMarkRead": "Mark as read", "mailMarkUnread": "Mark as unread", "mailBack": "← Back to list", "mailNoSubject": "(no subject)", "mailEmptyInboxTitle": "Your inbox is clear.", "mailEmptyInboxText": "New messages from your team will appear here.", "mailEmptySentTitle": "Nothing sent yet.", "mailEmptySentText": "Tap Compose to write to your team.", "mailEmptyArchivedTitle": "Nothing archived.", "mailEmptyArchivedText": "Archived messages will wait for you here.", "mailNoResultsTitle": "No messages match.", "mailNoResultsText": "Try a different search word.", "mailErrRecipients": "Please choose at least one recipient.", "mailErrBody": "Please write a subject or a message.", "mailSentToast": "Message sent ✦", "mailDeletedToast": "Message deleted ✦", "mailArchivedToast": "Message archived ✦", "mailUnarchivedToast": "Moved back to inbox ✦", "mailAttachNameOnly": "name & size only in preview", "mailDownload": "Download", "mailInquiryKind": "Client inquiry", "mailRe": "Re: ", "mailWrote": "wrote", "statUnreadMail": "Unread mail", "statEmployees": "Employees", "overviewEmployee": "Unread mail: {unread} · New client inquiries: {inquiries}", "empTitle": "Employees", "empText": "Create a login for each employee. Employees sign in with their own username and password and see Mail and Inquiries; admins see everything.", "freeEmpNote": "<span class=\"free-badge\">Free</span><b>Free employee accounts (preview).</b> Accounts and mail are saved in this browser for trying the system. In your real hosted website they live on your free hosting, and external email uses the free SMTP / Zoho Mail guide included in the download.", "empName": "Employee name", "empRole": "Role", "empAdd": "Add employee", "empListTitle": "Your team", "empActive": "Active", "empInactive": "Deactivated", "empMainAdmin": "Main admin", "empDeactivate": "Deactivate", "empActivate": "Activate", "empDeleteConfirm": "Tap again to delete", "empErrFill": "Please add a name, username and password.", "empErrUsername": "Username: 2–32 letters, numbers, dots, dashes or underscores — no spaces.", "empErrTaken": "That username is already taken. Choose another.", "empAddedToast": "employee login created ✦", "empDeletedToast": "Employee deleted ✦", "empDeactivatedToast": "Employee deactivated — they can no longer sign in ✦", "empActivatedToast": "Employee activated ✦", "empEmptyTitle": "No employees yet.", "empEmptyText": "Add your first employee above — they will get a welcome message in their inbox.", "errDeactivated": "This account is deactivated. Please ask your admin.", "welcomeMailSubject": "Welcome to AQIQ company mail ✦", "welcomeMailBody": "Welcome to the team!\n\nThis is your free built-in AQIQ company mail. From here you can:\n• Read messages in your Inbox\n• Compose and send to one colleague, several, or the whole team\n• Reply, search, archive and delete\n• See client design inquiries in the Inquiries tab\n\n— AQIQ", "welcomeAdminSubject": "Your free AQIQ mail + employee system is ready ✦", "welcomeAdminBody": "Welcome, admin!\n\nYour free built-in company mail is ready:\n1. Go to Dashboard → Employees and create a login for each employee.\n2. In Mail, tap Compose and send to one employee, several, or All employees / whole team.\n3. New client design inquiries arrive here in your inbox automatically.\n4. Employees sign in with their own username and password and see Mail + Inquiries; you see everything.\n\nThis preview saves everything in this browser. For the real website running free online — with external email via free SMTP / Zoho Mail — follow the free launch + email guide included in your download.\n\n— AQIQ", "inqMailSubject": "New design inquiry", "inqMailFrom": "AQIQ Website"});
Object.assign(I18N.ar,{"tabMail": "البريد", "tabEmployees": "الموظفون", "quickMailT": "بريد الشركة", "quickMailP": "الوارد والمرسل ورسائل جديدة", "quickEmployeesT": "الموظفون", "quickEmployeesP": "أضف حسابات الفريق وأدوارهم", "roleAdmin": "مدير", "roleEmployee": "موظف", "loginText": "سجّل الدخول باسم المستخدم وكلمة المرور. للموظفين: استخدموا الحساب الذي أنشأه المدير لكم.", "createText": "زيارتك الأولى؟ أنشئ حساب المدير للوحة تحكم المعاينة هذه، ثم أضف حسابات الموظفين من لوحة التحكم ← الموظفون. كل شيء يُحفظ في هذا المتصفح فقط.", "previewNote": "<b>معاينة فقط:</b> الحسابات والموظفون والبريد محفوظة في متصفحك (localStorage) وليس على خادم. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة.", "realSiteNote": "<b>لوحة تحكم المعاينة:</b> التصاميم والمنتجات والموظفون والبريد هنا تُحفظ في هذا المتصفح فقط. موقعك الحقيقي القابل للتنزيل يحتوي لوحة التحكم الآمنة الكاملة — ويمكن تشغيله مجاناً (راجع دليل الإطلاق والبريد المجاني في التنزيل).", "freeLoginNote": "<span class=\"free-badge\">مجاني</span><b>بريد الشركة المجاني مدمج.</b> ينشئ المدير حسابات الموظفين من لوحة التحكم ← الموظفون، ثم يسجّل كل موظف الدخول هنا باسم المستخدم وكلمة المرور الخاصين به لاستخدام البريد والطلبات.", "mailTitle": "بريد الشركة", "mailText": "بريد مجاني مدمج لفريقك — أرسل لموظف واحد أو عدة موظفين أو للجميع دفعة واحدة. طلبات العملاء الجديدة تصل هنا أيضاً للمدير.", "freeMailNote": "<span class=\"free-badge\">مجاني</span><b>بريد شركة مجاني مدمج (معاينة).</b> تُحفظ الرسائل في هذا المتصفح، فجرّب العملية كاملة هنا: اكتب رسالة، أرسلها للجميع، سجّل الخروج، ثم ادخل كموظف لتراها في بريده الوارد. إرسال واستقبال البريد الخارجي (مثل عناوين Gmail) يحتاج إعداد SMTP / Zoho Mail المجاني في موقعك الحقيقي — والدليل خطوة بخطوة موجود في التنزيل.", "mailCompose": "رسالة جديدة", "mailSearchPh": "ابحث في البريد…", "mailTo": "إلى", "mailSubject": "الموضوع", "mailBody": "الرسالة", "mailAttach": "المرفقات (اختياري)", "mailAttachHint": "الملفات الصغيرة (حتى 1 ميغابايت لكل ملف) تُرفق في هذه المعاينة؛ الملفات الأكبر تُذكر بالاسم والحجم فقط.", "mailSend": "إرسال", "mailCancel": "إلغاء", "mailInbox": "الوارد", "mailSent": "المرسل", "mailArchived": "المؤرشف", "mailAll": "كل الموظفين / الفريق كاملاً", "mailYou": "أنت", "mailFrom": "من", "mailToLbl": "إلى", "mailDate": "التاريخ", "mailReply": "رد", "mailArchive": "أرشفة", "mailUnarchive": "نقل إلى الوارد", "mailMarkRead": "تعليم كمقروء", "mailMarkUnread": "تعليم كغير مقروء", "mailBack": "العودة إلى القائمة ←", "mailNoSubject": "(بدون موضوع)", "mailEmptyInboxTitle": "بريدك الوارد فارغ.", "mailEmptyInboxText": "ستظهر هنا الرسائل الجديدة من فريقك.", "mailEmptySentTitle": "لا شيء مرسل بعد.", "mailEmptySentText": "اضغط «رسالة جديدة» للكتابة لفريقك.", "mailEmptyArchivedTitle": "لا شيء مؤرشف.", "mailEmptyArchivedText": "الرسائل المؤرشفة ستنتظرك هنا.", "mailNoResultsTitle": "لا توجد رسائل مطابقة.", "mailNoResultsText": "جرّب كلمة بحث مختلفة.", "mailErrRecipients": "يرجى اختيار مستلم واحد على الأقل.", "mailErrBody": "يرجى كتابة موضوع أو رسالة.", "mailSentToast": "تم إرسال الرسالة ✦", "mailDeletedToast": "تم حذف الرسالة ✦", "mailArchivedToast": "تمت أرشفة الرسالة ✦", "mailUnarchivedToast": "أُعيدت إلى الوارد ✦", "mailAttachNameOnly": "الاسم والحجم فقط في المعاينة", "mailDownload": "تنزيل", "mailInquiryKind": "طلب عميل", "mailRe": "رد: ", "mailWrote": "كتب", "statUnreadMail": "بريد غير مقروء", "statEmployees": "الموظفون", "overviewEmployee": "بريد غير مقروء: {unread} · طلبات عملاء جديدة: {inquiries}", "empTitle": "الموظفون", "empText": "أنشئ حساباً لكل موظف. يسجّل الموظفون الدخول باسم المستخدم وكلمة المرور الخاصين بهم ويرون البريد والطلبات؛ والمدير يرى كل شيء.", "freeEmpNote": "<span class=\"free-badge\">مجاني</span><b>حسابات موظفين مجانية (معاينة).</b> تُحفظ الحسابات والبريد في هذا المتصفح لتجربة النظام. في موقعك الحقيقي تعيش على استضافتك المجانية، والبريد الخارجي يستخدم دليل SMTP / Zoho Mail المجاني الموجود في التنزيل.", "empName": "اسم الموظف", "empRole": "الدور", "empAdd": "إضافة موظف", "empListTitle": "فريقك", "empActive": "نشط", "empInactive": "معطّل", "empMainAdmin": "المدير الرئيسي", "empDeactivate": "تعطيل", "empActivate": "تفعيل", "empDeleteConfirm": "اضغط مرة أخرى للحذف", "empErrFill": "يرجى إضافة الاسم واسم المستخدم وكلمة المرور.", "empErrUsername": "اسم المستخدم: 2–32 حرفاً أو رقماً أو نقطة أو شرطة — بدون مسافات.", "empErrTaken": "اسم المستخدم هذا مستخدم من قبل. اختر اسماً آخر.", "empAddedToast": "تم إنشاء حساب الموظف ✦", "empDeletedToast": "تم حذف الموظف ✦", "empDeactivatedToast": "تم تعطيل الموظف — لن يستطيع تسجيل الدخول ✦", "empActivatedToast": "تم تفعيل الموظف ✦", "empEmptyTitle": "لا يوجد موظفون بعد.", "empEmptyText": "أضف أول موظف من الأعلى — سيصله ترحيب في بريده الوارد.", "errDeactivated": "هذا الحساب معطّل. يرجى مراجعة المدير.", "welcomeMailSubject": "أهلاً بك في بريد شركة عقيق ✦", "welcomeMailBody": "أهلاً بك في الفريق!\n\nهذا بريد شركة عقيق المجاني المدمج. من هنا يمكنك:\n• قراءة الرسائل في البريد الوارد\n• كتابة وإرسال رسالة لزميل واحد أو عدة زملاء أو الفريق كاملاً\n• الرد والبحث والأرشفة والحذف\n• رؤية طلبات تصميم العملاء في تبويب الطلبات\n\n— عقيق", "welcomeAdminSubject": "نظام بريد وموظفي عقيق المجاني جاهز ✦", "welcomeAdminBody": "أهلاً بك أيها المدير!\n\nبريد شركتك المجاني المدمج جاهز:\n1. اذهب إلى لوحة التحكم ← الموظفون وأنشئ حساباً لكل موظف.\n2. في البريد، اضغط «رسالة جديدة» وأرسل لموظف واحد أو عدة موظفين أو كل الموظفين / الفريق كاملاً.\n3. طلبات تصميم العملاء الجديدة تصل هنا إلى بريدك الوارد تلقائياً.\n4. يسجّل الموظفون الدخول بحساباتهم ويرون البريد والطلبات؛ وأنت ترى كل شيء.\n\nهذه المعاينة تحفظ كل شيء في هذا المتصفح. لتشغيل الموقع الحقيقي مجاناً على الإنترنت — مع بريد خارجي عبر SMTP / Zoho Mail المجاني — اتبع دليل الإطلاق والبريد المجاني الموجود في التنزيل.\n\n— عقيق", "inqMailSubject": "طلب تصميم جديد", "inqMailFrom": "موقع عقيق"});
Object.assign(I18N.en,{"lgStudio": "Studio", "lgApproach": "Our Approach", "lgCraft": "Craftsmanship", "lgProcess": "Process", "lgSvc1": "Interior Design", "lgSvc2": "Bespoke Furniture", "lgSvc3": "Space Styling", "lgCustom": "Custom Space Solutions", "lgConsult": "Consultation", "lgProjects": "Projects", "lgSelected": "Selected Creations", "lgConnect": "Connect", "lgBook": "Book a Consultation", "lgHeroCardT": "Tailored design solutions for timeless spaces", "lgHeroCardP": "Explore residential spaces, private retreats, and custom-made pieces created with a balance of function, craftsmanship, and timeless aesthetics.", "lgExploreSvc": "Explore services →", "lgApproachP": "We believe the most enduring spaces are shaped through a careful balance of individuality, function, and craftsmanship. Every interior begins with understanding how people live, what they value, and how a space should feel — then translating those ideas into considered forms, materials, and details that remain meaningful long after they are created.", "lgApproachSide": "From tailored interiors to handcrafted furniture, every element is designed as part of one considered vision. Through thoughtful proportions, refined materials, and close attention to detail, we create spaces that feel distinctly personal while carrying a sense of lasting elegance.", "lgIncludes": "Includes", "lgSvc1P": "We transform spaces into personalized environments that reflect your lifestyle, preferences, and vision. From initial concepts to final execution, every element is thoughtfully considered to create spaces that feel balanced, functional, and timeless.", "lgSvc2P": "Each furniture piece is carefully crafted to complement its surroundings, combining refined materials, precise detailing, and exceptional craftsmanship to create pieces that are unique to every space.", "lgSvc3P": "We curate the finishing elements of a space through carefully selected textures, colors, and decorative details, creating a cohesive atmosphere that enhances the overall character of the interior.", "lgIncSpace": "Space Planning", "lgIncConcept": "Concept Development", "lgIncMaterial": "Material Selection", "lgIncStyling": "Interior Styling", "lgIncCustom": "Custom Furniture Design", "lgIncHand": "Handmade Production", "lgIncInstall": "Furniture Installation", "lgIncArrange": "Furniture Arrangement", "lgIncDecor": "Decorative Elements", "lgIncLight": "Lighting Selection", "lgIncFinal": "Final Styling", "lgWhat": "What We Create", "lgTailoredT": "Tailored Environments For Modern Living", "lgSpacesT": "Spaces Designed With Intention", "lgSpacesP": "From private residences to hospitality environments, we create thoughtfully considered interiors and bespoke furniture that balance timeless aesthetics, functionality, and craftsmanship.", "lgSpace1": "Private Residences", "lgSpace2": "Luxury Villas", "lgSpace3": "Hospitality", "lgSpace4": "Commercial Interiors", "lgJournal": "Studio Journal", "lgJournalT": "Stories behind our spaces, materials, and craftsmanship.", "lgJ1": "Project Reveal", "lgJ2": "Craftsmanship", "lgJ3": "Design Philosophy", "lgJ4": "Material Exploration", "lgJ5": "Behind The Process", "lgJ1P": "A look into our latest residential project, where architectural balance, handcrafted details, and carefully selected materials come together to create a warm and refined living experience.", "lgJ2P": "Exploring the process behind our bespoke pieces — from material selection and craftsmanship to the final details that make every creation unique.", "lgJ3P": "An insight into our approach to interior design, where functionality, emotion, and aesthetics are carefully balanced to create meaningful environments.", "lgJ4P": "Discover how textures, finishes, and natural elements influence the atmosphere and identity of each space we create.", "lgJ5P": "A closer look at the thoughtful process behind every project — where ideas are refined, materials are selected, and spaces come to life.", "lgJ1C": "Residential", "lgJ2C": "Furniture", "lgJ3C": "Materials", "lgJ4C": "Hospitality", "lgJ5C": "Process", "lgAllStories": "Explore All Stories", "lgWhy": "Why AQIQ", "lgWhyT": "A more personal way to create space", "lgContactK": "Contact Us", "lgCtaT": "Begin your journey with AQIQ and experience a personalized approach to interior design and handcrafted furniture.", "lgGetInTouch": "Get in Touch", "tfLgHeroCardT": "LAGO hero card — title", "tfLgApproachP": "Our Approach — large text", "tfLgTailoredT": "Tailored Environments — title", "tfLgSpacesT": "Spaces Designed — title", "tfLgJournalT": "Studio Journal — title", "tfLgWhyT": "Why AQIQ — title", "tfLgCtaT": "Consultation CTA — title"});
Object.assign(I18N.ar,{"lgStudio": "الاستوديو", "lgApproach": "نهجنا", "lgCraft": "الحرفية", "lgProcess": "العملية", "lgSvc1": "التصميم الداخلي — سكني وتجاري وفنادق", "lgSvc2": "أثاث حسب الطلب", "lgSvc3": "تنسيق المساحات", "lgCustom": "حلول مساحات مخصصة", "lgConsult": "استشارة", "lgProjects": "المشاريع", "lgSelected": "أعمال مختارة", "lgConnect": "تواصل", "lgBook": "احجز استشارة", "lgHeroCardT": "حلول تصميم مصممة خصيصاً لمساحات خالدة", "lgHeroCardP": "اكتشف المساحات السكنية والملاذات الخاصة والقطع المصنوعة حسب الطلب بتوازن بين الوظيفة والحرفية والجمال الخالد.", "lgExploreSvc": "اكتشف الخدمات ←", "lgApproachP": "نؤمن بأن المساحات الأكثر بقاءً تتشكل عبر توازن دقيق بين الفردية والوظيفة والحرفية. يبدأ كل تصميم داخلي بفهم كيف يعيش الناس وما يقدّرونه وكيف يجب أن يشعروا بالمكان — ثم ترجمة تلك الأفكار إلى أشكال وخامات وتفاصيل مدروسة تبقى ذات معنى بعد إنشائها بوقت طويل.", "lgApproachSide": "من التصاميم الداخلية المصممة خصيصاً إلى الأثاث المصنوع يدوياً، يُصمم كل عنصر كجزء من رؤية واحدة مدروسة، بأبعاد متوازنة وخامات راقية واهتمام بالتفاصيل.", "lgIncludes": "يشمل", "lgSvc1P": "نحوّل المساحات إلى بيئات شخصية تعكس أسلوب حياتك وتفضيلاتك ورؤيتك، من الفكرة الأولى حتى التنفيذ النهائي.", "lgSvc2P": "تُصنع كل قطعة أثاث بعناية لتكمل محيطها، بخامات راقية وتفاصيل دقيقة وحرفية استثنائية.", "lgSvc3P": "ننسّق العناصر النهائية للمساحة عبر خامات وألوان وتفاصيل مختارة بعناية لخلق أجواء متماسكة.", "lgIncSpace": "تخطيط المساحات", "lgIncConcept": "تطوير الفكرة", "lgIncMaterial": "اختيار الخامات", "lgIncStyling": "التنسيق الداخلي", "lgIncCustom": "تصميم أثاث مخصص", "lgIncHand": "إنتاج يدوي", "lgIncInstall": "تركيب الأثاث", "lgIncArrange": "ترتيب الأثاث", "lgIncDecor": "عناصر ديكورية", "lgIncLight": "اختيار الإضاءة", "lgIncFinal": "اللمسات النهائية", "lgWhat": "ماذا نصنع", "lgTailoredT": "بيئات مصممة خصيصاً لحياة عصرية", "lgSpacesT": "مساحات مصممة بقصد", "lgSpacesP": "من المساكن الخاصة إلى بيئات الضيافة، نصنع تصاميم داخلية وأثاثاً حسب الطلب يوازن بين الجمال الخالد والوظيفة والحرفية.", "lgSpace1": "مساكن خاصة", "lgSpace2": "فلل فاخرة", "lgSpace3": "ضيافة", "lgSpace4": "مساحات تجارية", "lgJournal": "يوميات الاستوديو", "lgJournalT": "قصص خلف مساحاتنا وخاماتنا وحرفيتنا.", "lgJ1": "كشف مشروع", "lgJ2": "الحرفية", "lgJ3": "فلسفة التصميم", "lgJ4": "استكشاف الخامات", "lgJ5": "خلف العملية", "lgJ1P": "نظرة على أحدث مشاريعنا السكنية حيث يجتمع التوازن المعماري والتفاصيل اليدوية والخامات المختارة بعناية.", "lgJ2P": "استكشاف عملية صنع قطعنا المصممة حسب الطلب — من اختيار الخامات حتى اللمسات الأخيرة.", "lgJ3P": "نظرة على نهجنا في التصميم الداخلي — سكني وتجاري وفنادق حيث تتوازن الوظيفة والمشاعر والجمال.", "lgJ4P": "اكتشف كيف تؤثر الخامات والتشطيبات والعناصر الطبيعية في أجواء كل مساحة نصنعها.", "lgJ5P": "نظرة أقرب على العملية المدروسة خلف كل مشروع — حيث تُصقل الأفكار وتُختار الخامات وتنبض المساحات بالحياة.", "lgJ1C": "سكني", "lgJ2C": "أثاث", "lgJ3C": "خامات", "lgJ4C": "ضيافة", "lgJ5C": "عملية", "lgAllStories": "اكتشف كل القصص", "lgWhy": "لماذا عقيق", "lgWhyT": "طريقة أكثر شخصية لصنع المساحة", "lgContactK": "تواصل معنا", "lgCtaT": "ابدأ رحلتك مع عقيق وجرّب نهجاً شخصياً في التصميم الداخلي — سكني وتجاري وفنادق والأثاث المصنوع يدوياً.", "lgGetInTouch": "تواصل معنا", "tfLgHeroCardT": "بطاقة البطل — العنوان", "tfLgApproachP": "نهجنا — النص الكبير", "tfLgTailoredT": "البيئات المصممة — العنوان", "tfLgSpacesT": "المساحات المصممة — العنوان", "tfLgJournalT": "يوميات الاستوديو — العنوان", "tfLgWhyT": "لماذا عقيق — العنوان", "tfLgCtaT": "دعوة الاستشارة — العنوان"});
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
Object.assign(I18N.en,{"tabOffers":"Offers","tabReviews":"Reviews","offersEyebrow":"Offers","offersTitle":"Season <em>offers</em>","offersText":"Copy a code and mention it when you order on WhatsApp — we apply it to your invoice.","offersManage":"Offers & discounts","offersManageText":"Create offers in English — Arabic is auto-translated on save if left empty (needs internet; please review). Active offers show on the website with sale prices.","offerTitle":"Offer title (English) *","offerTitleAr":"Offer title (Arabic, auto)","offerDesc":"Description (English)","offerDescAr":"Description (Arabic, auto)","offerProduct":"Product","offerAllProducts":"All products","offerPercent":"Discount %","offerSalePrice":"…or sale price (SAR, single product)","offerBadge":"Badge text","offerCode":"Offer code (copyable, optional)","offerCopy":"Copy code","offerCopied":"Code copied ✦","menuOpen":"Open menu","menuClose":"Close menu","offerStart":"Start date (optional)","offerEnd":"End date (optional)","offerSave":"Save offer","offerErr":"Add a title and a discount % (1–90) or a sale price.","offerSavedToast":"Offer saved — the website is updated ✦","offerDeletedToast":"Offer deleted ✦","offerEndsIn":"Ends in","offerDay":"day","offerDays":"days","offerToday":"Ends today","reviewsEyebrow":"Reviews","reviewsTitle":"Homes that <em>speak</em>","reviewsAverage":"Average {avg} / 5 from {count} reviews","reviewsManage":"Customer reviews","reviewsManageText":"Approve client reviews before they show on the website. Add or edit reviews in English — Arabic auto-translates on save if empty.","reviewWrite":"Write a review","reviewPhoto":"Your photo (optional)","reviewPhotoRemove":"Remove photo","reviewName":"Your name *","reviewRating":"Rating *","reviewProduct":"Product (optional)","reviewText":"Your review *","reviewTextAr":"Review (Arabic, auto)","reviewSend":"Send review","reviewSave":"Save review","reviewErr":"Please add your name and your review.","reviewPendingOk":"Thank you — your review was received and will appear after approval ✦","reviewSavedToast":"Review saved ✦","reviewDeletedToast":"Review deleted ✦","reviewApprove":"Approve","reviewHide":"Hide","reviewPending":"Pending","autoTranslate":"Auto-translate to Arabic","translating":"Translating to Arabic…","translatedOk":"Arabic auto-translated — please review before publishing.","translateFail":"Auto-translation failed — check your internet connection, or type the Arabic manually.","designTitleAr":"Design title (Arabic, auto)","summaryAr":"Summary (Arabic, auto)","prodNameAr":"Product name (Arabic, auto)","prodDesc":"Description (English)","prodDescAr":"Description (Arabic, auto)"});
Object.assign(I18N.ar,{"tabOffers":"العروض","tabReviews":"التقييمات","offersEyebrow":"عروض محدودة","offersTitle":"عروض <em>خاصة.</em>","offersText":"توفير موسمي على القطع المميزة — أسعار مخفضة بالريال السعودي تُطبق تلقائياً في حقيبتك.","offersManage":"العروض والخصومات","offersManageText":"أنشئ العروض بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة (تحتاج إنترنت؛ يرجى المراجعة).","offerTitle":"عنوان العرض (بالإنجليزية) *","offerTitleAr":"عنوان العرض (بالعربية، تلقائي)","offerDesc":"الوصف (بالإنجليزية)","offerDescAr":"الوصف (بالعربية، تلقائي)","offerProduct":"المنتج","offerAllProducts":"كل المنتجات","offerPercent":"نسبة الخصم %","offerSalePrice":"…أو سعر البيع (SAR، لمنتج واحد)","offerBadge":"نص الشارة","offerCode":"رمز العرض (قابل للنسخ، اختياري)","offerCopy":"نسخ الرمز","offerCopied":"تم نسخ الرمز ✦","menuOpen":"فتح القائمة","menuClose":"إغلاق القائمة","offerStart":"تاريخ البدء (اختياري)","offerEnd":"تاريخ الانتهاء (اختياري)","offerSave":"حفظ العرض","offerErr":"أضف عنواناً ونسبة خصم (1–90) أو سعر بيع.","offerSavedToast":"تم حفظ العرض — الموقع محدّث ✦","offerDeletedToast":"تم حذف العرض ✦","offerEndsIn":"ينتهي خلال","offerDay":"يوم","offerDays":"أيام","offerToday":"ينتهي اليوم","reviewsEyebrow":"تقييمات العملاء","reviewsTitle":"محبوبة في <em>بيوت حقيقية.</em>","reviewsAverage":"المتوسط {avg} / 5 من {count} تقييم","reviewsManage":"تقييمات العملاء","reviewsManageText":"اعتمد تقييمات العملاء قبل ظهورها في الموقع. أضف أو عدّل بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا كانت فارغة.","reviewWrite":"اكتب تقييماً","reviewPhoto":"صورتك (اختياري)","reviewPhotoRemove":"إزالة الصورة","reviewName":"اسمك *","reviewRating":"التقييم *","reviewProduct":"المنتج (اختياري)","reviewText":"تقييمك *","reviewTextAr":"التقييم (بالعربية، تلقائي)","reviewSend":"إرسال التقييم","reviewSave":"حفظ التقييم","reviewErr":"يرجى إضافة اسمك وتقييمك.","reviewPendingOk":"شكراً — استلمنا تقييمك وسيظهر بعد الاعتماد ✦","reviewSavedToast":"تم حفظ التقييم ✦","reviewDeletedToast":"تم حذف التقييم ✦","reviewApprove":"اعتماد","reviewHide":"إخفاء","reviewPending":"قيد المراجعة","autoTranslate":"ترجمة تلقائية إلى العربية","translating":"جارٍ الترجمة إلى العربية…","translatedOk":"تمت الترجمة التلقائية — يرجى المراجعة قبل النشر.","translateFail":"فشلت الترجمة التلقائية — تحقق من الإنترنت أو اكتب العربية يدوياً.","designTitleAr":"عنوان التصميم (بالعربية، تلقائي)","summaryAr":"الملخص (بالعربية، تلقائي)","prodNameAr":"اسم المنتج (بالعربية، تلقائي)","prodDesc":"الوصف (بالإنجليزية)","prodDescAr":"الوصف (بالعربية، تلقائي)"});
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
 {id:"faq-3d",q:"How does the 3D preview work?",qAr:"كيف تعمل المعاينة ثلاثية الأبعاد؟",a:"Designs and furniture with a 3D file show a “View in 3D” button — drag to rotate the piece, pinch or scroll to zoom — the product is shown on a plain background. You can also upload a photo of a piece to place it in a room scene before you decide.",aAr:"التصاميم والأثاث التي تحتوي على ملف ثلاثي الأبعاد تظهر زر «عرض ثلاثي الأبعاد» — اسحب لتدوير القطعة، وقرّب بالإصبعين أو بالتمرير — يظهر المنتج على خلفية بسيطة.",status:"published",sample:true}];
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
function revInitials(name){var clean=String(name||"").split("—")[0].trim();var parts=clean.split(/\s+/).filter(Boolean);return ((parts[0]||"A")[0]+(parts[1]?parts[1][0]:"")).toUpperCase();}
function revAvatar(r,cls){return r.photo?'<img class="rev-avatar '+(cls||"")+'" src="'+esc(r.photo)+'" alt="'+esc(r.name)+'" loading="lazy">':'<span class="rev-avatar rev-initials '+(cls||"")+'" aria-hidden="true">'+esc(revInitials(r.name))+'</span>';}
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
  return '<article class="review-card"><div class="rev-head">'+revAvatar(r)+'<div>'+(+r.rating>0?starsHtml(+r.rating):'')+'<h3>'+esc(r.name)+'</h3></div></div><p>'+esc(LANG==="ar"&&r.textAr?r.textAr:r.text)+'</p>'+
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
  return '<div class="dash-row rev-admin-row">'+revAvatar(r,'rev-avatar-sm')+'<div>'+starsHtml(+r.rating||5)+'<h4>'+esc(r.name)+'</h4><p class="meta">'+esc(r.status)+(r.sample?" · sample":"")+'</p><p>'+esc(LANG==="ar"&&r.textAr?r.textAr:r.text)+'</p></div>'+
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
 var req=fetch(url).then(function(r){if(!r.ok)throw new Error("translate");return r.json();});
 /* never let a slow translation service hang a dashboard save */
 req=Promise.race([req,new Promise(function(_,rej){setTimeout(function(){rej(new Error("translate timeout"));},7000);})]);
 return req.then(function(data){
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
    return '<article class="card" data-reveal style="--d:'+((i%4)*100)+'ms"><button class="ph" data-preview="'+esc(p.id)+'" aria-label="'+esc(t("preview"))+' '+esc(p.name)+'"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'+(p.badge?'<span class="badge">'+esc(badgeName(p.badge))+'</span>':'')+(hasModel3d(p)?'<span class="badge-3d">3D</span>':'')+'</button>'+
    '<div class="body"><span class="cat-name">'+esc(catName(p.category))+'</span><h3>'+esc(prodName(p))+'</h3><p class="detail">'+esc(detailOf(p))+'</p><p class="desc">'+esc(descOf(p))+'</p>'+
    '<div class="foot"><span class="price">'+priceHtml(p)+'</span>'+(hasModel3d(p)?'<button class="view3d-btn" type="button" data-view3d-product="'+esc(p.id)+'">'+esc(t("view3d"))+'</button>':'')+'<button class="add-btn" data-add="'+esc(p.id)+'">'+esc(t("addBag"))+'</button></div><div class="wa-row"><button class="wa-btn" type="button" data-whats-product="'+esc(p.id)+'"><span aria-hidden="true">✆</span> '+esc(t("orderWhats"))+'</button></div></div></article>';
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
  aqiqEl("mView3d").hidden=!hasModel3d(p);
  modal.classList.add("open");scrim.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";aqiqEl("closeModal").focus({preventScroll:true});}
function closeModal(){var was=modal.classList.contains("open");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(!drawer.classList.contains("open")&&!aqiqEl("legalModal").classList.contains("open")){scrim.classList.remove("open");document.body.style.overflow="";}if(was)restoreFocus("modal");}
aqiqEl("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",function(e){if(e.target===modal)closeModal();});
aqiqEl("mAdd").addEventListener("click",function(){if(modalId){closeModal();addToBag(modalId,true);}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!viewerOverlay.classList.contains("open")){closeModal();closeDrawer();}});
var _nf=aqiqEl("newsForm");if(_nf)_nf.addEventListener("submit",function(e){e.preventDefault();var em=aqiqEl("newsEmail"),err=aqiqEl("newsErr");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){err.textContent=t("newsInvalid");em.setAttribute("aria-invalid","true");em.focus();return;}err.textContent="";em.removeAttribute("aria-invalid");this.hidden=true;aqiqEl("newsOk").hidden=false;toast(t("newsToast"));});
function buildMarquee(){var _m=aqiqEl("marquee");if(!_m)return;var words=t("marquee");var seq=words.map(function(w){return "<span>"+esc(w)+"<i>✦</i></span>";}).join("");
_m.innerHTML=seq+seq;}
buildMarquee();


/* ---------- True 3D preview: upload, store, view ----------
   Formats: GLB/glTF (THREE.GLTFLoader), OBJ, STL, PLY, FBX, DAE,
   3DS, USDZ (assets/model-loaders.js). Files are kept in IndexedDB
   in this browser; very large files fall back to this session only. */
var MODEL_FORMATS=["glb","gltf","obj","stl","ply","fbx","dae","3ds","usdz"];
var MODEL_MAX_BYTES=120*1024*1024;
var MODEL_STORE_BYTES=50*1024*1024;
var modelSessionBlobs={};
function modelExtOf(name){var m=/\.([a-z0-9]+)$/i.exec(String(name||"").trim());return m?m[1].toLowerCase():"";}
function hasModel3d(item){return !!(item&&item.model3d&&(item.model3d.key||item.model3d.url||item.model3d.parts));}
function fmtBytes(n){if(!n&&n!==0)return "";if(n<1024)return n+" B";if(n<1024*1024)return Math.round(n/1024)+" KB";return (n/(1024*1024)).toFixed(n>=10*1024*1024?0:1)+" MB";}
function modelMetaText(model){
  if(!model)return "";
  var parts=[String(model.format||"").toUpperCase()];
  if(model.size)parts.push(fmtBytes(model.size));
  if(model.sessionOnly)parts.push(t("modelSavedSession"));
  return parts.filter(Boolean).join(" · ");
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
  if(model&&model.parts&&model.parts.length){
    var chain=Promise.resolve([]),blobs=[];
    model.parts.forEach(function(u){chain=chain.then(function(){
      return fetch(u).then(function(r){if(!r.ok)throw new Error("part");return r.blob();})
        .then(function(b){blobs.push(b);});});});
    return chain.then(function(){var ext=modelExtOf(model.name||"");var mime=model.type&&model.type.indexOf("/")>-1?model.type:({mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",m4v:"video/mp4",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",glb:"model/gltf-binary"}[ext]||"application/octet-stream");return new Blob(blobs,{type:mime});})
      .catch(function(){return null;});
  }
  if(model&&model.url&&!model.key)
    return fetch(model.url).then(function(r){return r.ok?r.blob():null;}).catch(function(){return null;});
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
    threePromise=loadScriptOnce("assets/three.min.js?v=20270102-1")
      .then(function(){return loadScriptOnce("assets/model-loaders.js?v=20270102-1");})
      .catch(function(err){threePromise=null;throw err;});
  }
  return threePromise;
}

/* Reusable 3D viewer bound to a stage element set */
function createViewer3D(opts){
  var host=opts.host,loadingEl=opts.loadingEl,
      errorEl=opts.errorEl,errorMsgEl=opts.errorMsgEl;
  var renderer=null,scene=null,camera=null,controls=null,raf=null,clock=null,
      mixer=null,modelWrap=null,shadowPlane=null,
      homePos=null,homeTarget=null,disposed=false,loadToken=0,resizeObs=null,
      autoRotate=opts.autoRotate!==false&&!REDUCED,envRT=null;
  function showLoading(on){if(loadingEl)loadingEl.hidden=!on;}
  function showError(msg){
    showLoading(false);
    if(errorMsgEl)errorMsgEl.textContent=msg||t("err3dGeneric");
    if(errorEl)errorEl.hidden=false;
  }
  function hideError(){if(errorEl)errorEl.hidden=true;}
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
    shadowPlane=new THREE.Mesh(
      new THREE.PlaneGeometry(10,10),
      new THREE.ShadowMaterial({opacity:0.22}));
    shadowPlane.rotation.x=-Math.PI/2;
    shadowPlane.position.y=0;
    shadowPlane.receiveShadow=true;
    scene.add(shadowPlane);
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
    modelWrap.position.y=0;
    scene.add(modelWrap);
    var height=size.y*s;
    var footprint=Math.max(size.x,size.z)*s;
    if(shadowPlane){var shadowSize=Math.max(2.2,footprint*1.7);shadowPlane.scale.set(shadowSize/10,shadowSize/10,1);}
    var aspect=(host.clientWidth||1)/Math.max(1,host.clientHeight||1);
    var dist=(sphere.radius*s)/Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*1.16;
    if(aspect<1)dist/=Math.pow(aspect,0.5);
    dist=Math.min(12,Math.max(3.4,dist));
    homeTarget=new THREE.Vector3(0,height*0.47,0);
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

  var viewer={
    loadBlob:loadBlob,
    showError:showError,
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
      if(shadowPlane)disposeObject(shadowPlane);
      if(envRT)envRT.dispose();
      if(renderer){
        renderer.dispose();
        if(renderer.forceContextLoss)renderer.forceContextLoss();
        if(renderer.domElement.parentNode)renderer.domElement.parentNode.removeChild(renderer.domElement);
        renderer=null;
      }
    }
  };
  return viewer;
}

/* ----- Website 3D viewer modal ----- */
var viewerOverlay=aqiqEl("viewer3d");
var mainViewer=null,viewerMeta=null,viewerTitle="";
function updateViewerToolbar(){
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
function openViewer3D(title,model,blob){
  viewerTitle=title||t("viewerEyebrow");
  viewerMeta=model||null;
  rememberFocus("viewer",viewerOverlay);
  viewerOverlay.classList.add("open");
  viewerOverlay.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  if(mainViewer)mainViewer.dispose();
  mainViewer=createViewer3D({
    host:aqiqEl("v3dHost"),
    loadingEl:aqiqEl("v3dLoading"),
    errorEl:aqiqEl("v3dError"),
    errorMsgEl:aqiqEl("v3dErrMsg"),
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
function openViewerForItem(kind,id){
  var item=kind==="design"?designById(id):byId[id];
  if(!item||!hasModel3d(item))return;
  var title=kind==="design"?designTitleOf(item):item.name;
  getModelBlob(item.model3d).then(function(blob){
    openViewer3D(title,item.model3d,blob);
  });
}
aqiqEl("closeViewer3d").addEventListener("click",closeViewer3D);
viewerOverlay.addEventListener("click",function(e){if(e.target===viewerOverlay)closeViewer3D();});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&viewerOverlay.classList.contains("open"))closeViewer3D();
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
  design:{pending:null,viewer:null,previewActive:false},
  product:{pending:null,viewer:null,previewActive:false}
};
function modelEls(kind){
  var p=kind==="design"?"designModel":"productModel";
  return {
    box:aqiqEl(p+"Box"),
    input:aqiqEl(p+"File"),
    info:aqiqEl(p+"Info"),
    wrap:aqiqEl(p+"PreviewWrap"),
    host:aqiqEl(p+"Host"),
    loading:aqiqEl(p+"Loading"),
    error:aqiqEl(p+"Error"),
    errMsg:aqiqEl(p+"ErrMsg"),
    autoBtn:aqiqEl(p+"Auto"),
    resetBtn:aqiqEl(p+"Reset")
  };
}
function updateModelToolbar(kind){
  var ui=MODEL_UI[kind],els=modelEls(kind);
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
  ui.previewActive=true;
  renderPendingModel(kind);
  if(ui.viewer)ui.viewer.dispose();
  ui.viewer=createViewer3D({
    host:els.host,loadingEl:els.loading,
    errorEl:els.error,errorMsgEl:els.errMsg,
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
    openViewer3D(p.name,meta,file);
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
    '<span class="room-badge">'+esc(roomName(d.room))+'</span>'+(hasModel3d(d)?'<span class="badge-3d">3D</span>':'')+'<span class="render-count">'+esc(renderCount(d))+'</span></button>'+
    '<div class="body"><h3>'+esc(designTitleOf(d))+'</h3>'+(designSummaryOf(d)?'<p>'+esc(designSummaryOf(d))+'</p>':'')+
    '<div class="foot"><button class="add-btn" type="button" data-design-open="'+esc(d.id)+'">'+esc(t("viewRenders"))+'</button>'+(hasModel3d(d)?'<button class="view3d-btn" type="button" data-view3d-design="'+esc(d.id)+'">'+esc(t("view3d"))+'</button>':'')+'</div></div></article>';
  }).join("");
  if(typeof observeReveals==="function")observeReveals(grid);
 if(typeof renderFullCatalog==="function")renderFullCatalog();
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
  aqiqEl("lbView3d").hidden=!hasModel3d(d);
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
        var max=2400,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        var w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
        var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
        var ctx=canvas.getContext("2d");
        ctx.fillStyle="#14110c";ctx.fillRect(0,0,w,h);
        ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(img,0,0,w,h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg",0.92));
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
/* Compress a photo to a Blob (max 2400px, JPEG q0.88) for IndexedDB storage.
   Never returns a data URL: data URLs in localStorage hit the ~5MB quota
   after 2-3 phone photos, which silently dropped further uploads. */
function compressImageBlob(file){
  return new Promise(function(resolve,reject){
    var ext=(file.name.split(".").pop()||"").toLowerCase();
    if(file.size>60*1024*1024){reject(new Error("Photo over 60 MB — please use a smaller photo."));return;}
    var url=URL.createObjectURL(file),img=new Image();
    img.onload=function(){
      try{
        var max=2400,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        if(scale>=1&&file.size<3*1024*1024&&/^(jpg|jpeg|png|webp)$/.test(ext)){URL.revokeObjectURL(url);resolve(file);return;}
        var w=Math.max(1,Math.round(img.naturalWidth*scale)),h=Math.max(1,Math.round(img.naturalHeight*scale));
        var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
        var ctx=canvas.getContext("2d");ctx.fillStyle="#14110c";ctx.fillRect(0,0,w,h);
        ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(img,0,0,w,h);
        URL.revokeObjectURL(url);
        if(canvas.toBlob)canvas.toBlob(function(b){b?resolve(b):resolve(file);},"image/jpeg",0.88);
        else resolve(file);
      }catch(e){URL.revokeObjectURL(url);resolve(file);}
    };
    img.onerror=function(){URL.revokeObjectURL(url);
      if(/^(heic|heif)$/.test(ext))reject(new Error(file.name+": HEIC photo cannot preview in this browser — please convert it to JPG, then upload."));
      else reject(new Error(file.name+": this photo could not be read — please use JPG, PNG or WebP."));};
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
      d.title=title;d.titleAr=titleAr;d.room=room;d.summary=summary;d.summaryAr=summaryAr;d.images=images;d.hidden=hidden;d.model3d=modelToSave;
    }else{
      DESIGNS.unshift({id:newDesignId,title:title,titleAr:titleAr,room:room,summary:summary,summaryAr:summaryAr,images:images,hidden:hidden,custom:true,model3d:modelToSave});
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
    (hasModel3d(d)?'<button class="view3d-btn" type="button" data-view3d-design="'+esc(d.id)+'">'+esc(t("view3d"))+'</button>':'')+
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
function serviceName(v){if(v&&v.indexOf("svc:")===0&&typeof svcById==="function"){var s=svcById(v.slice(4));if(s)return svcTitle(s);}return t({living:"svcLivingT",bedroom:"svcBedroomT",kitchen:"svcKitchenT",office:"svcOfficeT",full:"svcFullT",custom:"svcCustomT"}[v]||"svcLivingT");}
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
 if(TOUR.length&&TOUR.length<=4&&!TOUR.some(function(s){return typeof s.image==="string"&&/^data:/.test(s.image);})){
  TOUR=JSON.parse(JSON.stringify(DEFAULT_TOUR));try{localStorage.removeItem("aqiq-tour-v1");}catch(e){}}
 localStorage.setItem("aqiq-design-version",AQIQ_VERSION);
}}catch(e){}
function saveTour(){try{localStorage.setItem("aqiq-tour-v1",JSON.stringify(TOUR));return true;}catch(e){return false;}}
function tourSlides(){var p=TOUR.filter(function(s){return s.status!=="hidden";});return p.length?p:DEFAULT_TOUR;}
function tourImgSrc(s){if(!s||!s.image||typeof s.image!=="string")return window.__AQIQ_ASSETS.i3;if(/^i\d+$/.test(s.image))return window.__AQIQ_ASSETS[s.image]||window.__AQIQ_ASSETS.i3;return importedSrc(s.image);}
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
  wrap.querySelectorAll(".hero-slide img").forEach(function(img,i){if(slides[i]&&slides[i].image&&typeof slides[i].image==="object")setImgFromMeta(img,slides[i].image);});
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
  box.querySelectorAll(".tour-row-thumb").forEach(function(img,i){if(TOUR[i]&&TOUR[i].image&&typeof TOUR[i].image==="object")setImgFromMeta(img,TOUR[i].image);});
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
  /* IndexedDB blob like home media — data URLs in localStorage filled the quota */
  return storeAboutImage(file);
}
function migrateTourImages(){
  var jobs=TOUR.filter(function(x){return typeof x.image==="string"&&x.image.indexOf("data:")===0;});
  if(!jobs.length)return;
  var chain=Promise.resolve();
  jobs.forEach(function(x){chain=chain.then(function(){
    return fetch(x.image).then(function(r){return r.blob();}).then(function(blob){
      var key="tour-mig-"+Date.now()+"-"+x.id;
      return idbTx("readwrite",function(store){return store.put(blob,key);}).then(function(){
        x.image={type:"image",key:key,name:(x.room||"tour")+".jpg",format:"jpg",size:blob.size};});
    }).catch(function(){});
  });});
  chain.then(function(){if(saveTour()){renderTourAdmin();if(!DASH_PAGE)buildHeroTour();}});
}
(function initTourAdmin(){
  var form=document.getElementById("tourForm");if(!form)return;
  function setThumb(src){
    var w=document.getElementById("tourThumbPreview"),img=document.getElementById("tourThumbImg");
    if(src){w.hidden=false;if(typeof src==="object")setImgFromMeta(img,src);else img.src=src;}
    else{w.hidden=true;img.removeAttribute("src");}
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
      if(old&&typeof old==="object"&&old.key!==(src.key||""))deleteModelFile(old);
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
    TOUR.forEach(function(x){if(x.image&&typeof x.image==="object")deleteModelFile(x.image);});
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
    if(del){var goneT=TOUR.filter(function(x){return x.id===del.dataset.tourDelete;})[0];
      TOUR=TOUR.filter(function(x){return x.id!==del.dataset.tourDelete;});
      if(goneT&&goneT.image&&typeof goneT.image==="object")deleteModelFile(goneT.image);
      refreshTour();toast(t("tourDeletedToast"));}
  });
  renderTourAdmin();migrateTourImages();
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
  renderDesigns();if(typeof renderServicesHighlight==="function")renderServicesHighlight();if(typeof renderServicesAdmin==="function")renderServicesAdmin();renderCatalog();renderCatalogAdmin();if(catDetail)renderCatDetail();renderPortfolio();renderPortfolioAdmin();renderAbout();renderAboutAdmin();if(pfDetail)renderPfDetail();renderInquiries();applyContact();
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
  var cb=
aqiqEl("mailComposeBtn");cb.classList.add("active");cb.setAttribute("aria-selected","true");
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
var DASH_ADMIN_ONLY={tour:1,main:1,catalog:1,portfolio:1,about:1,employees:1,content:1,categories:1,offers:1,reviews:1,faq:1,docs:1,services:1,media:1};
var DASH_SECTIONS={tour:"tabTour",main:"tabMain",catalog:"tabCatalog",portfolio:"tabPortfolio",about:"tabAbout",categories:"tabCategories",offers:"tabOffers",reviews:"tabReviews",faq:"tabFaq",docs:"tabDocs",inquiries:"tabInquiries",mail:"tabMail",employees:"tabEmployees",content:"tabContent",services:"tabServices",media:"tabMedia"};
var DASH_PANELS={tour:"dashTourPanel",main:"dashMainPanel",catalog:"dashCatalogPanel",portfolio:"dashPortfolioPanel",about:"dashAboutPanel",categories:"dashCategoriesPanel",offers:"dashOffersPanel",reviews:"dashReviewsPanel",faq:"dashFaqPanel",docs:"dashDocsPanel",inquiries:"dashInqPanel",mail:"dashMailPanel",employees:"dashEmployeesPanel",content:"dashContentPanel",services:"dashServicesPanel",media:"dashMediaPanel"};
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
  if(typeof updateDashChrome==="function")updateDashChrome(which);
  syncDashCardBadges();
  if(DASH_PAGE&&!opts.fromHash){
    var target=window.location.pathname+window.location.search+"#"+which;
    if(window.location.hash!==target){
      if(opts.replace)history.replaceState(null,"",target);
      else history.pushState(null,"",target);
    }
  }
  if(which==="home"){renderDashboardStats();syncDashCardBadges();return;}
  if(which==="content"){renderSiteTextFields();fillContactForm();}
  if(which==="services")renderServicesAdmin();
  if(which==="tour")renderTourAdmin();
  if(which==="catalog")renderCatalogAdmin();
  if(which==="portfolio")renderPortfolioAdmin();
  if(which==="about")renderAboutAdmin();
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
/* ===== Classic dashboard chrome: groups, search, drawer, breadcrumbs (20270102-1) ===== */
var DASH_GROUPS={home:"dashGroupOverview",main:"dashGroupShop",categories:"dashGroupShop",catalog:"dashGroupShop",offers:"dashGroupShop",tour:"dashGroupContent",portfolio:"dashGroupContent",about:"dashGroupContent",reviews:"dashGroupContent",faq:"dashGroupContent",content:"dashGroupContent",services:"dashGroupContent",media:"dashGroupContent",docs:"dashGroupBusiness",inquiries:"dashGroupBusiness",mail:"dashGroupBusiness",employees:"dashGroupBusiness"};
function updateDashChrome(which){
  var g=document.getElementById("dashCrumbGroup"),here=document.getElementById("dashCrumbHere"),sep=document.getElementById("dashCrumbSep2");
  if(g)g.textContent=t(DASH_GROUPS[which]||"dashGroupOverview");
  if(here)here.textContent=which==="home"?"":t(DASH_SECTIONS[which]);
  if(sep)sep.hidden=which==="home";
  closeDashDrawer();
}
function openDashDrawer(){
  var nav=document.getElementById("dashSideNav"),scrim=document.getElementById("dashScrim");
  if(nav)nav.classList.add("drawer-open");
  if(scrim)scrim.hidden=false;
  ["dashMenuBtn","dashMoreBtn"].forEach(function(id){var b=document.getElementById(id);if(b)b.setAttribute("aria-expanded","true");});
  var first=nav?nav.querySelector(".dash-side-btn.active:not([hidden]),.dash-side-btn:not([hidden])"):null;
  if(first&&window.innerWidth<=980)setTimeout(function(){first.focus();},60);
}
function closeDashDrawer(){
  var nav=document.getElementById("dashSideNav"),scrim=document.getElementById("dashScrim");
  if(nav)nav.classList.remove("drawer-open");
  if(scrim)scrim.hidden=true;
  ["dashMenuBtn","dashMoreBtn"].forEach(function(id){var b=document.getElementById(id);if(b)b.setAttribute("aria-expanded","false");});
}
(function(){
  var menuBtn=document.getElementById("dashMenuBtn"),moreBtn=document.getElementById("dashMoreBtn"),scrim=document.getElementById("dashScrim");
  if(menuBtn)menuBtn.addEventListener("click",function(){document.getElementById("dashSideNav").classList.contains("drawer-open")?closeDashDrawer():openDashDrawer();});
  if(moreBtn)moreBtn.addEventListener("click",openDashDrawer);
  if(scrim)scrim.addEventListener("click",closeDashDrawer);
  var input=document.getElementById("dashSearch"),box=document.getElementById("dashSearchResults");
  if(!input||!box)return;
  var items=[],activeIdx=-1;
  function collect(){
    items=Array.prototype.slice.call(document.querySelectorAll("#dashSideNav .dash-side-btn")).filter(function(b){return !b.hidden;}).map(function(b){
      var txt=b.querySelector(".dash-side-txt");
      return {key:b.dataset.dashNav,label:txt?txt.textContent.trim():b.textContent.trim(),group:t(DASH_GROUPS[b.dataset.dashNav]||"dashGroupOverview")};
    });
  }
  function render(q){
    collect();
    q=(q||"").trim().toLowerCase();
    var hits=q?items.filter(function(it){return (it.label+" "+it.group+" "+it.key).toLowerCase().indexOf(q)>-1;}):items;
    activeIdx=hits.length?0:-1;
    box.innerHTML=hits.length?hits.map(function(it,i){
      return '<button type="button" role="option" id="dashSearchOpt'+i+'" aria-selected="'+(i===activeIdx)+'" class="dash-search-item'+(i===activeIdx?" active":"")+'" data-dash-search-open="'+it.key+'"><span>'+esc(it.label)+'</span><small>'+esc(it.group)+'</small></button>';
    }).join(""):'<p class="dash-search-empty">'+esc(t("dashNoSection"))+'</p>';
    box.hidden=false;
    input.setAttribute("aria-expanded","true");
    if(activeIdx>-1)input.setAttribute("aria-activedescendant","dashSearchOpt"+activeIdx);else input.removeAttribute("aria-activedescendant");
    box.querySelectorAll("[data-dash-search-open]").forEach(function(b){
      b.addEventListener("click",function(){go(b.dataset.dashSearchOpen);});
    });
    return hits;
  }
  function hide(){box.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");}
  function go(key){hide();input.value="";switchDashTab(key);window.scrollTo({top:0,behavior:REDUCED?"auto":"smooth"});}
  input.addEventListener("focus",function(){render(input.value);});
  input.addEventListener("input",function(){render(input.value);});
  input.addEventListener("keydown",function(e){
    var opts=box.querySelectorAll(".dash-search-item");
    if(e.key==="Escape"){hide();input.blur();return;}
    if(e.key==="Enter"){e.preventDefault();var cur=opts[activeIdx]||opts[0];if(cur)go(cur.dataset.dashSearchOpen);return;}
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();if(box.hidden){render(input.value);return;}
      activeIdx=e.key==="ArrowDown"?Math.min(activeIdx+1,opts.length-1):Math.max(activeIdx-1,0);
      opts.forEach(function(o,i){o.classList.toggle("active",i===activeIdx);o.setAttribute("aria-selected",String(i===activeIdx));});
      if(opts[activeIdx]){input.setAttribute("aria-activedescendant",opts[activeIdx].id);opts[activeIdx].scrollIntoView({block:"nearest"});}
    }
  });
  document.addEventListener("click",function(e){if(!e.target.closest(".dash-search"))hide();});
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape")closeDashDrawer();
    var tag=(e.target&&e.target.tagName)||"";
    if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(tag)&&!e.target.isContentEditable){
      var card=document.getElementById("dashCard");
      if(card&&!card.hidden){e.preventDefault();input.focus();input.select();}
    }
  });
})();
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
aqiqEl("viewGalleryBtn").addEventListener("click",function(){if(DASH_PAGE){goShop("#catalog");return;}closeDashboard();aqiqEl("catalog").scrollIntoView({behavior:"smooth"});});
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
  renderDashboardStats();renderCatalogAdmin();renderPortfolioAdmin();renderInquiries();renderMail();populateCategorySelects();renderCategoryManager();renderOfferAdmin();renderReviewAdmin();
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
    image:photo||window.__AQIQ_ASSETS.i0,badge:"",custom:true,hidden:false,model3d:productModel});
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




/* ---------- Portfolio (reference projects, modern design) ---------- */
Object.assign(I18N.en,{"navPortfolio":"Portfolio","tabPortfolio":"Portfolio","secDescPortfolio":"Projects, photos, categories and sizes","portfolioEyebrow":"Our Portfolio","portfolioTitle":"Our <em>Portfolio</em>","portfolioText":"Showcasing our latest work across residential, commercial, and office spaces—designed and built with precision and style","statProjectsDone":"Projects Completed","statClients":"Satisfied Clients","statYears":"Years Experience","statSaudiProducts":"Saudi Products","statSaudiMade":"Made in Saudi Arabia","portfolioCraftEyebrow":"Our Work in Action","portfolioCraftTitle":"Crafting Excellence Since 2012","portfolioCraftText":"For over a decade, Aqiq Furniture has been creating bespoke furniture and interior solutions that blend traditional craftsmanship with contemporary design.","portfolioCraft1":"Custom furniture design and manufacturing","portfolioCraft2":"Complete interior fit-out solutions","portfolioCraft3":"Project management from concept to completion","portfolioQuotesEyebrow":"Client Testimonials","portfolioQuote1":"“Aqiq Furniture transformed our gym space beyond expectations. Their attention to detail and understanding of our needs was impressive.”","portfolioQuote1Role":"Snap Fitness Owner","portfolioQuote2":"“The team at Aqiq Furniture delivered a stunning transformation of our apartment. Their design expertise and project management were exceptional.”","portfolioQuote2Role":"Duplex Apartment Owner","portfolioQuote3":"“Our new office space has improved employee morale and productivity. Aqiq Furniture understood our brand and created a space that reflects our values.”","portfolioQuote3Role":"Johnson Controls Manager","allProjects":"All Projects","viewProject":"View Details","projectsWord":"projects","noProjects":"No projects in this category yet.","portfolioCategory":"Category","portfolioSize":"Size","portfolioLocation":"Location","portfolioYear":"Year","portfolioStart":"Start a similar project","portfolioManage":"Portfolio projects","portfolioManageText":"Add, edit, reorder, publish, hide or delete portfolio projects. Write English — Arabic auto-translates on save if left empty.","portfolioTitleField":"Project title (English) *","portfolioTitleAr":"Project title (Arabic, auto)","portfolioClient":"Client / label","portfolioDescField":"Description (English)","portfolioDescAr":"Description (Arabic, auto)","portfolioImages":"Project images","portfolioChooseImages":"Tap to upload project images","portfolioImagesHint":"Choose one or more JPG, PNG or WebP images. They are resized automatically. Delete any image below.","portfolioSave":"Save project","portfolioRestore":"Restore reference portfolio","portfolioSaved":"Portfolio project saved ✦","portfolioDeleted":"Portfolio project deleted ✦","portfolioErr":"Please add a project title.","catCommercial":"Commercial","catHospitality":"Hospitality","catResidential":"Residential","catOffice":"Office","pfKeyFeatures":"Key Features","pfChallenge":"Design Challenge","pfSolution":"Our Solution","pfViewProjects":"View Projects","pfAchievements":"Our Achievements","pfWorkText":"See how we transform spaces with our craftsmanship and attention to detail","pfProjectsTitle":"Our Projects","pfProjectsText":"From commercial fit-outs to residential transformations, explore our diverse portfolio of completed projects","pfShowcaseTitle":"Project Showcase","pfShowcaseText":"A closer look at some of our most impressive transformations","pfQuotesText":"What our clients say about our work and services","pfVisionTitle":"Aligning with Saudi Vision 2030","pfVisionText":"We're committed to contributing to the Kingdom's vision for a vibrant economy, promoting quality, innovation, and customer satisfaction by providing high-quality sustainable local products.","pfVisionMade":"70% of our products are proudly made in Saudi Arabia","pfStartProject":"Start Your Project","tfPortfolioEyebrow":"Portfolio eyebrow","tfPortfolioTitle":"Portfolio heading","tfPortfolioText":"Portfolio intro"});
Object.assign(I18N.ar,{"pfKeyFeatures":"الميزات الرئيسية","pfChallenge":"تحدي التصميم","pfSolution":"حلّنا","pfViewProjects":"عرض المشاريع","pfAchievements":"إنجازاتنا","pfWorkText":"شاهد كيف نحوّل المساحات بحرفيتنا واهتمامنا بالتفاصيل","pfProjectsTitle":"مشاريعنا","pfProjectsText":"من التجهيزات التجارية إلى تحويلات المساحات السكنية، اكتشف محفظتنا المتنوعة من المشاريع المنجزة","pfShowcaseTitle":"عرض المشاريع","pfShowcaseText":"نظرة أقرب إلى بعض أبرز تحويلاتنا","pfQuotesText":"ماذا يقول عملاؤنا عن عملنا وخدماتنا","pfVisionTitle":"المواءمة مع رؤية السعودية 2030","pfVisionText":"نلتزم بالمساهمة في رؤية المملكة لاقتصاد مزدهر، وتعزيز الجودة والابتكار ورضا العملاء من خلال منتجات محلية مستدامة عالية الجودة.","pfVisionMade":"70% من منتجاتنا مصنوعة بفخر في السعودية","pfStartProject":"ابدأ مشروعك","navPortfolio":"أعمالنا","tabPortfolio":"أعمالنا","secDescPortfolio":"المشاريع والصور والفئات والمساحات","portfolioEyebrow":"أعمالنا","portfolioTitle":"أعمال <em>نفخر بها</em>","portfolioText":"نعرض أحدث أعمالنا في المساحات السكنية والتجارية والمكتبية — مصممة ومنفذة بدقة وأناقة.","statProjectsDone":"مشروع مكتمل","statClients":"عميل سعيد","statYears":"سنوات خبرة","statSaudiProducts":"منتج سعودي","statSaudiMade":"صُنع في السعودية","portfolioCraftEyebrow":"أعمالنا على أرض الواقع","portfolioCraftTitle":"نصنع التميز منذ 2012","portfolioCraftText":"منذ أكثر من عقد، تصنع عقيق للأثاث حلول أثاث وديكور مخصصة تمزج الحرفية التقليدية بالتصميم المعاصر.","portfolioCraft1":"تصميم وتصنيع أثاث مخصص","portfolioCraft2":"حلول تجهيز داخلي متكاملة","portfolioCraft3":"إدارة المشروع من الفكرة حتى الإنجاز","portfolioQuotesEyebrow":"آراء العملاء","portfolioQuote1":"«حوّلت عقيق للأثاث صالتنا الرياضية بما فاق توقعاتنا. كان اهتمامهم بالتفاصيل وفهمهم لاحتياجاتنا رائعاً.»","portfolioQuote1Role":"مالك سناب فيتنس","portfolioQuote2":"«قدّم فريق عقيق للأثاث تحولاً مذهلاً لشقتنا. كانت خبرتهم في التصميم وإدارة المشروع استثنائية.»","portfolioQuote2Role":"مالكة شقة الدوبلكس","portfolioQuote3":"«حسّنت مساحة مكتبنا الجديدة معنويات الموظفين وإنتاجيتهم. فهمت عقيق علامتنا وقدّمت مساحة تعكس قيمنا.»","portfolioQuote3Role":"مدير جونسون كنترولز","allProjects":"كل المشاريع","viewProject":"عرض المشروع","projectsWord":"مشروع","noProjects":"لا توجد مشاريع في هذه الفئة بعد.","portfolioCategory":"الفئة","portfolioSize":"المساحة","portfolioLocation":"الموقع","portfolioYear":"السنة","portfolioStart":"ابدأ مشروعاً مشابهاً","portfolioManage":"مشاريع أعمالنا","portfolioManageText":"أضف أو عدّل أو رتّب أو انشر أو أخفِ أو احذف مشاريع أعمالنا. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة.","portfolioTitleField":"عنوان المشروع (إنجليزي) *","portfolioTitleAr":"عنوان المشروع (عربي، تلقائي)","portfolioClient":"العميل / التسمية","portfolioDescField":"الوصف (إنجليزي)","portfolioDescAr":"الوصف (عربي، تلقائي)","portfolioImages":"صور المشروع","portfolioChooseImages":"اضغط لرفع صور المشروع","portfolioImagesHint":"اختر صورة أو أكثر JPG أو PNG أو WebP. تُصغّر تلقائياً. احذف أي صورة بالأسفل.","portfolioSave":"حفظ المشروع","portfolioRestore":"استعادة مشاريع المرجع","portfolioSaved":"تم حفظ مشروع أعمالنا ✦","portfolioDeleted":"تم حذف مشروع أعمالنا ✦","portfolioErr":"يرجى إضافة عنوان المشروع وصورة واحدة على الأقل.","catCommercial":"تجاري","catHospitality":"ضيافة","catResidential":"سكني","catOffice":"مكتبي","tfPortfolioEyebrow":"عنوان أعمالنا الفرعي","tfPortfolioTitle":"عنوان أعمالنا","tfPortfolioText":"مقدمة أعمالنا"});
var DEFAULT_PORTFOLIO=[{"id": "portfolio-snap-fitness", "title": "Snap Fitness 24/7", "titleAr": "سناب فيتنس 24/7", "client": "SNAP FITNESS", "label": "SNAP FITNESS", "color": "#ecab13", "category": "Commercial", "location": "", "size": "1200 SQM", "year": "", "description": "Commercial gym fit-out with modern equipment and premium finishes", "descAr": "تجهيز صالة رياضية تجارية بمعدات عصرية وتشطيبات فاخرة", "longDescription": "A comprehensive gym fit-out project featuring state-of-the-art fitness equipment, premium finishes, and optimized space planning for member flow and experience.", "features": ["Modern equipment layout and installation", "Premium flooring solutions for different workout areas", "Custom locker rooms and shower facilities", "Reception and lounge area with contemporary design", "Lighting design optimized for different zones"], "challenge": "Creating a space that accommodates diverse workout activities while maintaining a cohesive design aesthetic.", "solution": "Implemented zoning strategy with distinct areas for cardio, strength training, and group classes, connected by a unifying design language.", "showcaseTitle": "Snap Fitness Transformation", "showcaseText": "From empty space to state-of-the-art fitness facility in just 8 weeks", "images": [], "hidden": false}, {"id": "portfolio-tunelife", "title": "TuneLife Studio", "titleAr": "استوديو تيون لايف", "client": "TUNELIFE", "label": "TUNELIFE", "color": "#3b82f6", "category": "Commercial", "location": "", "size": "450 SQM", "year": "", "description": "Modern recording studio with acoustic optimization and creative design", "descAr": "استوديو تسجيل عصري بمعالجة صوتية محسّنة وتصميم إبداعي", "longDescription": "A professional recording studio designed with acoustic precision and creative inspiration in mind, featuring both recording and production spaces.", "features": ["Acoustic treatment for optimal sound quality", "Professional recording booths and control rooms", "Creative lounge area for artists", "Custom-built equipment racks and furniture", "Specialized lighting for different moods and functions"], "challenge": "Balancing acoustic requirements with aesthetic appeal and creative atmosphere.", "solution": "Integrated acoustic panels into the design as feature elements, using materials and colors that enhance both sound quality and visual appeal.", "showcaseTitle": "TuneLife Studio", "showcaseText": "Acoustically optimized recording studio with creative design elements", "images": [], "hidden": false}, {"id": "portfolio-moroccan-spa", "title": "Moroccan Spa", "titleAr": "السبا المغربي", "client": "MOROCCAN SPA", "label": "MOROCCAN SPA", "color": "#a855f7", "category": "Hospitality", "location": "", "size": "400 SQM", "year": "", "description": "Luxury spa with authentic Moroccan design elements and relaxing ambiance", "descAr": "سبا فاخر بعناصر تصميم مغربية أصيلة وأجواء مريحة", "longDescription": "A luxury spa experience featuring authentic Moroccan design elements, creating a tranquil oasis for relaxation and rejuvenation.", "features": ["Traditional Moroccan zellige tile work", "Custom-made hammam facilities", "Relaxation areas with authentic decor", "Treatment rooms with specialized lighting", "Reception area with intricate woodwork"], "challenge": "Incorporating authentic Moroccan design elements while meeting modern spa functionality requirements.", "solution": "Collaborated with Moroccan artisans for authentic elements while integrating modern spa technology and amenities seamlessly.", "showcaseTitle": "Moroccan Spa", "showcaseText": "Authentic Moroccan design creating a tranquil oasis for relaxation", "images": [], "hidden": false}, {"id": "portfolio-duplex", "title": "Duplex Apartment", "titleAr": "شقة دوبلكس", "client": "DUPLEX", "label": "DUPLEX", "color": "#22c55e", "category": "Residential", "location": "", "size": "370 SQM", "year": "", "description": "Luxurious duplex apartment with modern design and premium finishes", "descAr": "شقة دوبلكس فاخرة بتصميم عصري وتشطيبات راقية", "longDescription": "A luxurious duplex apartment transformation featuring modern design, premium materials, and intelligent space utilization across two levels.", "features": ["Open-plan living area with double-height ceiling", "Custom kitchen with premium appliances", "Master suite with walk-in closet and ensuite", "Home office with built-in shelving", "Terrace with outdoor living space"], "challenge": "Creating visual continuity between the two levels while maintaining distinct functional zones.", "solution": "Used a consistent material palette throughout with feature elements that draw the eye vertically, creating connection between floors.", "showcaseTitle": "Duplex Apartment", "showcaseText": "Luxurious living space with modern design and premium finishes", "images": [], "hidden": false}, {"id": "portfolio-modern-apartment", "title": "Modern Apartment", "titleAr": "شقة عصرية", "client": "APARTMENT", "label": "APARTMENT", "color": "#eab308", "category": "Residential", "location": "", "size": "250 SQM", "year": "", "description": "Contemporary apartment design with smart space utilization", "descAr": "تصميم شقة معاصرة باستغلال ذكي للمساحة", "longDescription": "A contemporary apartment design focusing on clean lines, smart storage solutions, and a neutral color palette with strategic accent elements.", "features": ["Custom built-in storage throughout", "Open kitchen-living area", "Multi-functional furniture pieces", "Smart home integration", "Balcony with seamless indoor-outdoor connection"], "challenge": "Maximizing functionality in a compact space without compromising on aesthetic appeal.", "solution": "Implemented custom multi-functional furniture and strategic storage solutions that maintain clean lines and open feel.", "showcaseTitle": "Modern Apartment", "showcaseText": "Smart space utilization in a contemporary apartment design", "images": [], "hidden": false}, {"id": "portfolio-johnson-controls", "title": "Johnson Controls Office", "titleAr": "مكتب جونسون كنترولز", "client": "JOHNSON CONTROLS", "label": "JOHNSON CONTROLS", "color": "#ef4444", "category": "Office", "location": "", "size": "400 SQM", "year": "", "description": "Professional office space with ergonomic furniture and modern design", "descAr": "مساحة مكتبية احترافية بأثاث مريح وتصميم عصري", "longDescription": "A professional office space designed for productivity and collaboration, featuring ergonomic furniture, modern technology integration, and brand-aligned design.", "features": ["Open-plan workspace with collaborative zones", "Private offices and meeting rooms", "Reception area with brand elements", "Breakout spaces for informal meetings", "Technology-integrated presentation areas"], "challenge": "Balancing open collaborative spaces with areas for focused work and private meetings.", "solution": "Created a zoning strategy with clear transitions between collaborative, focused, and private work areas while maintaining design consistency.", "showcaseTitle": "Johnson Controls Office", "showcaseText": "Professional workspace with ergonomic furniture and modern design", "images": [], "hidden": false}];
var PORTFOLIO=JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));
(function(){try{var arr=JSON.parse(localStorage.getItem("aqiq-portfolio-v1")||"null");if(Array.isArray(arr)&&arr.every(function(p){return p&&p.id&&p.title&&Array.isArray(p.images);}))PORTFOLIO=arr;
if(localStorage.getItem("aqiq-portfolio-version")!=="20261224-6-exact"){var oldDesc={"portfolio-snap-fitness":"Commercial gym fit-out with modern equipment and premium finishes. From empty space to state-of-the-art fitness facility in just 8 weeks."};
PORTFOLIO.forEach(function(p){var d=null;DEFAULT_PORTFOLIO.forEach(function(x){if(x.id===p.id)d=x;});if(!d)return;
["label","color","longDescription","features","challenge","solution","showcaseTitle","showcaseText"].forEach(function(k){if(p[k]==null||p[k]==="")p[k]=JSON.parse(JSON.stringify(d[k]));});
if(oldDesc[p.id]&&p.description===oldDesc[p.id])p.description=d.description;
if(p.description===d.description+".")p.description=d.description;
if(p.location==="Saudi Arabia")p.location="";
if(p.images.length&&p.images.every(function(s){return String(s).indexOf("assets/portfolio/")===0;}))p.images=[];});
localStorage.setItem("aqiq-portfolio-version","20261224-6-exact");try{localStorage.setItem("aqiq-portfolio-v1",JSON.stringify(PORTFOLIO));}catch(e){}}}catch(e){}})();
function savePortfolio(){try{localStorage.setItem("aqiq-portfolio-v1",JSON.stringify(PORTFOLIO));return true;}catch(e){return false;}}
function portfolioById(id){for(var i=0;i<PORTFOLIO.length;i++)if(PORTFOLIO[i].id===id)return PORTFOLIO[i];return null;}
function pfSrc(src){return window.__aqiqPortfolioSrc?window.__aqiqPortfolioSrc(src):importedSrc(src);}
function pfTitle(p){return LANG==="ar"&&p.titleAr?p.titleAr:p.title;}
function pfDesc(p){return LANG==="ar"&&p.descAr?p.descAr:(p.description||"");}
function pfCat(c){var k="cat"+String(c||"").replace(/\s+/g,"");return I18N[LANG][k]||c||"";}
var portfolioFilter="All",pfDetail=null,pfIndex=0,pfEditingId=null,pfPendingImages=[];
function renderPortfolio(){
  var grid=document.getElementById("portfolioGrid");if(!grid)return;
  var cats=["All","Commercial","Residential","Office","Hospitality"];
  PORTFOLIO.forEach(function(p){if(p.category&&cats.indexOf(p.category)<0)cats.push(p.category);});
  var filters=document.getElementById("portfolioFilters");
  if(filters)filters.innerHTML=cats.map(function(c){var on=portfolioFilter===c;return '<button class="chip'+(on?" active":"")+'" type="button" aria-pressed="'+on+'" data-portfolio-filter="'+esc(c)+'">'+esc(c==="All"?t("allProjects"):pfCat(c))+'</button>';}).join("");
  var sc=document.getElementById("portfolioShowcase");if(sc)sc.innerHTML=PORTFOLIO.filter(function(p){return !p.hidden;}).map(function(p){return '<article class="pf-show-card" style="--pf-color:'+esc(p.color||"#ecab13")+'"><h4>'+esc(p.showcaseTitle||pfTitle(p))+'</h4><p>'+esc(p.showcaseText||pfDesc(p))+'</p><span>'+esc(pfCat(p.category))+'</span></article>';}).join("");
  var list=PORTFOLIO.filter(function(p){return !p.hidden&&(portfolioFilter==="All"||p.category===portfolioFilter);});
  var result=document.getElementById("portfolioResult");if(result)result.textContent=list.length+" "+t("projectsWord")+" · "+(portfolioFilter==="All"?t("allProjects"):pfCat(portfolioFilter));
  grid.setAttribute("aria-busy","false");
  if(!list.length){grid.innerHTML='<div class="empty"><span class="serif">'+esc(t("noProjects"))+'</span></div>';return;}
  grid.innerHTML=list.map(function(p,i){
    return '<article class="portfolio-card'+(i===0&&portfolioFilter==="All"?" featured":"")+'" data-reveal style="--d:'+((i%3)*100)+'ms">'+
    '<button class="pf-ph'+(p.images.length?"":" pf-gradient")+'" type="button" data-portfolio-open="'+esc(p.id)+'" aria-label="'+esc(t("viewProject"))+': '+esc(pfTitle(p))+'"'+(p.images.length?"":' style="--pf-color:'+esc(p.color||"#ecab13")+'"')+'>'+(p.images.length?'<img src="'+esc(pfSrc(p.images[0]))+'" alt="'+esc(pfTitle(p))+'" loading="lazy" decoding="async">':'<span class="pf-label">'+esc(p.label||p.client||pfTitle(p))+'</span>')+'<span class="pf-badge">'+esc(pfCat(p.category))+'</span>'+(p.size?'<span class="pf-size" dir="ltr">'+esc(p.size)+'</span>':'')+'</button>'+
    '<div class="pf-card-body"><p class="pf-client-label">'+esc(p.client||pfCat(p.category))+'</p><h3>'+esc(pfTitle(p))+'</h3><p>'+esc(pfDesc(p))+'</p>'+
    '<div class="pf-card-foot"><span>'+esc([p.location,p.year].filter(Boolean).join(" · "))+'</span><button class="add-btn" type="button" data-portfolio-open="'+esc(p.id)+'">'+esc(t("viewProject"))+'</button></div></div></article>';
  }).join("");
  if(typeof observeReveals==="function")observeReveals(grid);
  if(typeof renderPfStage==="function")renderPfStage(false);
}
function renderPfDetail(){
  if(!pfDetail)return;var p=pfDetail;
  var n=Math.max(p.images.length,1);pfIndex=((pfIndex%n)+n)%n;
  var img=document.getElementById("pfImg"),stage=document.getElementById("pfStage");
  if(p.images.length){img.hidden=false;img.src=pfSrc(p.images[pfIndex]);img.alt=pfTitle(p);if(stage)stage.classList.remove("pf-gradient");var lb=document.getElementById("pfStageLabel");if(lb)lb.textContent="";}
  else{img.hidden=true;img.removeAttribute("src");if(stage){stage.classList.add("pf-gradient");stage.style.setProperty("--pf-color",p.color||"#ecab13");}var lb2=document.getElementById("pfStageLabel");if(lb2)lb2.textContent=p.label||p.client||pfTitle(p);}
  document.getElementById("pfCount").textContent=p.images.length?(pfIndex+1)+" / "+p.images.length:"";
  document.getElementById("pfCat").textContent=pfCat(p.category)+(p.size?" · "+p.size:"");
  document.getElementById("pfTitle").textContent=pfTitle(p);
  document.getElementById("pfClient").textContent=p.client||"";
  document.getElementById("pfDesc").textContent=(LANG==="en"&&p.longDescription)?p.longDescription:pfDesc(p);
  var pfF=document.getElementById("pfFeatures");if(pfF){var feats=p.features||[];pfF.innerHTML=feats.length?'<h4>'+esc(t("pfKeyFeatures"))+'</h4><ul>'+feats.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul>':"";}
  var pfC=document.getElementById("pfChallenge");if(pfC)pfC.innerHTML=p.challenge?'<h4>'+esc(t("pfChallenge"))+'</h4><p>'+esc(p.challenge)+'</p>':"";
  var pfS=document.getElementById("pfSolution");if(pfS)pfS.innerHTML=p.solution?'<h4>'+esc(t("pfSolution"))+'</h4><p>'+esc(p.solution)+'</p>':"";
  document.getElementById("pfMetaCat").textContent=pfCat(p.category);
  document.getElementById("pfMetaSize").textContent=p.size||"—";
  
  document.getElementById("pfThumbs").innerHTML=p.images.map(function(src,i){return '<button type="button" class="pf-thumb'+(i===pfIndex?" active":"")+'" data-pf-thumb="'+i+'" aria-label="Image '+(i+1)+'"><img src="'+esc(pfSrc(src))+'" alt=""></button>';}).join("");
}
function openPortfolio(id){var p=portfolioById(id);if(!p)return;pfDetail=p;pfIndex=0;renderPfDetail();var o=document.getElementById("portfolioDetail");o.hidden=false;o.setAttribute("aria-hidden","false");requestAnimationFrame(function(){o.classList.add("open");});document.body.style.overflow="hidden";var c=document.getElementById("pfClose");if(c)c.focus();}
function closePortfolio(){var o=document.getElementById("portfolioDetail");if(!o)return;o.classList.remove("open");o.setAttribute("aria-hidden","true");setTimeout(function(){o.hidden=true;},250);document.body.style.overflow="";pfDetail=null;}
document.addEventListener("click",function(e){
  var f=e.target.closest?e.target.closest("[data-portfolio-filter]"):null;
  if(f){portfolioFilter=f.dataset.portfolioFilter;renderPortfolio();return;}
  var o=e.target.closest?e.target.closest("[data-portfolio-open]"):null;
  if(o){openPortfolio(o.dataset.portfolioOpen);return;}
  var th=e.target.closest?e.target.closest("[data-pf-thumb]"):null;
  if(th){pfIndex=+th.dataset.pfThumb;renderPfDetail();}
});
(function(){var c=document.getElementById("pfClose");if(c)c.addEventListener("click",closePortfolio);
 var prev=document.getElementById("pfPrev"),next=document.getElementById("pfNext"),start=document.getElementById("pfStart"),ov=document.getElementById("portfolioDetail");
 if(prev)prev.addEventListener("click",function(){pfIndex--;renderPfDetail();});
 if(next)next.addEventListener("click",function(){pfIndex++;renderPfDetail();});
 if(start)start.addEventListener("click",closePortfolio);
 if(ov)ov.addEventListener("click",function(e){if(e.target===ov)closePortfolio();});
 document.addEventListener("keydown",function(e){if(!pfDetail)return;if(e.key==="Escape")closePortfolio();if(e.key==="ArrowLeft"){pfIndex--;renderPfDetail();}if(e.key==="ArrowRight"){pfIndex++;renderPfDetail();}});
})();
/* ---------- Portfolio cinematic stage (reference-video presentation) ---------- */
var PF_STAGE_FALLBACK={"portfolio-snap-fitness":"assets/imported/project-snap-fitness-gym.jpg","portfolio-tunelife":"assets/imported/project-tunelife-studio.jpg","portfolio-moroccan-spa":"i6","portfolio-duplex":"assets/imported/project-luxury-duplex-apartment.jpg","portfolio-modern-apartment":"i3","portfolio-johnson-controls":"assets/imported/project-modern-office-space.jpg"};
var pfStageIdx=0,pfStagePlaying=false,pfStageTimer=null,pfStageVisible=false,pfStageHotspot=-1;
function pfStageList(){return PORTFOLIO.filter(function(p){return !p.hidden;});}
function pfStageProject(){var l=pfStageList();if(!l.length)return null;pfStageIdx=((pfStageIdx%l.length)+l.length)%l.length;return l[pfStageIdx];}
function pfStageImgSrc(p){if(p.images&&p.images.length)return pfSrc(p.images[0]);var f=PF_STAGE_FALLBACK[p.id];if(f)return catImgSrc(f);return window.__AQIQ_ASSETS.i3;}
function renderPfStage(animate){
 var stage=document.getElementById("pfStageTour");if(!stage)return;
 var list=pfStageList(),p=pfStageProject();
 if(!p){stage.hidden=true;return;}
 stage.hidden=false;
 var img=document.getElementById("pfStageImg");
 var src=pfStageImgSrc(p);
 if(img.getAttribute("src")!==src){img.src=src;}
 img.alt=pfTitle(p);
 img.classList.remove("pf-camera");void img.offsetWidth;
 if(!REDUCED)img.classList.add("pf-camera");
 document.getElementById("pfStageNo").textContent=String(pfStageIdx+1).padStart(2,"0")+" / "+String(list.length).padStart(2,"0");
 document.getElementById("pfStageCat").textContent=pfCat(p.category);
 document.getElementById("pfStageSize").textContent=p.size||"";
 document.getElementById("pfStageTitle").textContent=pfTitle(p);
 document.getElementById("pfStageDesc").textContent=pfDesc(p);
 var tabs=document.getElementById("pfStageTabs");
 tabs.innerHTML=list.map(function(x,i){return '<button class="tour-tab'+(i===pfStageIdx?" active":"")+'" type="button" role="tab" aria-selected="'+(i===pfStageIdx)+'" data-pf-stage-tab="'+i+'">'+esc(pfTitle(x))+'</button>';}).join("");
 var active=tabs.querySelector(".tour-tab.active");
 if(active)active.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"nearest",inline:"center"});
 var spots=[{x:34,y:58},{x:58,y:42},{x:76,y:64}];
 var feats=(p.features||[]).slice(0,3);
 document.getElementById("pfStageHotspots").innerHTML=feats.map(function(f,i){
  return '<button class="about-hotspot pf-hotspot'+(i===pfStageHotspot?" active":"")+'" type="button" data-pf-hotspot="'+i+'" style="left:'+spots[i].x+'%;top:'+spots[i].y+'%" aria-label="'+esc(f)+'"><span></span></button>';
 }).join("");
 var popup=document.getElementById("pfStagePopup");
 if(pfStageHotspot>-1&&feats[pfStageHotspot]){
  popup.hidden=false;
  document.getElementById("pfStagePopupTitle").textContent=pfTitle(p);
  document.getElementById("pfStagePopupText").textContent=feats[pfStageHotspot];
 }else popup.hidden=true;
 var play=document.getElementById("pfPlayAll");
 if(play)play.textContent=pfStagePlaying?t("pauseAll"):t("playAll");
 var bar=document.getElementById("pfStageProgressBar");
 if(bar){bar.style.transition="none";bar.style.width="0%";void bar.offsetWidth;
  if(pfStagePlaying&&!REDUCED){bar.style.transition="width 5.2s linear";bar.style.width="100%";}}
}
function pfStageGo(i){pfStageIdx=i;pfStageHotspot=-1;renderPfStage(true);pfStageRestart();}
function pfStageRestart(){
 clearInterval(pfStageTimer);pfStageTimer=null;
 if(pfStagePlaying&&pfStageVisible&&!REDUCED){
  pfStageTimer=setInterval(function(){pfStageIdx++;pfStageHotspot=-1;renderPfStage(true);},5200);
 }
}
function pfStageSetPlaying(on){pfStagePlaying=!!on&&!REDUCED;renderPfStage(false);pfStageRestart();}
document.addEventListener("click",function(e){
 var tab=e.target.closest?e.target.closest("[data-pf-stage-tab]"):null;
 if(tab){pfStageGo(+tab.dataset.pfStageTab);return;}
 var hs=e.target.closest?e.target.closest("[data-pf-hotspot]"):null;
 if(hs){var i=+hs.dataset.pfHotspot;pfStageHotspot=(pfStageHotspot===i?-1:i);if(pfStageHotspot>-1)pfStageSetPlaying(false);else renderPfStage(false);return;}
});
(function(){
 var play=document.getElementById("pfPlayAll");
 if(play)play.addEventListener("click",function(){pfStageSetPlaying(!pfStagePlaying);});
 var prev=document.getElementById("pfStagePrev"),next=document.getElementById("pfStageNext"),open=document.getElementById("pfStageOpen"),close=document.getElementById("pfStagePopupClose");
 if(prev)prev.addEventListener("click",function(){pfStageGo(pfStageIdx-1);});
 if(next)next.addEventListener("click",function(){pfStageGo(pfStageIdx+1);});
 if(open)open.addEventListener("click",function(){var p=pfStageProject();if(p){pfStageSetPlaying(false);openPortfolio(p.id);}});
 if(close)close.addEventListener("click",function(){pfStageHotspot=-1;renderPfStage(false);});
 var stage=document.getElementById("pfStageTour");
 if(stage&&"IntersectionObserver" in window){
  new IntersectionObserver(function(entries){
   entries.forEach(function(en){
    var was=pfStageVisible;pfStageVisible=en.isIntersecting;
    if(pfStageVisible&&!was&&!REDUCED){pfStagePlaying=true;renderPfStage(true);}
    pfStageRestart();
   });
  },{threshold:.35}).observe(stage);
  /* mouse tilt like the reference camera */
  var tilt=document.getElementById("pfStageTilt");
  if(tilt&&!REDUCED){
   stage.addEventListener("pointermove",function(ev){
    var r=stage.getBoundingClientRect();
    var x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
    tilt.style.transform="perspective(1400px) rotateY("+(x*2.4).toFixed(2)+"deg) rotateX("+(-y*2.4).toFixed(2)+"deg)";
   });
   stage.addEventListener("pointerleave",function(){tilt.style.transform="";});
  }
 }
})();
/* Dashboard portfolio manager */
function renderPfThumbs(){var box=document.getElementById("pfFormThumbs");if(!box)return;box.innerHTML=pfPendingImages.map(function(src,i){return '<span class="up-thumb"><img src="'+esc(pfSrc(src))+'" alt=""><button type="button" data-pf-thumb-remove="'+i+'" aria-label="'+esc(t("removeImage"))+'">✕</button></span>';}).join("");}
function resetPfForm(){pfEditingId=null;pfPendingImages=[];var f=document.getElementById("portfolioForm");if(f)f.reset();var e=document.getElementById("pfFormErr");if(e)e.textContent="";var c=document.getElementById("pfFormCancel");if(c)c.hidden=true;renderPfThumbs();}
function renderPortfolioAdmin(){
  var box=document.getElementById("portfolioAdminList");if(!box)return;
  box.innerHTML=PORTFOLIO.map(function(p,i){
    return '<div class="dash-row'+(p.hidden?" is-hidden":"")+'">'+(p.images.length?'<img src="'+esc(pfSrc(p.images[0]))+'" alt="'+esc(pfTitle(p))+'" loading="lazy">':'<span class="pf-row-label" style="--pf-color:'+esc(p.color||"#ecab13")+'">'+esc(p.label||p.client||"")+'</span>')+
    '<div><h4>'+esc(pfTitle(p))+'</h4><p class="meta">'+esc(pfCat(p.category))+(p.size?' · <span dir="ltr">'+esc(p.size)+'</span>':'')+(p.location?' · '+esc(p.location):'')+' · '+p.images.length+' · '+esc(p.hidden?t("hidden"):t("published"))+'</p></div>'+
    '<span class="row-actions"><button class="ctrl-btn" type="button" data-pf-up="'+esc(p.id)+'" '+(i===0?"disabled":"")+' aria-label="Move up">↑</button><button class="ctrl-btn" type="button" data-pf-down="'+esc(p.id)+'" '+(i===PORTFOLIO.length-1?"disabled":"")+' aria-label="Move down">↓</button>'+
    '<button class="ctrl-btn" type="button" data-pf-edit="'+esc(p.id)+'">'+esc(t("edit"))+'</button>'+
    '<button class="pub-btn'+(p.hidden?"":" on")+'" type="button" data-pf-pub="'+esc(p.id)+'" aria-pressed="'+String(!p.hidden)+'">'+esc(p.hidden?t("hidden"):t("published"))+'</button>'+
    '<button class="del-btn" type="button" data-pf-delete="'+esc(p.id)+'">'+esc(t("delete"))+'</button></span></div>';
  }).join("");
}
function refreshPortfolio(){savePortfolio();renderPortfolio();renderPortfolioAdmin();}
(function(){
 var form=document.getElementById("portfolioForm");if(!form)return;
 var files=document.getElementById("pfFormFiles");
 if(files)files.addEventListener("change",function(){
   var list=Array.prototype.slice.call(this.files||[]);this.value="";
   var err=document.getElementById("pfFormErr");err.textContent="";
   if(pfPendingImages.length+list.length>12){err.textContent=t("errTooMany");return;}
   var chain=Promise.resolve();
   list.forEach(function(file){chain=chain.then(function(){return processImageFile(file);}).then(function(src){pfPendingImages.push(src);renderPfThumbs();}).catch(function(e){err.textContent=e.message;});});
 });
 var thumbs=document.getElementById("pfFormThumbs");
 if(thumbs)thumbs.addEventListener("click",function(e){var b=e.target.closest("[data-pf-thumb-remove]");if(!b)return;pfPendingImages.splice(+b.dataset.pfThumbRemove,1);renderPfThumbs();});
 var cancel=document.getElementById("pfFormCancel");if(cancel)cancel.addEventListener("click",resetPfForm);
 var restore=document.getElementById("pfRestore");
 if(restore)restore.addEventListener("click",function(){if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetProductsConfirm");return;}delete this.dataset.armed;this.textContent=t("portfolioRestore");PORTFOLIO=JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO));resetPfForm();refreshPortfolio();toast(t("resetDoneToast"));});
 form.addEventListener("submit",async function(e){
   e.preventDefault();
   var title=document.getElementById("pfFormTitle").value.trim(),desc=document.getElementById("pfFormDesc").value.trim(),err=document.getElementById("pfFormErr");
   if(!title){err.textContent=t("portfolioErr");return;}
   err.textContent="";
   await autoFillArabic([[title,document.getElementById("pfFormTitleAr")],[desc,document.getElementById("pfFormDescAr")]],this,false);
   var data={title:title,titleAr:document.getElementById("pfFormTitleAr").value.trim(),client:document.getElementById("pfFormClient").value.trim(),category:document.getElementById("pfFormCategory").value,location:document.getElementById("pfFormLocation").value.trim(),size:document.getElementById("pfFormSize").value.trim(),year:document.getElementById("pfFormYear").value.trim(),description:desc,descAr:document.getElementById("pfFormDescAr").value.trim(),label:document.getElementById("pfFormClient").value.trim(),longDescription:(document.getElementById("pfFormLong")||{}).value?document.getElementById("pfFormLong").value.trim():"",features:(document.getElementById("pfFormFeatures")||{}).value?document.getElementById("pfFormFeatures").value.split("\n").map(function(s){return s.trim();}).filter(Boolean):[],challenge:(document.getElementById("pfFormChallenge")||{}).value?document.getElementById("pfFormChallenge").value.trim():"",solution:(document.getElementById("pfFormSolution")||{}).value?document.getElementById("pfFormSolution").value.trim():"",images:pfPendingImages.slice(),hidden:document.getElementById("pfFormStatus").value==="hidden"};
   if(pfEditingId){var p=portfolioById(pfEditingId);if(p)Object.assign(p,data);}
   else PORTFOLIO.unshift(Object.assign({id:"portfolio-"+Date.now()},data));
   if(!savePortfolio()){err.textContent=t("errStorage");return;}
   resetPfForm();renderPortfolio();renderPortfolioAdmin();toast(t("portfolioSaved"));
 });
 var list=document.getElementById("portfolioAdminList");
 if(list)list.addEventListener("click",function(e){
   var edit=e.target.closest("[data-pf-edit]"),pub=e.target.closest("[data-pf-pub]"),del=e.target.closest("[data-pf-delete]"),up=e.target.closest("[data-pf-up]"),down=e.target.closest("[data-pf-down]");
   function move(id,dir){var i=PORTFOLIO.findIndex(function(p){return p.id===id;}),j=i+dir;if(i<0||j<0||j>=PORTFOLIO.length)return;var x=PORTFOLIO[i];PORTFOLIO[i]=PORTFOLIO[j];PORTFOLIO[j]=x;refreshPortfolio();}
   if(up){move(up.dataset.pfUp,-1);return;} if(down){move(down.dataset.pfDown,1);return;}
   if(pub){var p=portfolioById(pub.dataset.pfPub);if(p){p.hidden=!p.hidden;refreshPortfolio();toast(t("savedToast"));}return;}
   if(del){PORTFOLIO=PORTFOLIO.filter(function(p){return p.id!==del.dataset.pfDelete;});if(pfEditingId===del.dataset.pfDelete)resetPfForm();refreshPortfolio();toast(t("portfolioDeleted"));return;}
   if(edit){var q=portfolioById(edit.dataset.pfEdit);if(!q)return;pfEditingId=q.id;pfPendingImages=q.images.slice();
     document.getElementById("pfFormTitle").value=q.title||"";document.getElementById("pfFormTitleAr").value=q.titleAr||"";
     document.getElementById("pfFormClient").value=q.client||"";document.getElementById("pfFormCategory").value=q.category||"Commercial";
     document.getElementById("pfFormLocation").value=q.location||"";document.getElementById("pfFormSize").value=q.size||"";
     document.getElementById("pfFormYear").value=q.year||"";document.getElementById("pfFormDesc").value=q.description||"";
     document.getElementById("pfFormDescAr").value=q.descAr||"";
     if(document.getElementById("pfFormLong"))document.getElementById("pfFormLong").value=q.longDescription||"";
     if(document.getElementById("pfFormFeatures"))document.getElementById("pfFormFeatures").value=(q.features||[]).join("\n");
     if(document.getElementById("pfFormChallenge"))document.getElementById("pfFormChallenge").value=q.challenge||"";
     if(document.getElementById("pfFormSolution"))document.getElementById("pfFormSolution").value=q.solution||"";document.getElementById("pfFormStatus").value=q.hidden?"hidden":"published";
     document.getElementById("pfFormCancel").hidden=false;renderPfThumbs();form.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});}
 });
})();
renderPortfolio();renderPortfolioAdmin();



/* ---------- Showroom Catalog (RoomSketch-style design boards) ---------- */
Object.assign(I18N.en,{"navHome":"Home","navCatalog":"Catalog","tabCatalog":"Catalog","secDescCatalog":"Showroom design boards, styles, before/after and shop-the-look","catalogEyebrow":"Showroom Catalog","catalogTitle":"Design boards,<br><em>shop the look</em>","catalogText":"Explore styled room boards by style — slide before & after, check the floor plan, and shop every piece in the look with SAR prices.","catalogStyle":"Style","catalogAllStyles":"All Styles","catalogSaved":"Saved","catalogBoards":"boards","catalogNoBoards":"No boards in this style yet.","catalogViewBoard":"View board","catalogBefore":"Before","catalogAfter":"After","catalogFloorPlan":"Floor plan","catalogShopLook":"Shop the look","catalogLookTotal":"Complete look","catalogAddAll":"Add all to Bag","catalogWhatsLook":"Order look via WhatsApp","catalogSaveBoard":"♥ Save board","catalogSavedBoard":"♥ Saved","catalogShare":"Share","catalogDownload":"Download summary","catalogLinkCopied":"Board link copied ✦","catalogBoardSaved":"Board saved ♥","catalogBoardUnsaved":"Board removed from saved","catalogAddedAll":"Complete look added to bag ✦","catalogManage":"Showroom catalog boards","catalogManageText":"Add, edit, reorder, publish, hide or delete catalog design boards. Write English — Arabic auto-translates on save if left empty.","catalogTitleField":"Board title (English) *","catalogTitleAr":"Board title (Arabic, auto)","catalogStyleField":"Style","catalogRoomField":"Room","catalogDescField":"Description (English)","catalogDescAr":"Description (Arabic, auto)","catalogAfterImage":"After / furnished image","catalogChooseAfter":"Tap to upload after image","catalogImageHint":"JPG, PNG or WebP — resized automatically.","catalogBeforeImage":"Before / empty image (optional)","catalogChooseBefore":"Tap to upload before image","catalogBeforeHint":"Leave empty to show a plain version of the after image.","catalogProductsField":"Shop-the-look products","catalogPinsField":"Floor plan pins — one per line: product-id | x% | y%","catalogSave":"Save board","catalogRestore":"Restore showroom catalog","catalogErr":"Please add a board title.","catalogSavedToast":"Catalog board saved ✦","catalogDeleted":"Catalog board deleted","styleModern":"Modern","styleScandinavian":"Scandinavian","styleBoho":"Boho","styleJapandi":"Japandi","styleNeoClassic":"Neo-Classic","styleLuxury":"Luxury"});
Object.assign(I18N.ar,{"navHome":"الرئيسية","navCatalog":"الكتالوج","tabCatalog":"الكتالوج","secDescCatalog":"لوحات تصميم صالة العرض والأنماط وقبل/بعد وتسوّق الإطلالة","catalogEyebrow":"كتالوج صالة العرض","catalogTitle":"لوحات تصميم،<br><em>تسوّق الإطلالة</em>","catalogText":"استكشف لوحات غرف مصممة حسب النمط — حرّك منزلق قبل وبعد، واطّلع على مخطط الأرضية، وتسوّق كل قطعة في الإطلالة بأسعار الريال السعودي.","catalogStyle":"النمط","catalogAllStyles":"كل الأنماط","catalogSaved":"المحفوظة","catalogBoards":"لوحة","catalogNoBoards":"لا توجد لوحات في هذا النمط بعد.","catalogViewBoard":"عرض اللوحة","catalogBefore":"قبل","catalogAfter":"بعد","catalogFloorPlan":"مخطط الأرضية","catalogShopLook":"تسوّق الإطلالة","catalogLookTotal":"الإطلالة الكاملة","catalogAddAll":"أضف الكل إلى الحقيبة","catalogWhatsLook":"اطلب الإطلالة عبر واتساب","catalogSaveBoard":"♥ حفظ اللوحة","catalogSavedBoard":"♥ محفوظة","catalogShare":"مشاركة","catalogDownload":"تنزيل الملخص","catalogLinkCopied":"تم نسخ رابط اللوحة ✦","catalogBoardSaved":"تم حفظ اللوحة ♥","catalogBoardUnsaved":"أُزيلت اللوحة من المحفوظة","catalogAddedAll":"أُضيفت الإطلالة الكاملة إلى الحقيبة ✦","catalogManage":"لوحات كتالوج صالة العرض","catalogManageText":"أضف أو عدّل أو أعد ترتيب أو انشر أو أخفِ أو احذف لوحات تصميم الكتالوج. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة.","catalogTitleField":"عنوان اللوحة (إنجليزي) *","catalogTitleAr":"عنوان اللوحة (عربي، تلقائي)","catalogStyleField":"النمط","catalogRoomField":"الغرفة","catalogDescField":"الوصف (إنجليزي)","catalogDescAr":"الوصف (عربي، تلقائي)","catalogAfterImage":"صورة بعد / المفروشة","catalogChooseAfter":"اضغط لرفع صورة بعد","catalogImageHint":"JPG أو PNG أو WebP — يُعاد تحجيمها تلقائياً.","catalogBeforeImage":"صورة قبل / الفارغة (اختياري)","catalogChooseBefore":"اضغط لرفع صورة قبل","catalogBeforeHint":"اتركها فارغة لعرض نسخة بسيطة من صورة بعد.","catalogProductsField":"منتجات تسوّق الإطلالة","catalogPinsField":"دبابيس مخطط الأرضية — سطر لكل دبوس: product-id | x% | y%","catalogSave":"حفظ اللوحة","catalogRestore":"استعادة كتالوج صالة العرض","catalogErr":"يرجى إضافة عنوان للوحة.","catalogSavedToast":"تم حفظ لوحة الكتالوج ✦","catalogDeleted":"تم حذف لوحة الكتالوج","styleModern":"عصري","styleScandinavian":"إسكندنافي","styleBoho":"بوهيمي","styleJapandi":"جاباندي","styleNeoClassic":"نيو كلاسيك","styleLuxury":"فاخر"});
var CATALOG_STYLES=["Modern","Scandinavian","Boho","Japandi","Neo-Classic","Luxury"];
var DEFAULT_CATALOG=[
 {id:"catalog-modern-living",title:"Modern Living Room",titleAr:"غرفة معيشة عصرية",style:"Modern",room:"Living Room",roomAr:"غرفة المعيشة",description:"Charcoal and brushed gold — modular seating composed for long Saudi evenings, with a sculpted chaise by the glass.",descAr:"فحمي وذهبي مصقول — مقاعد معيارية مصممة لأمسيات سعودية طويلة، مع كرسي استرخاء منحوت بجانب الزجاج.",image:"i3",beforeImage:"",products:["modular-sofa-set","chaise-lounge-sofa","sideboard-buffet-cabinet","modular-bookshelf"],pins:[{productId:"modular-sofa-set",x:32,y:48},{productId:"chaise-lounge-sofa",x:72,y:38},{productId:"sideboard-buffet-cabinet",x:50,y:82},{productId:"modular-bookshelf",x:86,y:70}]},
 {id:"catalog-scandi-bedroom",title:"Scandinavian Bedroom",titleAr:"غرفة نوم إسكندنافية",style:"Scandinavian",room:"Bedroom",roomAr:"غرفة النوم",description:"Light timber, layered linen and calm proportions — a restful Scandinavian bedroom built around the platform bed.",descAr:"خشب فاتح وبياضات متطبقة ونسب هادئة — غرفة نوم إسكندنافية مريحة تتمحور حول السرير ذي القاعدة.",image:"i2",beforeImage:"",products:["king-size-platform-bed","versatile-daybed","queen-upholstered-bed"],pins:[{productId:"king-size-platform-bed",x:42,y:45},{productId:"versatile-daybed",x:78,y:68},{productId:"queen-upholstered-bed",x:18,y:78}]},
 {id:"catalog-japandi-lounge",title:"Japandi Lounge",titleAr:"استراحة جاباندي",style:"Japandi",room:"Living Room",roomAr:"غرفة المعيشة",description:"Japanese restraint meets Scandinavian warmth — low seating, honest materials and one perfect corner to slow down.",descAr:"بساطة يابانية تلتقي بدفء إسكندنافي — مقاعد منخفضة ومواد أصيلة وركن مثالي للهدوء.",image:"i6",beforeImage:"",products:["chaise-lounge-sofa","convertible-sleeper-sofa","neo-classic"],pins:[{productId:"chaise-lounge-sofa",x:38,y:52},{productId:"convertible-sleeper-sofa",x:70,y:40},{productId:"neo-classic",x:58,y:78}]},
 {id:"catalog-luxury-master",title:"Luxury Master Suite",titleAr:"الجناح الرئيسي الفاخر",style:"Luxury",room:"Master Suite",roomAr:"الجناح الرئيسي",description:"The private wing — canopy drama, hotel calm and generous proportions in hushed gold tones.",descAr:"الجناح الخاص — فخامة المظلة وهدوء الفنادق ومساحات واسعة بدرجات ذهبية هادئة.",image:"i9",beforeImage:"",products:["luxury-canopy-bed","queen-upholstered-bed","luxury-velvet-sofa"],pins:[{productId:"luxury-canopy-bed",x:45,y:42},{productId:"queen-upholstered-bed",x:78,y:66},{productId:"luxury-velvet-sofa",x:22,y:76}]},
 {id:"catalog-neoclassic-dining",title:"Neo-Classic Dining",titleAr:"غرفة طعام نيو كلاسيك",style:"Neo-Classic",room:"Dining Room",roomAr:"غرفة الطعام",description:"Room for one more, always — an extendable table, upholstered chairs and a display cabinet for the good pieces.",descAr:"مكان لشخص إضافي دائماً — طاولة قابلة للتمديد وكراسٍ منجدة وخزانة عرض للقطع الجميلة.",image:"assets/imported/project-fine-dining-restaurant.jpg",beforeImage:"",products:["extendable-dining-table","upholstered-dining-chairs","china-display-cabinet","sideboard-buffet-cabinet"],pins:[{productId:"extendable-dining-table",x:45,y:50},{productId:"upholstered-dining-chairs",x:68,y:36},{productId:"china-display-cabinet",x:86,y:72},{productId:"sideboard-buffet-cabinet",x:16,y:80}]},
 {id:"catalog-modern-office",title:"Modern Office",titleAr:"مكتب عصري",style:"Modern",room:"Office",roomAr:"المكتب",description:"Productivity meets style — executive desk, ergonomic seating and modular storage in one composed workspace.",descAr:"إنتاجية تلتقي بالأناقة — مكتب تنفيذي ومقاعد مريحة وتخزين معياري في مساحة عمل متناسقة.",image:"assets/imported/project-modern-office-space.jpg",beforeImage:"",products:["executive-desk","ergonomic-office-chair","modular-bookshelf","office-credenza"],pins:[{productId:"executive-desk",x:40,y:45},{productId:"ergonomic-office-chair",x:62,y:60},{productId:"modular-bookshelf",x:84,y:34},{productId:"office-credenza",x:20,y:80}]},
 {id:"catalog-boho-outdoor",title:"Boho Outdoor Terrace",titleAr:"شرفة خارجية بوهيمية",style:"Boho",room:"Outdoor",roomAr:"الخارجي",description:"Evening air and deep outdoor seats — a relaxed boho terrace for family gatherings under the sky.",descAr:"هواء المساء ومقاعد خارجية عميقة — شرفة بوهيمية مريحة لتجمعات العائلة تحت السماء.",image:"assets/imported/outdoor-sectional-sofa.jpg",beforeImage:"",products:["outdoor-sectional-sofa","hanging-swing-chair","outdoor-fire-pit-set","outdoor-daybed"],pins:[{productId:"outdoor-sectional-sofa",x:38,y:52},{productId:"hanging-swing-chair",x:76,y:36},{productId:"outdoor-fire-pit-set",x:60,y:74},{productId:"outdoor-daybed",x:16,y:78}]},
 {id:"catalog-luxury-kitchen",title:"Luxury Kitchen & Island",titleAr:"مطبخ فاخر مع جزيرة",style:"Luxury",room:"Kitchen",roomAr:"المطبخ",description:"An island made for mornings — stone, timber stools and pendants in a row, finished like furniture.",descAr:"جزيرة صُنعت للصباحات — حجر وكراسٍ خشبية ومصابيح معلقة في صف، بتشطيب يليق بالأثاث.",image:"i1",beforeImage:"",products:["kitchen-island","modern-bar-stools","round-dining-table","dining-bench"],pins:[{productId:"kitchen-island",x:45,y:52},{productId:"modern-bar-stools",x:66,y:68},{productId:"round-dining-table",x:82,y:36},{productId:"dining-bench",x:18,y:80}]}
];
var CATALOG=JSON.parse(JSON.stringify(DEFAULT_CATALOG));
(function(){try{var arr=JSON.parse(localStorage.getItem("aqiq-catalog-v1")||"null");if(Array.isArray(arr)&&arr.every(function(b){return b&&b.id&&b.title;}))CATALOG=arr;}catch(e){}})();
function saveCatalog(){try{localStorage.setItem("aqiq-catalog-v1",JSON.stringify(CATALOG));return true;}catch(e){return false;}}
function catalogById(id){for(var i=0;i<CATALOG.length;i++)if(CATALOG[i].id===id)return CATALOG[i];return null;}
function catImgSrc(src){if(!src)return window.__AQIQ_ASSETS.i3;if(/^i\d+$/.test(src))return window.__AQIQ_ASSETS[src]||window.__AQIQ_ASSETS.i3;return importedSrc(src);}
function catTitle(b){return LANG==="ar"&&b.titleAr?b.titleAr:b.title;}
function catDesc(b){return LANG==="ar"&&b.descAr?b.descAr:(b.description||"");}
function catStyleName(s){var k="style"+String(s||"").replace(/[^A-Za-z]/g,"");return I18N[LANG][k]||s||"";}
function catRoomName(b){return LANG==="ar"&&b.roomAr?b.roomAr:(b.room||"");}
function catProducts(b){return (b.products||[]).map(function(id){return byId[id];}).filter(Boolean);}
function catTotal(b){return catProducts(b).reduce(function(s,p){return s+salePrice(p);},0);}
var catalogFilter="All",catalogSavedOnly=false,catDetail=null,catEditingId=null,catPendingAfter="",catPendingBefore="";
var CATALOG_FAVS=[];try{var _cf=JSON.parse(localStorage.getItem("aqiq-catalog-favs-v1")||"[]");if(Array.isArray(_cf))CATALOG_FAVS=_cf;}catch(e){}
function saveCatalogFavs(){try{localStorage.setItem("aqiq-catalog-favs-v1",JSON.stringify(CATALOG_FAVS));}catch(e){}}
function isCatFav(id){return CATALOG_FAVS.indexOf(id)>-1;}
function renderCatalog(){
 var grid=document.getElementById("catalogGrid");if(!grid)return;
 var styles=["All"].concat(CATALOG_STYLES);
 CATALOG.forEach(function(b){if(b.style&&styles.indexOf(b.style)<0)styles.push(b.style);});
 var filters=document.getElementById("catalogFilters");
 if(filters)filters.innerHTML=styles.map(function(s){var on=catalogFilter===s;return '<button class="chip'+(on?" active":"")+'" type="button" aria-pressed="'+on+'" data-catalog-filter="'+esc(s)+'">'+esc(s==="All"?t("catalogAllStyles"):catStyleName(s))+'</button>';}).join("");
 var sc=document.getElementById("catalogSavedCount");if(sc)sc.textContent=CATALOG_FAVS.length;
 var sb=document.getElementById("catalogSavedBtn");if(sb){sb.classList.toggle("active",catalogSavedOnly);sb.setAttribute("aria-pressed",String(catalogSavedOnly));}
 var list=CATALOG.filter(function(b){return !b.hidden&&(catalogFilter==="All"||b.style===catalogFilter)&&(!catalogSavedOnly||isCatFav(b.id));});
 var result=document.getElementById("catalogResult");if(result)result.textContent=list.length+" "+t("catalogBoards")+" · "+(catalogSavedOnly?t("catalogSaved"):(catalogFilter==="All"?t("catalogAllStyles"):catStyleName(catalogFilter)));
 grid.setAttribute("aria-busy","false");
 if(!list.length){grid.innerHTML='<div class="empty"><span class="serif">'+esc(t("catalogNoBoards"))+'</span></div>';return;}
 grid.innerHTML=list.map(function(b,i){
  var prods=catProducts(b);
  return '<article class="catalog-card'+(i===0&&catalogFilter==="All"&&!catalogSavedOnly?" featured":"")+'" data-reveal style="--d:'+((i%3)*100)+'ms">'+
  '<button class="cat-ph" type="button" data-catalog-open="'+esc(b.id)+'" aria-label="'+esc(t("catalogViewBoard"))+': '+esc(catTitle(b))+'"><img src="'+esc(catImgSrc(b.image))+'" alt="'+esc(catTitle(b))+'" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i3"><span class="cat-badge">'+esc(catStyleName(b.style))+'</span><span class="cat-room-badge">'+esc(catRoomName(b))+'</span></button>'+
  '<div class="cat-card-body"><h3>'+esc(catTitle(b))+'</h3><p>'+esc(catDesc(b))+'</p>'+
  '<div class="cat-thumbs">'+prods.slice(0,4).map(function(p){return '<img src="'+esc(importedSrc(p.image))+'" alt="'+esc(prodName(p))+'" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">';}).join("")+'</div>'+
  '<div class="cat-card-foot"><span class="cat-look-price">'+esc(t("catalogLookTotal"))+' <b>'+money(catTotal(b))+'</b></span>'+
  '<span class="cat-card-btns"><button class="cat-fav-btn'+(isCatFav(b.id)?" on":"")+'" type="button" data-catalog-fav="'+esc(b.id)+'" aria-pressed="'+isCatFav(b.id)+'" aria-label="'+esc(t("catalogSaveBoard"))+'">♥</button>'+
  '<button class="add-btn" type="button" data-catalog-open="'+esc(b.id)+'">'+esc(t("catalogViewBoard"))+'</button></span></div></div></article>';
 }).join("");
 if(typeof observeReveals==="function")observeReveals(grid);
}
function setBA(v){
 var wrap=document.getElementById("catBeforeWrap"),handle=document.getElementById("catBAHandle"),range=document.getElementById("catBARange"),ba=document.getElementById("catBA");
 v=Math.max(0,Math.min(100,+v||0));
 if(wrap)wrap.style.width=v+"%";
 if(handle)handle.style.left=v+"%";
 if(range&&+range.value!==v)range.value=v;
 if(ba){var w=ba.clientWidth;var img=document.getElementById("catBeforeImg");if(img&&w)img.style.width=w+"px";}
}
function renderCatDetail(){
 if(!catDetail)return;var b=catDetail;
 document.getElementById("catMeta").textContent=catStyleName(b.style)+" · "+catRoomName(b);
 document.getElementById("catTitle").textContent=catTitle(b);
 document.getElementById("catDesc").textContent=catDesc(b);
 var after=document.getElementById("catAfterImg");after.src=catImgSrc(b.image);after.alt=catTitle(b);
 var before=document.getElementById("catBeforeImg");before.src=catImgSrc(b.beforeImage||b.image);before.alt="";
 before.classList.toggle("cat-ba-plain",!b.beforeImage);
 var saveBtn=document.getElementById("catSaveBtn");saveBtn.textContent=isCatFav(b.id)?t("catalogSavedBoard"):t("catalogSaveBoard");saveBtn.setAttribute("aria-pressed",String(isCatFav(b.id)));saveBtn.classList.toggle("on",isCatFav(b.id));
 document.getElementById("catShareBtn").textContent=t("catalogShare");
 document.getElementById("catDownloadBtn").textContent=t("catalogDownload");
 document.getElementById("catAddAllBtn").textContent=t("catalogAddAll");
 var pins=(b.pins&&b.pins.length?b.pins:catProducts(b).map(function(p,i){return {productId:p.id,x:20+i*20,y:35+(i%2)*30};})).filter(function(pin){return byId[pin.productId];});
 var plan=document.getElementById("catPlan");
 plan.innerHTML='<span class="cat-plan-room">'+esc(catRoomName(b))+'</span><span class="cat-plan-door" aria-hidden="true"></span>'+pins.map(function(pin,i){
  var p=byId[pin.productId];
  return '<button class="cat-pin" type="button" data-cat-pin="'+esc(p.id)+'" style="left:'+Math.max(4,Math.min(96,+pin.x||50))+'%;top:'+Math.max(6,Math.min(94,+pin.y||50))+'%" aria-label="'+(i+1)+'. '+esc(prodName(p))+'">'+(i+1)+'</button>';
 }).join("");
 document.getElementById("catPlanLegend").innerHTML=pins.map(function(pin,i){var p=byId[pin.productId];return '<li><b>'+(i+1)+'</b> '+esc(prodName(p))+' <span>'+money(salePrice(p))+'</span></li>';}).join("");
 var prods=catProducts(b);
 document.getElementById("catShopList").innerHTML=prods.map(function(p){
  return '<div class="cat-shop-item"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(prodName(p))+'" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'+
  '<div class="cat-shop-info"><h5>'+esc(prodName(p))+'</h5><p>'+esc(catName(p.category))+'</p><span class="cat-shop-price">'+priceHtml(p)+'</span></div>'+
  '<div class="cat-shop-btns"><button class="add-btn" type="button" data-board-add="'+esc(p.id)+'">'+esc(t("addBag"))+'</button>'+
  '<button class="ctrl-btn" type="button" data-cat-view="'+esc(p.id)+'">'+esc(t("catalogViewBoard").split(" ")[0])+'</button>'+
  '<button class="wa-btn cat-wa" type="button" data-cat-wa="'+esc(p.id)+'" aria-label="WhatsApp">✆</button></div></div>';
 }).join("");
 document.getElementById("catLookTotal").textContent=money(catTotal(b));
 requestAnimationFrame(function(){setBA(50);});
}
function openCatalog(id){var b=catalogById(id);if(!b)return;catDetail=b;renderCatDetail();var o=document.getElementById("catalogDetail");o.hidden=false;o.setAttribute("aria-hidden","false");requestAnimationFrame(function(){o.classList.add("open");setBA(50);});document.body.style.overflow="hidden";try{history.replaceState(null,"","#catalog-"+id);}catch(e){}var c=document.getElementById("catClose");if(c)c.focus();}
function closeCatalog(){var o=document.getElementById("catalogDetail");if(!o)return;o.classList.remove("open");o.setAttribute("aria-hidden","true");setTimeout(function(){o.hidden=true;},250);document.body.style.overflow="";catDetail=null;try{history.replaceState(null,"","#catalog");}catch(e){}}
function toggleCatFav(id){
 var i=CATALOG_FAVS.indexOf(id);
 if(i>-1){CATALOG_FAVS.splice(i,1);toast(esc(t("catalogBoardUnsaved")));}else{CATALOG_FAVS.push(id);toast(esc(t("catalogBoardSaved")));}
 saveCatalogFavs();renderCatalog();if(catDetail&&catDetail.id===id)renderCatDetail();
}
function catBoardUrl(b){return window.location.href.split("#")[0]+"#catalog-"+b.id;}
function catSummaryText(b){
 var lines=catProducts(b).map(function(p,i){return (i+1)+". "+prodName(p)+" — "+money(salePrice(p));});
 return catTitle(b)+" ("+catStyleName(b.style)+" · "+catRoomName(b)+")\n"+catDesc(b)+"\n\n"+t("catalogShopLook")+":\n"+lines.join("\n")+"\n\n"+t("catalogLookTotal")+": "+money(catTotal(b))+"\n"+catBoardUrl(b);
}
document.addEventListener("click",function(e){
 var f=e.target.closest?e.target.closest("[data-catalog-filter]"):null;
 if(f){catalogFilter=f.dataset.catalogFilter;renderCatalog();return;}
 var fav=e.target.closest?e.target.closest("[data-catalog-fav]"):null;
 if(fav){toggleCatFav(fav.dataset.catalogFav);return;}
 var o=e.target.closest?e.target.closest("[data-catalog-open]"):null;
 if(o){openCatalog(o.dataset.catalogOpen);return;}
 var pin=e.target.closest?e.target.closest("[data-cat-pin]"):null;
 if(pin){var pid=pin.dataset.catPin;document.querySelectorAll(".cat-pin").forEach(function(x){x.classList.toggle("active",x===pin);});var item=document.querySelector('[data-board-add="'+pid+'"]');if(item){var row=item.closest(".cat-shop-item");if(row){row.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});row.classList.add("flash");setTimeout(function(){row.classList.remove("flash");},1400);}}return;}
 var add=e.target.closest?e.target.closest("[data-board-add]"):null;
 if(add){addToBag(add.dataset.boardAdd,false);return;}
 var view=e.target.closest?e.target.closest("[data-cat-view]"):null;
 if(view){var vid=view.dataset.catView;closeCatalog();setTimeout(function(){if(typeof openDetail==="function")openDetail(vid);else openModal(vid);},280);return;}
 var wa=e.target.closest?e.target.closest("[data-cat-wa]"):null;
 if(wa){var p=byId[wa.dataset.catWa];if(p)waOpen(waProductMessage(p));return;}
});
(function(){
 var c=document.getElementById("catClose");if(c)c.addEventListener("click",closeCatalog);
 var ov=document.getElementById("catalogDetail");if(ov)ov.addEventListener("click",function(e){if(e.target===ov)closeCatalog();});
 document.addEventListener("keydown",function(e){if(catDetail&&e.key==="Escape")closeCatalog();});
 var range=document.getElementById("catBARange");
 if(range)range.addEventListener("input",function(){setBA(this.value);});
 var ba=document.getElementById("catBA");
 if(ba){var drag=false;
  function fromEvent(ev){var r=ba.getBoundingClientRect();var x=(ev.touches?ev.touches[0].clientX:ev.clientX);setBA((x-r.left)/r.width*100);}
  ba.addEventListener("pointerdown",function(ev){if(ev.target===range)return;drag=true;fromEvent(ev);});
  ba.addEventListener("pointermove",function(ev){if(drag)fromEvent(ev);});
  window.addEventListener("pointerup",function(){drag=false;});
  window.addEventListener("resize",function(){if(catDetail)setBA(range?range.value:50);});
 }
 var savedBtn=document.getElementById("catalogSavedBtn");
 if(savedBtn)savedBtn.addEventListener("click",function(){catalogSavedOnly=!catalogSavedOnly;renderCatalog();});
 var saveBtn=document.getElementById("catSaveBtn");if(saveBtn)saveBtn.addEventListener("click",function(){if(catDetail)toggleCatFav(catDetail.id);});
 var shareBtn=document.getElementById("catShareBtn");
 if(shareBtn)shareBtn.addEventListener("click",function(){if(!catDetail)return;var url=catBoardUrl(catDetail);
  if(navigator.share){navigator.share({title:catTitle(catDetail),text:catSummaryText(catDetail),url:url}).catch(function(){});return;}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){toast(esc(t("catalogLinkCopied")));}).catch(function(){waOpen(catSummaryText(catDetail));});}
  else waOpen(catSummaryText(catDetail));
 });
 var dl=document.getElementById("catDownloadBtn");
 if(dl)dl.addEventListener("click",function(){if(!catDetail)return;var b=catDetail;
  var html="<!doctype html><html lang=\""+LANG+"\"><head><meta charset=\"utf-8\"><title>"+esc(catTitle(b))+" — AQIQ Catalog</title><style>body{font-family:Georgia,serif;background:#0c0b09;color:#f2ead9;padding:40px}h1{color:#e6c987}li{margin:8px 0}.total{font-size:22px;color:#e6c987}</style></head><body><p>AQIQ Furniture &amp; Designs — Showroom Catalog</p><h1>"+esc(catTitle(b))+"</h1><p>"+esc(catStyleName(b.style))+" · "+esc(catRoomName(b))+"</p><p>"+esc(catDesc(b))+"</p><h2>"+esc(t("catalogShopLook"))+"</h2><ol>"+catProducts(b).map(function(p){return "<li>"+esc(prodName(p))+" — "+money(salePrice(p))+"</li>";}).join("")+"</ol><p class=\"total\">"+esc(t("catalogLookTotal"))+": "+money(catTotal(b))+"</p><p>"+esc(catBoardUrl(b))+"</p></body></html>";
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([html],{type:"text/html"}));a.download=b.id+"-summary.html";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
 });
 var addAll=document.getElementById("catAddAllBtn");
 if(addAll)addAll.addEventListener("click",function(){if(!catDetail)return;catProducts(catDetail).forEach(function(p){cart[p.id]=(cart[p.id]||0)+1;});renderCart();toast(esc(t("catalogAddedAll")));closeCatalog();setTimeout(openDrawer,300);});
 var whats=document.getElementById("catWhatsBtn");
 if(whats)whats.addEventListener("click",function(){if(catDetail)waOpen(catSummaryText(catDetail));});
 /* deep link #catalog-<id> */
 function fromHash(){var m=/^#catalog-(.+)$/.exec(window.location.hash||"");if(m&&catalogById(m[1]))openCatalog(m[1]);}
 window.addEventListener("hashchange",fromHash);
 setTimeout(fromHash,600);
})();
/* Dashboard catalog manager */
function renderCatFormThumbs(){
 var a=document.getElementById("catFormAfterThumb"),b=document.getElementById("catFormBeforeThumb");
 if(a)a.innerHTML=catPendingAfter?'<span class="up-thumb"><img src="'+esc(catImgSrc(catPendingAfter))+'" alt=""><button type="button" data-cat-img-remove="after" aria-label="'+esc(t("removeImage"))+'">✕</button></span>':"";
 if(b)b.innerHTML=catPendingBefore?'<span class="up-thumb"><img src="'+esc(catImgSrc(catPendingBefore))+'" alt=""><button type="button" data-cat-img-remove="before" aria-label="'+esc(t("removeImage"))+'">✕</button></span>':"";
}
function renderCatProductPicker(selected){
 var box=document.getElementById("catFormProducts");if(!box)return;
 var sel=selected||[];
 box.innerHTML=PRODUCTS.map(function(p){
  return '<label class="cat-pick"><input type="checkbox" value="'+esc(p.id)+'"'+(sel.indexOf(p.id)>-1?" checked":"")+'><img src="'+esc(importedSrc(p.image))+'" alt="" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0"><span>'+esc(p.name)+'<small>'+money(p.price)+'</small></span></label>';
 }).join("");
}
function resetCatForm(){catEditingId=null;catPendingAfter="";catPendingBefore="";var f=document.getElementById("catalogForm");if(f)f.reset();var e=document.getElementById("catFormErr");if(e)e.textContent="";var c=document.getElementById("catFormCancel");if(c)c.hidden=true;renderCatFormThumbs();renderCatProductPicker([]);}
function renderCatalogAdmin(){
 if(typeof renderCatDlAdmin==="function")renderCatDlAdmin();
 var box=document.getElementById("catalogAdminList");if(!box)return;
 if(!document.getElementById("catFormProducts").children.length)renderCatProductPicker([]);
 box.innerHTML=CATALOG.map(function(b,i){
  return '<div class="dash-row'+(b.hidden?" is-hidden":"")+'"><img src="'+esc(catImgSrc(b.image))+'" alt="'+esc(catTitle(b))+'" loading="lazy">'+
  '<div><h4>'+esc(catTitle(b))+'</h4><p class="meta">'+esc(catStyleName(b.style))+' · '+esc(catRoomName(b))+' · '+(b.products||[]).length+' · '+money(catTotal(b))+' · '+esc(b.hidden?t("hidden"):t("published"))+'</p></div>'+
  '<span class="row-actions"><button class="ctrl-btn" type="button" data-board-up="'+esc(b.id)+'" '+(i===0?"disabled":"")+' aria-label="Move up">↑</button><button class="ctrl-btn" type="button" data-board-down="'+esc(b.id)+'" '+(i===CATALOG.length-1?"disabled":"")+' aria-label="Move down">↓</button>'+
  '<button class="ctrl-btn" type="button" data-board-edit="'+esc(b.id)+'">'+esc(t("edit"))+'</button>'+
  '<button class="pub-btn'+(b.hidden?"":" on")+'" type="button" data-board-pub="'+esc(b.id)+'" aria-pressed="'+String(!b.hidden)+'">'+esc(b.hidden?t("hidden"):t("published"))+'</button>'+
  '<button class="del-btn" type="button" data-board-delete="'+esc(b.id)+'">'+esc(t("delete"))+'</button></span></div>';
 }).join("");
}
function refreshCatalog(){saveCatalog();renderCatalog();renderCatalogAdmin();}
(function(){
 var form=document.getElementById("catalogForm");if(!form)return;
 function wireFile(id,which){
  var input=document.getElementById(id);if(!input)return;
  input.addEventListener("change",function(){
   var file=(this.files||[])[0];this.value="";if(!file)return;
   var err=document.getElementById("catFormErr");err.textContent="";
   processImageFile(file).then(function(src){if(which==="after")catPendingAfter=src;else catPendingBefore=src;renderCatFormThumbs();}).catch(function(e){err.textContent=e.message;});
  });
 }
 wireFile("catFormAfterFile","after");wireFile("catFormBeforeFile","before");
 form.addEventListener("click",function(e){var b=e.target.closest("[data-cat-img-remove]");if(!b)return;if(b.dataset.catImgRemove==="after")catPendingAfter="";else catPendingBefore="";renderCatFormThumbs();});
 var cancel=document.getElementById("catFormCancel");if(cancel)cancel.addEventListener("click",resetCatForm);
 var restore=document.getElementById("catRestore");
 if(restore)restore.addEventListener("click",function(){if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("resetProductsConfirm");return;}delete this.dataset.armed;this.textContent=t("catalogRestore");CATALOG=JSON.parse(JSON.stringify(DEFAULT_CATALOG));resetCatForm();refreshCatalog();toast(t("resetDoneToast"));});
 form.addEventListener("submit",async function(e){
  e.preventDefault();
  var title=document.getElementById("catFormTitle").value.trim(),desc=document.getElementById("catFormDesc").value.trim(),err=document.getElementById("catFormErr");
  if(!title){err.textContent=t("catalogErr");return;}
  err.textContent="";
  await autoFillArabic([[title,document.getElementById("catFormTitleAr")],[desc,document.getElementById("catFormDescAr")]],this,false);
  var products=Array.prototype.slice.call(document.querySelectorAll("#catFormProducts input:checked")).map(function(x){return x.value;});
  var pins=document.getElementById("catFormPins").value.split("\n").map(function(line){
   var parts=line.split("|").map(function(s){return s.trim();});
   if(parts.length<3||!byId[parts[0]])return null;
   return {productId:parts[0],x:Math.max(4,Math.min(96,+parts[1]||50)),y:Math.max(6,Math.min(94,+parts[2]||50))};
  }).filter(Boolean);
  if(!pins.length)pins=products.map(function(id,i){return {productId:id,x:20+(i%4)*20,y:35+Math.floor(i/4)*30};});
  var existing=catEditingId?catalogById(catEditingId):null;
  var data={title:title,titleAr:document.getElementById("catFormTitleAr").value.trim(),style:document.getElementById("catFormStyle").value,room:document.getElementById("catFormRoom").value,roomAr:existing?existing.roomAr||"":"",description:desc,descAr:document.getElementById("catFormDescAr").value.trim(),image:catPendingAfter||(existing?existing.image:"i3"),beforeImage:catPendingBefore,products:products,pins:pins,hidden:document.getElementById("catFormStatus").value==="hidden"};
  if(existing)Object.assign(existing,data);
  else CATALOG.unshift(Object.assign({id:"catalog-"+Date.now()},data));
  if(!saveCatalog()){err.textContent=t("errStorage");return;}
  resetCatForm();renderCatalog();renderCatalogAdmin();toast(t("catalogSavedToast"));
 });
 var list=document.getElementById("catalogAdminList");
 if(list)list.addEventListener("click",function(e){
  var edit=e.target.closest("[data-board-edit]"),pub=e.target.closest("[data-board-pub]"),del=e.target.closest("[data-board-delete]"),up=e.target.closest("[data-board-up]"),down=e.target.closest("[data-board-down]");
  function move(id,dir){var i=CATALOG.findIndex(function(b){return b.id===id;}),j=i+dir;if(i<0||j<0||j>=CATALOG.length)return;var x=CATALOG[i];CATALOG[i]=CATALOG[j];CATALOG[j]=x;refreshCatalog();}
  if(up){move(up.dataset.boardUp,-1);return;} if(down){move(down.dataset.boardDown,1);return;}
  if(pub){var b=catalogById(pub.dataset.boardPub);if(b){b.hidden=!b.hidden;refreshCatalog();toast(t("savedToast"));}return;}
  if(del){CATALOG=CATALOG.filter(function(b){return b.id!==del.dataset.boardDelete;});if(catEditingId===del.dataset.boardDelete)resetCatForm();refreshCatalog();toast(t("catalogDeleted"));return;}
  if(edit){var q=catalogById(edit.dataset.boardEdit);if(!q)return;catEditingId=q.id;catPendingAfter=q.image||"";catPendingBefore=q.beforeImage||"";
   document.getElementById("catFormTitle").value=q.title||"";document.getElementById("catFormTitleAr").value=q.titleAr||"";
   document.getElementById("catFormStyle").value=q.style||"Modern";document.getElementById("catFormRoom").value=q.room||"Living Room";
   document.getElementById("catFormDesc").value=q.description||"";document.getElementById("catFormDescAr").value=q.descAr||"";
   document.getElementById("catFormStatus").value=q.hidden?"hidden":"published";
   document.getElementById("catFormPins").value=(q.pins||[]).map(function(pin){return pin.productId+" | "+pin.x+" | "+pin.y;}).join("\n");
   renderCatProductPicker(q.products||[]);renderCatFormThumbs();
   document.getElementById("catFormCancel").hidden=false;form.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});}
 });
})();
renderCatalog();renderCatalogAdmin();

/* ---------- Full downloadable catalog (products + services + boards) ---------- */
Object.assign(I18N.en,{"catDlPdf":"Download Catalog PDF","catDlHtml":"Download HTML","catShareWhats":"WhatsApp catalog","catProductsHead":"Products & Furniture","catServicesHead":"Services","catBoardsHead":"Design Boards","catDlManage":"Downloadable catalog","catDlManageText":"Choose cover, products, services, order and prices for the downloadable catalog. Write English — Arabic auto-translates if empty.","catCoverTitle":"Cover title (English)","catCoverTitleAr":"Cover title (Arabic, auto)","catCoverSub":"Cover subtitle (English)","catCoverSubAr":"Cover subtitle (Arabic, auto)","catCoverImage":"Cover image","catCoverChoose":"Tap to upload cover image","catShowPrices":"Show prices","catPricesShow":"Show prices","catPricesHide":"Hide prices","catDlProducts":"Products included (tick + ↑↓ order)","catDlServices":"Services included","catDlSave":"Save downloadable catalog","catDlReset":"Reset catalog selection","catDlSaved":"Downloadable catalog saved ✦","catDlDefaultTitle":"AQIQ Furniture Catalog","catDlDefaultSub":"Products, furniture, services and design boards — crafted in Saudi Arabia.","catDlItems":"items","catDlCats":"categories","catDlSvc":"services","catDlBoards":"boards","catDlContact":"Contact","catDlGenerated":"Catalog generated from the AQIQ website. Prices in Saudi Riyal (SAR).","catDlShareText":"AQIQ Furniture Catalog — products, furniture, services and design boards. Download it here:"});
Object.assign(I18N.ar,{"catDlPdf":"تنزيل الكتالوج PDF","catDlHtml":"تنزيل HTML","catShareWhats":"كتالوج واتساب","catProductsHead":"المنتجات والأثاث","catServicesHead":"الخدمات","catBoardsHead":"لوحات التصميم","catDlManage":"الكتالوج القابل للتنزيل","catDlManageText":"اختر الغلاف والمنتجات والخدمات والترتيب والأسعار للكتالوج القابل للتنزيل. اكتب بالإنجليزية — تُترجم العربية تلقائياً إذا تُركت فارغة.","catCoverTitle":"عنوان الغلاف (إنجليزي)","catCoverTitleAr":"عنوان الغلاف (عربي، تلقائي)","catCoverSub":"العنوان الفرعي للغلاف (إنجليزي)","catCoverSubAr":"العنوان الفرعي للغلاف (عربي، تلقائي)","catCoverImage":"صورة الغلاف","catCoverChoose":"اضغط لرفع صورة الغلاف","catShowPrices":"إظهار الأسعار","catPricesShow":"إظهار الأسعار","catPricesHide":"إخفاء الأسعار","catDlProducts":"المنتجات المشمولة (اختر + الترتيب ↑↓)","catDlServices":"الخدمات المشمولة","catDlSave":"حفظ الكتالوج القابل للتنزيل","catDlReset":"إعادة تعيين اختيار الكتالوج","catDlSaved":"تم حفظ الكتالوج القابل للتنزيل ✦","catDlDefaultTitle":"كتالوج أثاث عقيق","catDlDefaultSub":"منتجات وأثاث وخدمات ولوحات تصميم — صُنع في المملكة العربية السعودية.","catDlItems":"منتج","catDlCats":"فئات","catDlSvc":"خدمات","catDlBoards":"لوحات","catDlContact":"تواصل معنا","catDlGenerated":"تم إنشاء الكتالوج من موقع عقيق. الأسعار بالريال السعودي.","catDlShareText":"كتالوج أثاث عقيق — منتجات وأثاث وخدمات ولوحات تصميم. حمّله من هنا:"});
var CAT_SERVICES=[
 {id:"indoor",icon:"⌂",highlight:true,titleKey:"svcIndoorT",descKey:"svcIndoorP",includes:["svcIncLayout","svcIncColour","svcIncLighting","svcIncFurnitureSel"]},
 {id:"outdoor",icon:"☀",highlight:true,titleKey:"svcOutdoorT",descKey:"svcOutdoorP",includes:["svcIncShade","svcIncOutFurniture","svcIncPlanting","svcIncEvening"]},
 {id:"furniture",icon:"▦",highlight:true,titleKey:"svcFurnitureT",descKey:"svcFurnitureP",includes:["svcIncDrawings","svcIncMaterials","svcIncMadeMeasure","svcIncFinish"]},
 {id:"electrical",icon:"ϟ",highlight:true,titleKey:"svcElectricalT",descKey:"svcElectricalP",includes:["svcIncLightLayout","svcIncPower","svcIncCable","svcIncLoads"]},
 {id:"mechanical",icon:"⚙",highlight:true,titleKey:"svcMechanicalT",descKey:"svcMechanicalP",includes:["svcIncAc","svcIncVent","svcIncPlumbing","svcIncCoord"]},
 {id:"bespoke",icon:"✦",titleKey:"lgSvc2",descKey:"lgSvc2P",includes:["lgIncCustom","lgIncMaterial","lgIncHand","lgIncInstall"]},
 {id:"styling",icon:"❀",titleKey:"lgSvc3",descKey:"lgSvc3P",includes:["lgIncArrange","lgIncDecor","lgIncLight","lgIncFinal"]},
 {id:"consultation",icon:"✎",titleKey:"lgConsult",descKey:"lgHeroCardP",includes:["lgIncConcept","lgIncMaterial","lgIncStyling"]}
];

/* ===== Services highlight (20270102-1): dashboard-managed, home + Services tab + catalog ===== */
var SVC_CUSTOM={overrides:{},custom:[],order:null};
try{var _sv=JSON.parse(localStorage.getItem("aqiq-services-v1")||"null");if(_sv&&typeof _sv==="object")SVC_CUSTOM=Object.assign(SVC_CUSTOM,_sv);}catch(e){}
function saveServices(){try{localStorage.setItem("aqiq-services-v1",JSON.stringify(SVC_CUSTOM));return true;}catch(e){return false;}}
/* v20270102-1 wording migration: old indoor/commercial defaults -> residential/commercial/hotels */
(function(){var old={"Indoor Interior Design":1,"Electrical Design — Indoor & Commercial":1,"Mechanical Design — Indoor & Commercial":1,"التصميم الداخلي":1,"التصميم الكهربائي — داخلي وتجاري":1,"التصميم الميكانيكي — داخلي وتجاري":1};var changed=false;
["indoor","electrical","mechanical"].forEach(function(id){var o=SVC_CUSTOM.overrides&&SVC_CUSTOM.overrides[id];if(o&&(old[o.title]||old[o.titleAr])){delete o.title;delete o.titleAr;delete o.desc;delete o.descAr;changed=true;}});
if(changed)saveServices();})();
function allServices(){
 var list=CAT_SERVICES.map(function(s){return Object.assign({},s,SVC_CUSTOM.overrides[s.id]||{});})
  .concat((SVC_CUSTOM.custom||[]).map(function(s){return Object.assign({},s);}));
 if(Array.isArray(SVC_CUSTOM.order)){
  list.sort(function(a,b){var ia=SVC_CUSTOM.order.indexOf(a.id),ib=SVC_CUSTOM.order.indexOf(b.id);
   return (ia<0?999:ia)-(ib<0?999:ib);});
 }
 return list;
}
function visibleServices(){return allServices().filter(function(s){return !s.hidden;});}
function svcTitle(s){return (LANG==="ar"&&s.titleAr)?s.titleAr:(s.title||t(s.titleKey));}
function svcDesc(s){return (LANG==="ar"&&s.descAr)?s.descAr:(s.desc||t(s.descKey));}
function svcIncludes(s){
 if(LANG==="ar"&&s.includesAr&&s.includesAr.length)return s.includesAr;
 if(s.includesText&&s.includesText.length)return s.includesText;
 return (s.includes||[]).map(function(k){return t(k);});
}
function svcCard(s,i,cta){
 return '<article class="svc-hl-card'+(s.highlight?" is-highlight":"")+'">'
  +'<div class="svc-hl-top"><span class="svc-hl-ic" aria-hidden="true">'+esc(s.icon||"✧")+'</span><span class="svc-hl-num">'+("0"+(i+1)).slice(-2)+'</span></div>'
  +'<h4>'+esc(svcTitle(s))+'</h4><p>'+esc(svcDesc(s))+'</p>'
  +'<ul>'+svcIncludes(s).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul>'
  +(cta?'<button class="svc-hl-btn" type="button" data-svc-request="'+esc(s.id)+'">'+esc(t("svcRequest"))+' <span aria-hidden="true">→</span></button>':"")
  +'</article>';
}
function renderServicesHighlight(){
 var vis=visibleServices();
 var home=document.getElementById("svcHighlightGrid");
 if(home)home.innerHTML=vis.filter(function(s){return s.highlight;}).map(function(s,i){return svcCard(s,i,false);}).join("");
 var tab=document.getElementById("svcTabGrid");
 if(tab)tab.innerHTML=vis.map(function(s,i){return svcCard(s,i,true);}).join("");
 var sel=document.getElementById("inqService");
 if(sel){
  var cur=sel.value;
  sel.querySelectorAll("option[data-svc-opt]").forEach(function(o){o.remove();});
  vis.forEach(function(s){
   var o=document.createElement("option");o.value="svc:"+s.id;o.textContent=svcTitle(s);o.dataset.svcOpt="1";sel.appendChild(o);
  });
  if(cur)sel.value=cur;
 }
}
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-svc-request]"):null;if(!b)return;
 var sel=document.getElementById("inqService");
 if(sel)sel.value="svc:"+b.dataset.svcRequest;
 var inq=document.getElementById("inquiry");
 if(inq)inq.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});
 var name=document.getElementById("inqName");
 if(name)setTimeout(function(){name.focus({preventScroll:true});},REDUCED?0:500);
});
function renderServicesAdmin(){
 var box=document.getElementById("svcAdminList");if(!box)return;
 var list=allServices();
 box.innerHTML=list.map(function(s,i){
  return '<div class="dash-row svc-admin-row'+(s.hidden?" is-hidden":"")+'">'
   +'<span class="svc-hl-ic" aria-hidden="true">'+esc(s.icon||"✧")+'</span>'
   +'<div><h4>'+esc(svcTitle(s))+'</h4><p class="meta">'+esc(svcDesc(s)).slice(0,140)+'</p>'
   +'<p class="meta">'+(s.highlight?esc(t("svcHighlighted"))+" · ":"")+(s.hidden?esc(t("svcHiddenLbl")):esc(t("published")))+'</p></div>'
   +'<span class="row-actions">'
   +'<button class="ctrl-btn" type="button" data-svc-up="'+esc(s.id)+'"'+(i===0?" disabled":"")+'>↑</button>'
   +'<button class="ctrl-btn" type="button" data-svc-down="'+esc(s.id)+'"'+(i===list.length-1?" disabled":"")+'>↓</button>'
   +'<button class="ctrl-btn" type="button" data-svc-edit="'+esc(s.id)+'">'+esc(t("edit")||"Edit")+'</button>'
   +'<button class="ctrl-btn" type="button" data-svc-toggle="'+esc(s.id)+'">'+esc(s.hidden?t("svcShow"):t("svcHide"))+'</button>'
   +'<button class="del-btn" type="button" data-svc-delete="'+esc(s.id)+'">'+esc(t("delete"))+'</button>'
   +'</span></div>';
 }).join("");
}
function svcById(id){return allServices().filter(function(s){return s.id===id;})[0];}
function svcPersist(id,data){
 var isDefault=CAT_SERVICES.some(function(s){return s.id===id;});
 if(isDefault){SVC_CUSTOM.overrides[id]=Object.assign({},SVC_CUSTOM.overrides[id]||{},data);}
 else{
  var i=(SVC_CUSTOM.custom||[]).findIndex(function(s){return s.id===id;});
  if(i>-1)SVC_CUSTOM.custom[i]=Object.assign({},SVC_CUSTOM.custom[i],data);
  else SVC_CUSTOM.custom.push(Object.assign({id:id},data));
 }
 saveServices();renderServicesHighlight();renderServicesAdmin();
 if(typeof renderFullCatalog==="function")renderFullCatalog();
 if(typeof renderCatDlAdmin==="function")renderCatDlAdmin();
}
(function(){
 var form=document.getElementById("svcForm");if(!form)return;
 function fillForm(s){
  document.getElementById("svcEditId").value=s?s.id:"";
  document.getElementById("svcTitle").value=s?(s.title||t(s.titleKey)):"";
  document.getElementById("svcTitleAr").value=s?(s.titleAr||(s.titleKey?I18N.ar[s.titleKey]||"":"")):"";
  document.getElementById("svcDesc").value=s?(s.desc||t(s.descKey)):"";
  document.getElementById("svcDescAr").value=s?(s.descAr||(s.descKey?I18N.ar[s.descKey]||"":"")):"";
  document.getElementById("svcIncludes").value=s?((s.includesText||[]).join(", ")||(s.includes||[]).map(function(k){return I18N.en[k]||k;}).join(", ")):"";
  document.getElementById("svcIncludesAr").value=s?((s.includesAr||[]).join(", ")||(s.includes||[]).map(function(k){return I18N.ar[k]||"";}).join(", ")):"";
  document.getElementById("svcIcon").value=s?(s.icon||"✧"):"✧";
  document.getElementById("svcHighlight").checked=s?!!s.highlight:true;
  document.getElementById("svcFormTitle").textContent=t(s?"svcEdit":"svcAdd");
  document.getElementById("svcCancelEdit").hidden=!s;
 }
 document.getElementById("svcCancelEdit").addEventListener("click",function(){fillForm(null);});
 var list=document.getElementById("svcAdminList");
 list.addEventListener("click",function(e){
  var edit=e.target.closest("[data-svc-edit]"),tog=e.target.closest("[data-svc-toggle]"),
      del=e.target.closest("[data-svc-delete]"),up=e.target.closest("[data-svc-up]"),down=e.target.closest("[data-svc-down]");
  function move(id,dir){
   var ids=allServices().map(function(s){return s.id;}),i=ids.indexOf(id),j=i+dir;
   if(i<0||j<0||j>=ids.length)return;var x=ids[i];ids[i]=ids[j];ids[j]=x;
   SVC_CUSTOM.order=ids;saveServices();renderServicesHighlight();renderServicesAdmin();
   if(typeof renderFullCatalog==="function")renderFullCatalog();
  }
  if(edit){fillForm(svcById(edit.dataset.svcEdit));form.scrollIntoView({behavior:REDUCED?"auto":"smooth"});return;}
  if(up){move(up.dataset.svcUp,-1);return;}
  if(down){move(down.dataset.svcDown,1);return;}
  if(tog){var s=svcById(tog.dataset.svcToggle);svcPersist(s.id,{hidden:!s.hidden});return;}
  if(del){
   if(!del.dataset.armed){del.dataset.armed="1";del.textContent=t("empDeleteConfirm");return;}
   var id=del.dataset.svcDelete;
   if(CAT_SERVICES.some(function(s){return s.id===id;})){svcPersist(id,{hidden:true});}
   else{SVC_CUSTOM.custom=SVC_CUSTOM.custom.filter(function(s){return s.id!==id;});
    saveServices();renderServicesHighlight();renderServicesAdmin();
    if(typeof renderFullCatalog==="function")renderFullCatalog();}
   toast(t("svcDeleted"));return;
  }
 });
 form.addEventListener("submit",async function(e){
  e.preventDefault();
  var title=document.getElementById("svcTitle").value.trim();
  var err=document.getElementById("svcErr");
  if(!title){err.textContent=t("svcErrTitle");return;}
  err.textContent="";
  await autoFillArabic([
   [title,document.getElementById("svcTitleAr")],
   [document.getElementById("svcDesc").value.trim(),document.getElementById("svcDescAr")],
   [document.getElementById("svcIncludes").value.trim(),document.getElementById("svcIncludesAr")]
  ],this,false);
  var split=function(v){return v.split(/[,،]/).map(function(x){return x.trim();}).filter(Boolean);};
  var id=document.getElementById("svcEditId").value||("svc-"+Date.now());
  svcPersist(id,{
   title:title,titleAr:document.getElementById("svcTitleAr").value.trim(),
   desc:document.getElementById("svcDesc").value.trim(),descAr:document.getElementById("svcDescAr").value.trim(),
   includesText:split(document.getElementById("svcIncludes").value),
   includesAr:split(document.getElementById("svcIncludesAr").value),
   icon:document.getElementById("svcIcon").value,
   highlight:document.getElementById("svcHighlight").checked,hidden:false
  });
  fillForm(null);toast(t("svcSaved"));
 });
 var reset=document.getElementById("svcResetBtn");
 if(reset)reset.addEventListener("click",function(){
  if(!reset.dataset.armed){reset.dataset.armed="1";reset.textContent=t("svcResetConfirm");return;}
  delete reset.dataset.armed;reset.textContent=t("svcReset");
  SVC_CUSTOM={overrides:{},custom:[],order:null};saveServices();
  renderServicesHighlight();renderServicesAdmin();fillForm(null);
  if(typeof renderFullCatalog==="function")renderFullCatalog();
  toast(t("resetDoneToast"));
 });
})();
renderServicesHighlight();renderServicesAdmin();
var CAT_DL_DEFAULT={title:"",titleAr:"",subtitle:"",subtitleAr:"",coverImage:"",showPrices:true,productIds:null,serviceIds:null,design:"luxury"};
var CAT_DL=JSON.parse(JSON.stringify(CAT_DL_DEFAULT));
try{var _cd=JSON.parse(localStorage.getItem("aqiq-catalog-download-v1")||"null");if(_cd&&typeof _cd==="object")Object.assign(CAT_DL,_cd);}catch(e){}
var catDlDraftOrder=null,catDlPendingCover=null;
function saveCatDl(){try{localStorage.setItem("aqiq-catalog-download-v1",JSON.stringify(CAT_DL));return true;}catch(e){return false;}}
function catDlProducts(){var ids=CAT_DL.productIds;var list=(Array.isArray(ids)?ids.map(function(id){return byId[id];}).filter(Boolean):PRODUCTS.slice());return list.filter(function(p){return !p.hidden;});}
function catDlServices(){var ids=CAT_DL.serviceIds;return visibleServices().filter(function(s){return !Array.isArray(ids)||ids.indexOf(s.id)>-1;});}
function catDlTitle(){return (LANG==="ar"&&CAT_DL.titleAr)?CAT_DL.titleAr:(CAT_DL.title||t("catDlDefaultTitle"));}
function catDlSubtitle(){return (LANG==="ar"&&CAT_DL.subtitleAr)?CAT_DL.subtitleAr:(CAT_DL.subtitle||t("catDlDefaultSub"));}
function renderFullCatalog(){
 if(typeof CAT_DL==="undefined"||typeof CAT_SERVICES==="undefined")return;
 var box=document.getElementById("catalogFull");if(!box)return;
 var prods=catDlProducts(),svcs=catDlServices(),boards=CATALOG.filter(function(b){return !b.hidden;});
 var cats=[];prods.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category);});
 var ttl=document.getElementById("catFullTitle");if(ttl)ttl.textContent=catDlTitle();
 var sub=document.getElementById("catFullSubtitle");if(sub)sub.textContent=catDlSubtitle();
 var st=document.getElementById("catFullStats");if(st)st.textContent=prods.length+" "+t("catDlItems")+" · "+cats.length+" "+t("catDlCats")+" · "+svcs.length+" "+t("catDlSvc")+" · "+boards.length+" "+t("catDlBoards");
 var cbox=document.getElementById("catalogCategories");
 if(cbox)cbox.innerHTML=cats.map(function(c){var n=prods.filter(function(p){return p.category===c;}).length;return '<span class="cat-cat-chip">'+esc(catName(c))+' <b>'+n+'</b></span>';}).join("");
 var pbox=document.getElementById("catalogProducts");
 if(pbox)pbox.innerHTML=prods.map(function(p){
  return '<article class="cat-prod"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(prodName(p))+'" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0"><div><h4>'+esc(prodName(p))+'</h4><p>'+esc(catName(p.category))+(LANG==="ar"&&p.detailAr?" · "+esc(p.detailAr):(p.detail?" · "+esc(p.detail):""))+'</p>'+(CAT_DL.showPrices?'<b class="cat-prod-price">'+money(salePrice(p))+'</b>':"")+'</div></article>';
 }).join("");
 var sbox=document.getElementById("catalogServices");
 if(sbox)sbox.innerHTML=svcs.map(function(s){
  return '<article class="cat-svc"><h4>'+esc(svcTitle(s))+'</h4><p>'+esc(svcDesc(s))+'</p><ul>'+svcIncludes(s).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul></article>';
 }).join("");
}
function catDlCoverSrc(){if(CAT_DL.coverImage)return catImgSrc(CAT_DL.coverImage);var b=CATALOG.filter(function(x){return !x.hidden;})[0];return b?catImgSrc(b.image):window.__AQIQ_ASSETS.i3;}
function catalogHtmlDoc(forPrint){
 var prods=catDlProducts(),svcs=catDlServices(),boards=CATALOG.filter(function(b){return !b.hidden;});
 var logo=(window.__AQIQ_LOGO&&window.__AQIQ_LOGO.light)||"";
 var c=(typeof CONTACT!=="undefined"&&CONTACT)?CONTACT:{};
 var cats=[];prods.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category);});
 var h='<!doctype html><html lang="'+LANG+'" dir="'+(LANG==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><title>'+esc(catDlTitle())+' — AQIQ</title><style>'
 +'@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Georgia,"Times New Roman",serif;color:#241b0f;margin:0;background:#f7f2e7}'
 +'.cover{min-height:92vh;display:flex;flex-direction:column;justify-content:center;padding:48px;background:#0d0c0a;color:#f2ead9;page-break-after:always}'
 +'.cover img.logo{width:280px;max-width:70%;filter:invert(1) brightness(1.6);margin-bottom:28px}.cover img.hero{width:100%;height:46vh;object-fit:cover;border-radius:14px;margin:18px 0}'
 +'.cover h1{font-size:44px;margin:0 0 10px}.cover p{font-size:17px;opacity:.85;max-width:620px}.gold{color:#c9a45c}'
 +'section{padding:28px 36px}h2{font-size:28px;border-bottom:2px solid #c9a45c;padding-bottom:8px}h3.cat{font-size:20px;color:#8a6a2f;margin:22px 0 10px}'
 +'.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.card{background:#fffdf7;border:1px solid #e4d9c3;border-radius:12px;overflow:hidden;page-break-inside:avoid}'
 +'.card img{width:100%;height:150px;object-fit:cover;display:block}.card div{padding:10px 12px}.card h4{margin:0 0 4px;font-size:15px}.card p{margin:0;font-size:12.5px;opacity:.75}.price{color:#8a6a2f;font-weight:bold}'
 +'.svc{background:#fffdf7;border:1px solid #e4d9c3;border-radius:12px;padding:16px;margin:0 0 12px;page-break-inside:avoid}.svc ul{margin:8px 0 0;padding-inline-start:18px}'
 +'.foot{padding:28px 36px;background:#0d0c0a;color:#f2ead9}.foot a{color:#e6c987}@media print{body{background:#fff}.cover{min-height:auto;height:265mm}}'
 +'</style></head><body>'
 +'<div class="cover">'+(logo?'<img class="logo" src="'+esc(logo)+'" alt="AQIQ Furniture & Designs">':"")+'<h1>'+esc(catDlTitle())+'</h1><p>'+esc(catDlSubtitle())+'</p><img class="hero" src="'+esc(catDlCoverSrc())+'" alt=""><p class="gold">'+prods.length+" "+esc(t("catDlItems"))+" · "+svcs.length+" "+esc(t("catDlSvc"))+" · "+boards.length+" "+esc(t("catDlBoards"))+'</p></div>';
 h+='<section><h2>'+esc(t("catProductsHead"))+'</h2>';
 cats.forEach(function(cat){
  h+='<h3 class="cat">'+esc(catName(cat))+'</h3><div class="grid">'+prods.filter(function(p){return p.category===cat;}).map(function(p){
   return '<article class="card"><img src="'+esc(importedSrc(p.image))+'" alt=""><div><h4>'+esc(prodName(p))+'</h4><p>'+esc(LANG==="ar"&&p.detailAr?p.detailAr:(p.detail||""))+'</p>'+(CAT_DL.showPrices?'<p class="price">'+money(salePrice(p))+'</p>':"")+'</div></article>';
  }).join("")+'</div>';
 });
 h+='</section><section><h2>'+esc(t("catServicesHead"))+'</h2>'+svcs.map(function(s){
  return '<article class="svc"><h4>'+esc(svcTitle(s))+'</h4><p>'+esc(svcDesc(s))+'</p><ul>'+svcIncludes(s).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+'</ul></article>';
 }).join("")+'</section>';
 if(boards.length)h+='<section><h2>'+esc(t("catBoardsHead"))+'</h2><div class="grid">'+boards.map(function(b){
  return '<article class="card"><img src="'+esc(catImgSrc(b.image))+'" alt=""><div><h4>'+esc(catTitle(b))+'</h4><p>'+esc(catStyleName(b.style))+' · '+esc(catRoomName(b))+'</p><p>'+esc(catDesc(b))+'</p>'+(CAT_DL.showPrices?'<p class="price">'+money(catTotal(b))+'</p>':"")+'</div></article>';
 }).join("")+'</div></section>';
 h+='<div class="foot"><h2 style="border:0;color:#e6c987">'+esc(t("catDlContact"))+'</h2><p>'+esc(c.business||"AQIQ Furniture & Designs")+'</p><p>'+esc([c.address,c.city].filter(Boolean).join(", "))+'</p><p dir="ltr">'+esc(c.phone||"")+(c.email?" · "+esc(c.email):"")+'</p><p>'+esc(c.hours||"")+'</p><p style="opacity:.7">'+esc(t("catDlGenerated"))+'</p></div>';
 if(forPrint)h+='<script>window.addEventListener("load",function(){setTimeout(function(){window.print();},600);});<\/script>';
 h+='</body></html>';
 return h;
}
window.__aqiqCatalogHtml=function(){return catalogHtmlDoc(false);};
function downloadCatalogHtml(){
 var blob=new Blob([catalogHtmlDoc(false)],{type:"text/html;charset=utf-8"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="aqiq-catalog.html";document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
}
function downloadCatalogPdf(){
 if(window.__aqiqCatalogPdfDownload){window.__aqiqCatalogPdfDownload();return;}
 var w=window.open("","_blank");
 if(!w){downloadCatalogHtml();toast(esc(t("catDlHtml")));return;}
 w.document.open();w.document.write(catalogHtmlDoc(true));w.document.close();
}
function shareCatalogWhats(){var dn=window.__aqiqCatDesignName?window.__aqiqCatDesignName():"";waOpen(t("catDlShareText")+(dn?" ("+dn+")":"")+"\n"+window.location.href.split("#")[0]+"#catalog");}
(function(){
 var pdf=document.getElementById("catDownloadPdf"),htm=document.getElementById("catDownloadHtml"),wa=document.getElementById("catShareWhats");
 if(pdf)pdf.addEventListener("click",downloadCatalogPdf);
 if(htm)htm.addEventListener("click",downloadCatalogHtml);
 if(wa)wa.addEventListener("click",shareCatalogWhats);
})();
/* Dashboard downloadable-catalog manager */
function renderCatDlAdmin(){
 if(typeof CAT_DL==="undefined"||typeof CAT_SERVICES==="undefined")return;
 var form=document.getElementById("catalogDownloadForm");if(!form)return;
 if(catDlDraftOrder===null)catDlDraftOrder=catDlProducts().map(function(p){return p.id;});
 var set=function(id,v){var e=document.getElementById(id);if(e&&document.activeElement!==e)e.value=v||"";};
 set("catDlTitle",CAT_DL.title);set("catDlTitleAr",CAT_DL.titleAr);set("catDlSubtitle",CAT_DL.subtitle);set("catDlSubtitleAr",CAT_DL.subtitleAr);
 var sp=document.getElementById("catDlShowPrices");if(sp)sp.value=CAT_DL.showPrices?"show":"hide";
 var th=document.getElementById("catDlCoverThumb");
 if(th){var cov=catDlPendingCover!==null?catDlPendingCover:CAT_DL.coverImage;th.innerHTML=cov?'<span class="up-thumb"><img src="'+esc(catImgSrc(cov))+'" alt=""><button type="button" data-catdl-cover-remove aria-label="Remove cover">✕</button></span>':"";}
 var pbox=document.getElementById("catDlProducts");
 if(pbox){
  var ordered=catDlDraftOrder.map(function(id){return byId[id];}).filter(Boolean);
  var rest=PRODUCTS.filter(function(p){return catDlDraftOrder.indexOf(p.id)<0;});
  pbox.innerHTML=ordered.concat(rest).map(function(p){
   var on=catDlDraftOrder.indexOf(p.id)>-1,idx=catDlDraftOrder.indexOf(p.id);
   return '<div class="cat-dl-row"><label><input type="checkbox" value="'+esc(p.id)+'"'+(on?" checked":"")+'><img src="'+esc(importedSrc(p.image))+'" alt="" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0"><span>'+esc(p.name)+'<small>'+esc(catName(p.category))+' · '+money(p.price)+'</small></span></label>'
   +'<span class="row-actions"><button class="ctrl-btn" type="button" data-catdl-up="'+esc(p.id)+'" '+(idx<=0?"disabled":"")+'>↑</button><button class="ctrl-btn" type="button" data-catdl-down="'+esc(p.id)+'" '+(idx<0||idx>=catDlDraftOrder.length-1?"disabled":"")+'>↓</button></span></div>';
  }).join("");
 }
 var sbox=document.getElementById("catDlServices");
 if(sbox){var sel=CAT_DL.serviceIds;sbox.innerHTML=allServices().map(function(s){
  return '<label class="cat-pick"><input type="checkbox" value="'+esc(s.id)+'"'+((!Array.isArray(sel)||sel.indexOf(s.id)>-1)?" checked":"")+'><span>'+esc(svcTitle(s))+'</span></label>';
 }).join("");}
}
(function(){
 var form=document.getElementById("catalogDownloadForm");if(!form)return;
 var file=document.getElementById("catDlCoverFile");
 if(file)file.addEventListener("change",function(){var f=(this.files||[])[0];this.value="";if(!f)return;
  processImageFile(f).then(function(src){catDlPendingCover=src;renderCatDlAdmin();}).catch(function(e){var err=document.getElementById("catDlErr");if(err)err.textContent=e.message;});});
 form.addEventListener("click",function(e){
  if(e.target.closest("[data-catdl-cover-remove]")){catDlPendingCover="";renderCatDlAdmin();return;}
  var up=e.target.closest("[data-catdl-up]"),down=e.target.closest("[data-catdl-down]");
  function move(id,dir){var i=catDlDraftOrder.indexOf(id),j=i+dir;if(i<0||j<0||j>=catDlDraftOrder.length)return;var x=catDlDraftOrder[i];catDlDraftOrder[i]=catDlDraftOrder[j];catDlDraftOrder[j]=x;renderCatDlAdmin();}
  if(up)move(up.dataset.catdlUp,-1);else if(down)move(down.dataset.catdlDown,1);
 });
 form.addEventListener("change",function(e){
  var cb=e.target.closest("#catDlProducts input[type=checkbox]");if(!cb)return;
  if(cb.checked){if(catDlDraftOrder.indexOf(cb.value)<0)catDlDraftOrder.push(cb.value);}
  else catDlDraftOrder=catDlDraftOrder.filter(function(id){return id!==cb.value;});
  renderCatDlAdmin();
 });
 form.addEventListener("submit",async function(e){
  e.preventDefault();
  var title=document.getElementById("catDlTitle").value.trim(),sub=document.getElementById("catDlSubtitle").value.trim();
  await autoFillArabic([[title,document.getElementById("catDlTitleAr")],[sub,document.getElementById("catDlSubtitleAr")]],this,false);
  CAT_DL={title:title,titleAr:document.getElementById("catDlTitleAr").value.trim(),subtitle:sub,subtitleAr:document.getElementById("catDlSubtitleAr").value.trim(),
   coverImage:catDlPendingCover!==null?catDlPendingCover:CAT_DL.coverImage,
   showPrices:document.getElementById("catDlShowPrices").value!=="hide",
   productIds:catDlDraftOrder.slice(),
   serviceIds:Array.prototype.slice.call(document.querySelectorAll("#catDlServices input:checked")).map(function(x){return x.value;})};
  catDlPendingCover=null;
  if(!saveCatDl()){var err=document.getElementById("catDlErr");if(err)err.textContent=t("errStorage");return;}
  renderFullCatalog();renderCatDlAdmin();toast(t("catDlSaved"));
 });
 var pp=document.getElementById("catDlPreviewPdf"),ph=document.getElementById("catDlPreviewHtml"),rs=document.getElementById("catDlReset");
 if(pp)pp.addEventListener("click",downloadCatalogPdf);
 if(ph)ph.addEventListener("click",downloadCatalogHtml);
 if(rs)rs.addEventListener("click",function(){CAT_DL=JSON.parse(JSON.stringify(CAT_DL_DEFAULT));catDlDraftOrder=null;catDlPendingCover=null;saveCatDl();renderFullCatalog();renderCatDlAdmin();toast(t("resetDoneToast"));});
})();
renderFullCatalog();renderCatDlAdmin();



/* ---------- About Us (reference data, modern design, animated home preview) ---------- */
Object.assign(I18N.en,{"navAbout":"About Us","tabAbout":"About Us","secDescAbout":"Story, stats, values, timeline and home preview rooms","aboutEyebrow":"About Us · 18 Years of Excellence","aboutTitle":"Crafting spaces,<br><em>creating legacies</em>","aboutIntro":"18 years of transforming interiors across Saudi Arabia with passion, precision, and unparalleled craftsmanship.","aboutHomeEyebrow":"Interactive Home Preview","aboutHomeTitle":"Walk through an <em>AQIQ home</em>","aboutHomeText":"An animated rendering-style tour of our furniture designs. Switch rooms, tap the gold hotspots, and see each piece with its price.","aboutPause":"Pause tour","aboutPlay":"Play tour","aboutPiece":"Featured piece","aboutViewPiece":"View in collection","aboutHomeHint":"Move your mouse over the room for a 3D feel · Tap a gold dot for details","aboutYearsExp":"Years Experience","aboutHeritageEyebrow":"Our Heritage","aboutHeritageTitle":"Our heritage of <em>excellence</em>","aboutHeritageP1":"Deep Sea Contracting Est., based in Riyadh, is a leading Saudi-owned company specializing in fit-out, furniture, and general contracting. With our showroom, Aqiq Furniture and Designs, we showcase our commitment to quality and craftsmanship.","aboutHeritageP2":"Our expertise spans delivering comprehensive solutions for various projects, leveraging local manufacturing to align with Saudi Arabia's Vision 2030 — 70% of our products are proudly made in Saudi Arabia.","aboutHeritageP3":"With 18 years of industry experience behind us and a team of seasoned professionals, we provide innovative and tailored solutions to meet our clients' needs.","aboutCtaBtn":"Start a Project","aboutPortfolioBtn":"See Our Portfolio","aboutValuesEyebrow":"Why Choose AQIQ","aboutValuesTitle":"Areas of <em>excellence</em>","aboutValuesText":"Our comprehensive approach to interior solutions sets us apart in the industry.","aboutVisionT":"Our Vision","aboutVisionP":"To be the leading provider of innovative interior design and fit-out solutions in Saudi Arabia, recognized for our quality craftsmanship, sustainable practices, and commitment to client satisfaction.","aboutMissionT":"Our Mission","aboutMissionP":"To transform spaces through creative design, quality craftsmanship, and innovative solutions that exceed client expectations while contributing to Saudi Vision 2030 through local manufacturing and sustainable practices.","aboutProcessEyebrow":"How We Work","aboutProcessTitle":"From sketch to <em>handover</em>","aboutJourneyEyebrow":"Our Journey","aboutJourneyTitle":"The road to <em>today</em>","aboutJourneyText":"From our beginnings to becoming a leading interior design and fit-out company in Saudi Arabia.","aboutQuotesEyebrow":"What Our Clients Say","aboutQuote1":"“Deep Sea Interiors delivered our gym fit-out with exceptional quality and attention to detail. Their team managed the project efficiently, and the final result exceeded our expectations.”","aboutQuote1Role":"Commercial Client","aboutQuote2":"“The office transformation by Aqiq Furniture created a productive and inspiring workspace for our team. Their design perfectly captured our brand identity while maximizing functionality.”","aboutQuote2Role":"Office Client","aboutQuote3":"“Our duplex apartment transformation was handled with professionalism and creativity. The team at Aqiq Furniture understood our vision and brought it to life with exceptional craftsmanship.”","aboutQuote3Role":"Residential Client","aboutCtaEyebrow":"Ready When You Are","aboutCtaTitle":"Ready to transform <em>your space?</em>","aboutCtaText":"Let's discuss how we can bring your vision to life with our expertise in design, craftsmanship, and local manufacturing.","aboutManage":"About Us page","aboutManageText":"Edit stats, values, process, timeline, home-preview rooms and hotspots. Write English — Arabic auto-translates on save if left empty. Room images can be uploaded, changed or reset.","aboutStatsField":"Stats (value | suffix | label — one per line)","aboutValuesField":"Values / areas of excellence (title | text — one per line)","aboutProcessField":"Process steps (title | text — one per line)","aboutTimelineField":"Timeline (title | text — one per line)","aboutRoomSelect":"Home preview room","aboutRoomName":"Room name (English)","aboutRoomDesc":"Room description (English)","aboutRoomImage":"Room image","aboutRoomUpload":"Tap to upload a room image","aboutRoomResetImg":"Reset room image","aboutHotspotsField":"Hotspots (x%, y% | title | description | price SAR | product id — one per line)","aboutSave":"Save About Us","aboutRestore":"Restore reference About Us","aboutSaved":"About Us saved ✦","aboutErr":"Please keep at least one stat, value and room."});
Object.assign(I18N.ar,{"navAbout":"من نحن","tabAbout":"من نحن","secDescAbout":"القصة والأرقام والقيم والخط الزمني وغرف المعاينة","aboutEyebrow":"من نحن · ١٨ عاماً من التميز","aboutTitle":"نصنع المساحات،<br><em>ونبني الإرث</em>","aboutIntro":"١٨ عاماً من تحويل المساحات الداخلية في أنحاء المملكة العربية السعودية بشغف ودقة وحرفية لا تُضاهى.","aboutHomeEyebrow":"معاينة تفاعلية للمنزل","aboutHomeTitle":"تجوّل داخل <em>منزل عقيق</em>","aboutHomeText":"جولة متحركة بأسلوب التصاميم ثلاثية الأبعاد لأثاثنا. بدّل الغرف واضغط النقاط الذهبية لترى كل قطعة مع سعرها.","aboutPause":"إيقاف الجولة","aboutPlay":"تشغيل الجولة","aboutPiece":"قطعة مميزة","aboutViewPiece":"شاهدها في المجموعة","aboutHomeHint":"حرّك المؤشر فوق الغرفة لإحساس ثلاثي الأبعاد · اضغط النقطة الذهبية للتفاصيل","aboutYearsExp":"عاماً من الخبرة","aboutHeritageEyebrow":"إرثنا","aboutHeritageTitle":"إرثنا من <em>التميز</em>","aboutHeritageP1":"مؤسسة البحر العميق للمقاولات، ومقرها الرياض، شركة سعودية رائدة متخصصة في التشطيبات والأثاث والمقاولات العامة. ومن خلال معرضنا «عقيق للأثاث والتصميم» نُظهر التزامنا بالجودة والحرفية.","aboutHeritageP2":"تشمل خبرتنا تقديم حلول شاملة لمشاريع متنوعة، مع الاستفادة من التصنيع المحلي بما يتوافق مع رؤية السعودية 2030 — فـ70٪ من منتجاتنا صُنعت بفخر في المملكة العربية السعودية.","aboutHeritageP3":"بخبرة ١٨ عاماً في القطاع وفريق من المحترفين المتمرسين، نقدّم حلولاً مبتكرة ومصممة خصيصاً لتلبية احتياجات عملائنا.","aboutCtaBtn":"ابدأ مشروعك","aboutPortfolioBtn":"شاهد أعمالنا","aboutValuesEyebrow":"لماذا تختار عقيق؟","aboutValuesTitle":"مجالات <em>التميز</em>","aboutValuesText":"نهجنا الشامل في حلول التصميم الداخلي — سكني وتجاري وفنادق يميّزنا في القطاع.","aboutVisionT":"رؤيتنا","aboutVisionP":"أن نكون المزوّد الرائد لحلول التصميم الداخلي — سكني وتجاري وفنادق والتشطيبات المبتكرة في المملكة العربية السعودية، معروفين بحرفيتنا العالية وممارساتنا المستدامة والتزامنا برضا العملاء.","aboutMissionT":"رسالتنا","aboutMissionP":"تحويل المساحات من خلال التصميم الإبداعي والحرفية العالية والحلول المبتكرة التي تتجاوز توقعات العملاء، مع المساهمة في رؤية السعودية 2030 عبر التصنيع المحلي والممارسات المستدامة.","aboutProcessEyebrow":"كيف نعمل","aboutProcessTitle":"من الرسم إلى <em>التسليم</em>","aboutJourneyEyebrow":"رحلتنا","aboutJourneyTitle":"الطريق إلى <em>اليوم</em>","aboutJourneyText":"من بداياتنا حتى أصبحنا شركة رائدة في التصميم الداخلي — سكني وتجاري وفنادق والتشطيبات في المملكة العربية السعودية.","aboutQuotesEyebrow":"ماذا يقول عملاؤنا","aboutQuote1":"«نفّذت ديب سي إنتريورز تشطيب صالتنا الرياضية بجودة استثنائية واهتمام بالتفاصيل. أدار فريقهم المشروع بكفاءة، وتجاوزت النتيجة النهائية توقعاتنا.»","aboutQuote1Role":"عميل تجاري","aboutQuote2":"«خلق تحويل المكتب بواسطة عقيق للأثاث مساحة عمل منتجة وملهمة لفريقنا. جسّد تصميمهم هوية علامتنا بشكل مثالي مع تعزيز الوظائف العملية.»","aboutQuote2Role":"عميل مكاتب","aboutQuote3":"«تم التعامل مع تحويل شقتنا الدوبلكس باحترافية وإبداع. فهم فريق عقيق للأثاث رؤيتنا وحققها بحرفية استثنائية.»","aboutQuote3Role":"عميل سكني","aboutCtaEyebrow":"جاهزون عندما تكون جاهزاً","aboutCtaTitle":"جاهز لتحويل <em>مساحتك؟</em>","aboutCtaText":"دعنا نناقش كيف يمكننا تحقيق رؤيتك بخبرتنا في التصميم والحرفية والتصنيع المحلي.","aboutManage":"صفحة من نحن","aboutManageText":"عدّل الأرقام والقيم وخطوات العمل والخط الزمني وغرف المعاينة والنقاط التفاعلية. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ إذا تُركت فارغة. يمكن رفع صور الغرف أو تغييرها أو إعادة تعيينها.","aboutStatsField":"الأرقام (القيمة | اللاحقة | العنوان — سطر لكل رقم)","aboutValuesField":"القيم / مجالات التميز (العنوان | النص — سطر لكل قيمة)","aboutProcessField":"خطوات العمل (العنوان | النص — سطر لكل خطوة)","aboutTimelineField":"الخط الزمني (العنوان | النص — سطر لكل مرحلة)","aboutRoomSelect":"غرفة المعاينة","aboutRoomName":"اسم الغرفة (بالإنجليزية)","aboutRoomDesc":"وصف الغرفة (بالإنجليزية)","aboutRoomImage":"صورة الغرفة","aboutRoomUpload":"اضغط لرفع صورة الغرفة","aboutRoomResetImg":"إعادة تعيين صورة الغرفة","aboutHotspotsField":"النقاط التفاعلية (س٪، ص٪ | العنوان | الوصف | السعر بالريال | معرّف المنتج — سطر لكل نقطة)","aboutSave":"حفظ صفحة من نحن","aboutRestore":"استعادة صفحة من نحن المرجعية","aboutSaved":"تم حفظ صفحة من نحن ✦","aboutErr":"يرجى إبقاء رقم واحد وقيمة واحدة وغرفة واحدة على الأقل."});

/* About dashboard completeness: text fields, testimonials, media (IndexedDB) */
Object.assign(I18N.en,{"aboutManageText":"Edit everything on the About page here: headings and text, stats, values, vision & mission, process, timeline, heritage photo and tour rooms/hotspots. Write English — Arabic auto-translates on save. Photos are stored in this browser (IndexedDB), so many large files fit; upload more than 5 at once below. A server is needed to share uploads with all visitors.","aboutTextField":"About page text (English — Arabic auto-translates on save)","aboutTestimonialsField":"Testimonials (quote | client role — one per line)","aboutRoomAddMany":"＋ Add more than 5 tour photos — each photo becomes a new tour slide","aboutRoomDelete":"Delete this tour slide","aboutRoomDeleteConfirm":"Tap again to delete this slide","aboutRoomUp":"Move slide up","aboutRoomDown":"Move slide down","aboutRoomsAdded":"tour slide(s) added ✓","aboutRoomDeleted":"Tour slide deleted ✦","aboutMediaNote":"About heritage photo — add more than 5 files (slideshow styles, reorder, delete). Stored in IndexedDB in this browser.","tfAboutHeritageEyebrow":"About — heritage small line","tfAboutYearsExp":"About — years label","tfAboutCtaBtn":"About — project button","tfAboutPortfolioBtn":"About — portfolio button","tfAboutHomeEyebrow":"About tour — small line","tfAboutHomeTitle":"About tour — heading","tfAboutHomeText":"About tour — description","tfAboutHomeHint":"About tour — hint","tfAboutValuesEyebrow":"About values — small line","tfAboutValuesTitle":"About values — heading","tfAboutValuesText":"About values — description","tfAboutVisionT":"About — vision title","tfAboutMissionT":"About — mission title","tfAboutProcessEyebrow":"About process — small line","tfAboutProcessTitle":"About process — heading","tfAboutJourneyEyebrow":"About journey — small line","tfAboutJourneyTitle":"About journey — heading","tfAboutJourneyText":"About journey — description","tfAboutQuotesEyebrow":"About testimonials — heading","tfAboutCtaEyebrow":"About CTA — small line"});
Object.assign(I18N.ar,{"aboutManageText":"عدّل كل ما في صفحة من نحن هنا: العناوين والنصوص والأرقام والقيم والرؤية والرسالة وخطوات العمل والخط الزمني وصورة التراث وغرف الجولة والنقاط التفاعلية والصور. اكتب بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ. تُحفظ الصور في هذا المتصفح (IndexedDB) فيتسع لملفات كبيرة كثيرة؛ ارفع أكثر من ٥ ملفات دفعة واحدة بالأسفل. يلزم خادم لمشاركة الرفع مع كل الزوار.","aboutTextField":"نصوص صفحة من نحن (بالإنجليزية — تُترجم العربية تلقائياً عند الحفظ)","aboutTestimonialsField":"آراء العملاء (الاقتباس | صفة العميل — سطر لكل رأي)","aboutRoomAddMany":"＋ أضف أكثر من ٥ صور للجولة — كل صورة تصبح شريحة جديدة","aboutRoomDelete":"حذف شريحة الجولة هذه","aboutRoomDeleteConfirm":"اضغط مرة أخرى لحذف الشريحة","aboutRoomUp":"نقل الشريحة لأعلى","aboutRoomDown":"نقل الشريحة لأسفل","aboutRoomsAdded":"شريحة جولة أُضيفت ✓","aboutRoomDeleted":"حُذفت شريحة الجولة ✦","aboutMediaNote":"صورة تراث من نحن — أضف أكثر من ٥ ملفات (أنماط عرض وترتيب وحذف). تُحفظ في IndexedDB في هذا المتصفح.","tfAboutHeritageEyebrow":"من نحن — سطر الإرث الصغير","tfAboutYearsExp":"من نحن — عنوان السنوات","tfAboutCtaBtn":"من نحن — زر المشروع","tfAboutPortfolioBtn":"من نحن — زر الأعمال","tfAboutHomeEyebrow":"جولة من نحن — السطر الصغير","tfAboutHomeTitle":"جولة من نحن — العنوان","tfAboutHomeText":"جولة من نحن — الوصف","tfAboutHomeHint":"جولة من نحن — التلميح","tfAboutValuesEyebrow":"قيم من نحن — السطر الصغير","tfAboutValuesTitle":"قيم من نحن — العنوان","tfAboutValuesText":"قيم من نحن — الوصف","tfAboutVisionT":"من نحن — عنوان الرؤية","tfAboutMissionT":"من نحن — عنوان الرسالة","tfAboutProcessEyebrow":"عمل من نحن — السطر الصغير","tfAboutProcessTitle":"عمل من نحن — العنوان","tfAboutJourneyEyebrow":"رحلة من نحن — السطر الصغير","tfAboutJourneyTitle":"رحلة من نحن — العنوان","tfAboutJourneyText":"رحلة من نحن — الوصف","tfAboutQuotesEyebrow":"آراء عملاء من نحن — العنوان","tfAboutCtaEyebrow":"دعوة من نحن — السطر الصغير"});
Object.assign(I18N.en,{aboutRoomPhotosT:"About tour room photos — tap Change photo",aboutRoomPhotosText:"Every room in the About tour (Master Suite, Living, Kitchen…). Tap Change photo under any room — it updates on the website immediately, no Save needed.",aboutChangePhoto:"📷 Change photo",aboutPhotoUpdated:"photo updated ✓ — now showing on the About page",svcPhotoNote:"Service photos on the home page: change them in Dashboard → Website Media (Service photo 1–3).",tabMedia:"Website Media"});
Object.assign(I18N.ar,{aboutRoomPhotosT:"صور غرف جولة من نحن — اضغط تغيير الصورة",aboutRoomPhotosText:"كل غرفة في جولة من نحن. اضغط تغيير الصورة تحت أي غرفة — تُحدّث في الموقع فوراً دون حفظ.",aboutChangePhoto:"📷 تغيير الصورة",aboutPhotoUpdated:"تم تحديث الصورة ✓ — تظهر الآن في صفحة من نحن",svcPhotoNote:"صور الخدمات في الصفحة الرئيسية: غيّرها من لوحة التحكم ← صور الموقع (صورة خدمة ١–٣).",tabMedia:"صور الموقع"});
var ABOUT_TEXT_KEYS=[["aboutEyebrow","tfAboutEyebrow",0],["aboutTitle","tfAboutTitle",1],["aboutIntro","tfAboutIntro",1],["aboutHeritageEyebrow","tfAboutHeritageEyebrow",0],["aboutHeritageTitle","tfAboutHeritageTitle",1],["aboutHeritageP1","tfAboutHeritageP1",1],["aboutHeritageP2","tfAboutHeritageP2",1],["aboutHeritageP3","tfAboutHeritageP3",1],["aboutYearsExp","tfAboutYearsExp",0],["aboutCtaBtn","tfAboutCtaBtn",0],["aboutPortfolioBtn","tfAboutPortfolioBtn",0],["aboutValuesEyebrow","tfAboutValuesEyebrow",0],["aboutValuesTitle","tfAboutValuesTitle",1],["aboutValuesText","tfAboutValuesText",1],["aboutVisionT","tfAboutVisionT",0],["aboutVisionP","tfAboutVisionP",1],["aboutMissionT","tfAboutMissionT",0],["aboutMissionP","tfAboutMissionP",1],["aboutProcessEyebrow","tfAboutProcessEyebrow",0],["aboutProcessTitle","tfAboutProcessTitle",1],["aboutJourneyEyebrow","tfAboutJourneyEyebrow",0],["aboutJourneyTitle","tfAboutJourneyTitle",1],["aboutJourneyText","tfAboutJourneyText",1],["aboutCtaText","tfAboutCtaText",1]];
var DEFAULT_ABOUT={
 stats:[{value:18,suffix:"+",label:"Years of Excellence",labelAr:"عاماً من التميز"},{value:200,suffix:"+",label:"Projects Completed",labelAr:"مشروع مكتمل"},{value:70,suffix:"%",label:"Made in Saudi Arabia",labelAr:"صُنع في السعودية"},{value:15,suffix:"+",label:"Expert Team Members",labelAr:"عضواً في فريق الخبراء"}],
 values:[{title:"Creative Design",titleAr:"التصميم الإبداعي",text:"Our design team creates innovative, functional spaces that reflect our clients' vision while maximizing aesthetics and practicality.",textAr:"يصمم فريقنا مساحات مبتكرة وعملية تعكس رؤية عملائنا مع تعزيز الجماليات والعملية."},{title:"Quality Craftsmanship",titleAr:"الحرفية العالية",text:"We take pride in our attention to detail and commitment to using premium materials, ensuring lasting quality in every project.",textAr:"نفخر باهتمامنا بالتفاصيل والتزامنا باستخدام مواد فاخرة تضمن جودة دائمة في كل مشروع."},{title:"Local Manufacturing",titleAr:"التصنيع المحلي",text:"With 70% of our products made in Saudi Arabia, we support local economy while delivering authentic, high-quality furniture.",textAr:"مع تصنيع 70٪ من منتجاتنا في المملكة العربية السعودية، ندعم الاقتصاد المحلي ونقدّم أثاثاً أصيلاً عالي الجودة."}],
 process:[{title:"Consult",titleAr:"الاستشارة",text:"We listen to your vision, measure the space and agree the brief and budget.",textAr:"نستمع إلى رؤيتك ونقيس المساحة ونتفق على المتطلبات والميزانية."},{title:"Design",titleAr:"التصميم",text:"Layouts, materials and furniture designs are drawn and refined with you.",textAr:"نرسم المخططات والمواد وتصاميم الأثاث ونطوّرها معك."},{title:"Manufacture",titleAr:"التصنيع",text:"Pieces are built with premium materials — 70% made in Saudi Arabia.",textAr:"تُصنع القطع بمواد فاخرة — 70٪ منها في المملكة العربية السعودية."},{title:"Fit-Out",titleAr:"التشطيب والتركيب",text:"Our team delivers, installs and styles everything in place.",textAr:"يوصّل فريقنا كل شيء ويركّبه وينسّقه في مكانه."},{title:"Handover",titleAr:"التسليم",text:"Final checks, care guidance and support long after move-in day.",textAr:"فحوصات نهائية وإرشادات عناية ودعم طويل بعد يوم الانتقال."}],
 timeline:[{title:"Company Foundation",titleAr:"تأسيس الشركة",text:"Deep Sea Contracting Est. was established in Riyadh, focusing on fit-out and general contracting services.",textAr:"تأسست مؤسسة البحر العميق للمقاولات في الرياض، مع التركيز على التشطيبات وخدمات المقاولات العامة."},{title:"Expansion of Services",titleAr:"توسيع الخدمات",text:"Added interior design, joinery works, and MEP services to our portfolio, becoming a comprehensive solution provider.",textAr:"أضفنا التصميم الداخلي — سكني وتجاري وفنادق وأعمال النجارة وخدمات الكهروميكانيكا إلى أعمالنا، لنصبح مزوّد حلول شاملاً."},{title:"Aqiq Furniture Launch",titleAr:"إطلاق عقيق للأثاث",text:"Launched Aqiq Furniture and Designs showroom in Al Munisiya district, offering bespoke furniture solutions.",textAr:"أطلقنا معرض عقيق للأثاث والتصميم في حي المونسية، مقدّمين حلول أثاث مصممة خصيصاً."},{title:"Vision 2030 Alignment",titleAr:"التوافق مع رؤية 2030",text:"Strengthened local manufacturing capabilities with 70% of products now made in Saudi Arabia, aligning with national vision.",textAr:"عزّزنا قدرات التصنيع المحلي ليصبح 70٪ من منتجاتنا مصنوعاً في المملكة العربية السعودية، بما يتوافق مع الرؤية الوطنية."},{title:"Industry Recognition",titleAr:"الاعتراف في القطاع",text:"Completed over 200 projects across residential, commercial, and hospitality sectors, establishing ourselves as industry leaders.",textAr:"أنجزنا أكثر من 200 مشروع في القطاعات السكنية والتجارية والضيافة، لنرسّخ مكانتنا كرواد في القطاع."}],
 testimonials:[{quote:"\u201cDeep Sea Interiors delivered our gym fit-out with exceptional quality and attention to detail. Their team managed the project efficiently, and the final result exceeded our expectations.\u201d",quoteAr:"\u00abنفّذت ديب سي إنتريورز تشطيب صالتنا الرياضية بجودة استثنائية واهتمام بالتفاصيل. أدار فريقهم المشروع بكفاءة، وتجاوزت النتيجة النهائية توقعاتنا.\u00bb",role:"Commercial Client",roleAr:"عميل تجاري"},{quote:"\u201cThe office transformation by Aqiq Furniture created a productive and inspiring workspace for our team. Their design perfectly captured our brand identity while maximizing functionality.\u201d",quoteAr:"\u00abخلق تحويل المكتب بواسطة عقيق للأثاث مساحة عمل منتجة وملهمة لفريقنا. جسّد تصميمهم هوية علامتنا بشكل مثالي مع تعزيز الوظائف العملية.\u00bb",role:"Office Client",roleAr:"عميل مكاتب"},{quote:"\u201cOur duplex apartment transformation was handled with professionalism and creativity. The team at Aqiq Furniture understood our vision and brought it to life with exceptional craftsmanship.\u201d",quoteAr:"\u00abتم التعامل مع تحويل شقتنا الدوبلكس باحترافية وإبداع. فهم فريق عقيق للأثاث رؤيتنا وحققها بحرفية استثنائية.\u00bb",role:"Residential Client",roleAr:"عميل سكني"}],
 rooms:[
  {id:"arrival",name:"Arrival",nameAr:"الوصول",desc:"Light first, furniture second — an open plan that breathes.",descAr:"الضوء أولاً ثم الأثاث — مساحة مفتوحة تتنفس.",image:"i1",hotspots:[{x:36,y:62,title:"Modular Sofa Set",titleAr:"طقم كنب معياري",desc:"Modular seating for the open-plan arrival.",descAr:"مقاعد معيارية لمساحة الوصول.",price:4299,productId:"modular-sofa-set"},{x:68,y:54,title:"Chaise Lounge Sofa",titleAr:"كنبة استرخاء",desc:"A sculpted chaise by the glass.",descAr:"كرسي استرخاء بجانب الزجاج.",price:3499,productId:"chaise-lounge-sofa"}]},
  {id:"entrance",name:"Entrance",nameAr:"المدخل",desc:"A threshold with intent — console, mirror, one perfect place to land.",descAr:"عتبة مقصودة — كونسول ومرآة ومكان مثالي للوصول.",image:"i7",hotspots:[{x:42,y:60,title:"Sideboard Buffet Cabinet",titleAr:"خزانة جانبية",desc:"Console storage for a composed entrance.",descAr:"تخزين لمدخل متناسق.",price:1499,productId:"sideboard-buffet-cabinet"},{x:70,y:50,title:"Modular Bookshelf",titleAr:"مكتبة معيارية",desc:"Shelving that frames the threshold.",descAr:"رفوف تؤطر المدخل.",price:899,productId:"modular-bookshelf"}]},
  {id:"living",name:"Living Room",nameAr:"غرفة المعيشة",desc:"Deep seats, honest timber and warm light — composed for long Saudi evenings.",descAr:"مقاعد عميقة وخشب أصيل وضوء دافئ — مصممة لأمسيات سعودية طويلة.",image:"i3",hotspots:[{x:38,y:62,title:"Modular Sofa Set",titleAr:"طقم كنب معياري",desc:"Modular seating you can rearrange for family or guests.",descAr:"مقاعد معيارية يمكن إعادة ترتيبها للعائلة أو الضيوف.",price:4299,productId:"modular-sofa-set"},{x:68,y:48,title:"Chaise Lounge Sofa",titleAr:"كنبة استرخاء",desc:"A sculpted chaise for reading corners and quiet afternoons.",descAr:"كرسي استرخاء منحوت لأركان القراءة والأمسيات الهادئة.",price:3499,productId:"chaise-lounge-sofa"}]},
  {id:"lounge",name:"Lounge",nameAr:"الاستراحة",desc:"A quieter corner — one chair, one lamp, nowhere else to be.",descAr:"ركن أهدأ — كرسي واحد ومصباح واحد ولا مكان آخر.",image:"i6",hotspots:[{x:46,y:60,title:"Chaise Lounge Sofa",titleAr:"كنبة استرخاء",desc:"For slow afternoons and long books.",descAr:"لأمسيات هادئة وكتب طويلة.",price:3499,productId:"chaise-lounge-sofa"},{x:72,y:54,title:"Convertible Sleeper Sofa",titleAr:"كنبة قابلة للتحول لسرير",desc:"Lounge by day, guest bed by night.",descAr:"استراحة نهاراً وسرير ضيوف ليلاً.",price:2799,productId:"convertible-sleeper-sofa"}]},
  {id:"dining",name:"Dining Room",nameAr:"غرفة الطعام",desc:"Room for one more, always — tables built for gathering.",descAr:"مكان لشخص إضافي دائماً — طاولات صُنعت للتجمع.",image:"assets/imported/project-fine-dining-restaurant.jpg",hotspots:[{x:46,y:60,title:"Extendable Dining Table",titleAr:"طاولة طعام قابلة للتمديد",desc:"Extends in seconds when the family grows.",descAr:"تتمدد في ثوانٍ عندما تكبر العائلة.",price:1799,productId:"extendable-dining-table"},{x:72,y:44,title:"China Display Cabinet",titleAr:"خزانة عرض",desc:"Display cabinetry with a gallery feel.",descAr:"خزائن عرض بإحساس المعارض الفنية.",price:1899,productId:"china-display-cabinet"}]},
  {id:"kitchen",name:"Kitchen",nameAr:"المطبخ",desc:"An island made for mornings — stone, timber stools, pendants in a row.",descAr:"جزيرة صُنعت للصباحات — حجر وكراسٍ خشبية ومصابيح معلقة في صف.",image:"i1",hotspots:[{x:50,y:62,title:"Kitchen Island",titleAr:"جزيرة مطبخ",desc:"Storage and seating in one sculpted island.",descAr:"تخزين ومقاعد في جزيرة واحدة منحوتة.",price:2299,productId:"kitchen-island"},{x:74,y:50,title:"Modern Bar Stools",titleAr:"كراسي بار عصرية",desc:"Counter stools with a tailored profile.",descAr:"كراسي بار بتصميم أنيق ومتناسق.",price:899,productId:"modern-bar-stools"}]},
  {id:"bedroom",name:"Bedroom",nameAr:"غرفة النوم",desc:"Layered linen, softened light and a bed that asks nothing of you.",descAr:"بياضات متطبقة وضوء مخفف وسرير لا يطلب منك شيئاً.",image:"i2",hotspots:[{x:50,y:64,title:"King Size Platform Bed",titleAr:"سرير كينغ بقاعدة",desc:"Modern, minimalist platform bed in premium finishes.",descAr:"سرير بقاعدة عصري وبسيط بتشطيبات فاخرة.",price:1899,productId:"king-size-platform-bed"},{x:76,y:52,title:"Versatile Daybed",titleAr:"سرير نهاري متعدد الاستخدامات",desc:"Sofa by day, guest bed by night.",descAr:"كنبة نهاراً وسرير ضيوف ليلاً.",price:1599,productId:"versatile-daybed"}]},
  {id:"master",name:"Master Suite",nameAr:"الجناح الرئيسي",desc:"The private wing — generous proportions, hushed tones, hotel calm at home.",descAr:"الجناح الخاص — مساحات واسعة وألوان هادئة وهدوء الفنادق في منزلك.",image:"i9",hotspots:[{x:50,y:64,title:"Luxury Canopy Bed",titleAr:"سرير فاخر بمظلة",desc:"Canopy drama with hotel calm.",descAr:"فخامة المظلة مع هدوء الفنادق.",price:3499,productId:"luxury-canopy-bed"},{x:76,y:52,title:"Queen Upholstered Bed",titleAr:"سرير كوين منجد",desc:"Upholstered calm in softened light.",descAr:"هدوء منجد في ضوء مخفف.",price:2299,productId:"queen-upholstered-bed"}]},
  {id:"balcony",name:"Balcony",nameAr:"الشرفة",desc:"Evening air, deep outdoor seats and the city below.",descAr:"هواء المساء ومقاعد خارجية عميقة والمدينة في الأسفل.",image:"assets/imported/outdoor-sectional-sofa.jpg",hotspots:[{x:44,y:62,title:"Outdoor Sectional Sofa",titleAr:"كنبة خارجية مقسمة",desc:"Weather-ready sectional for balcony evenings.",descAr:"كنبة خارجية لأمسيات الشرفة.",price:2299,productId:"outdoor-sectional-sofa"},{x:72,y:52,title:"Hanging Swing Chair",titleAr:"كرسي أرجوحة معلق",desc:"A gentle swing above the city.",descAr:"أرجوحة لطيفة فوق المدينة.",price:399,productId:"hanging-swing-chair"}]}
 ]};
var ABOUT=JSON.parse(JSON.stringify(DEFAULT_ABOUT));
(function(){try{var a=JSON.parse(localStorage.getItem("aqiq-about-v1")||"null");if(a&&Array.isArray(a.stats)&&Array.isArray(a.rooms)&&a.rooms.length){ABOUT=a;["values","process","timeline","testimonials"].forEach(function(k){if(!Array.isArray(ABOUT[k]))ABOUT[k]=JSON.parse(JSON.stringify(DEFAULT_ABOUT[k]));});}}catch(e){}})();
function saveAbout(){try{localStorage.setItem("aqiq-about-v1",JSON.stringify(ABOUT));return true;}catch(e){return false;}}
function aboutLoc(o,k){return LANG==="ar"&&o[k+"Ar"]?o[k+"Ar"]:(o[k]||"");}
function aboutImgSrc(src){if(!src||typeof src!=="string")return window.__AQIQ_ASSETS.i3;if(/^i\d+$/.test(src))return window.__AQIQ_ASSETS[src]||window.__AQIQ_ASSETS.i3;return importedSrc(src);}
function setImgFromMeta(img,meta){if(!img)return;if(meta&&typeof meta==="object"&&(meta.src||meta.url)){delete img.dataset.metaKey;img.src=meta.src||meta.url;}else if(meta&&typeof meta==="object"&&meta.key){var k=meta.key;img.dataset.metaKey=k;getModelBlob(meta).then(function(b){if(b&&img.isConnected&&img.dataset.metaKey===k)img.src=URL.createObjectURL(b);});}else{delete img.dataset.metaKey;img.src=aboutImgSrc(meta);}}
function storeAboutImage(file){
 var ext=(file.name.split(".").pop()||"").toLowerCase();
 if(!/^image\//.test(file.type)&&!/^(jpg|jpeg|png|webp|gif|avif|heic|heif)$/.test(ext))return Promise.reject(new Error(file.name+": please upload a photo (JPG, PNG or WebP)."));
 return compressImageBlob(file).then(function(blob){
  var named=blob===file?file:new File([blob],file.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"});
  var key="about-room-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
  var meta={type:"image",key:key,name:named.name,format:"jpg",size:named.size};
  return idbTx("readwrite",function(store){return store.put(named,key);}).then(function(){return meta;})
   .catch(function(){modelSessionBlobs[key]=named;meta.sessionOnly=true;return meta;});
 });
}
function migrateAboutRoomImages(){
 var jobs=(ABOUT.rooms||[]).filter(function(r){return typeof r.image==="string"&&r.image.indexOf("data:")===0;});
 if(!jobs.length)return;
 var chain=Promise.resolve();
 jobs.forEach(function(r){chain=chain.then(function(){
  return fetch(r.image).then(function(x){return x.blob();}).then(function(blob){
   var key="about-room-mig-"+Date.now()+"-"+r.id;
   return idbTx("readwrite",function(store){return store.put(blob,key);}).then(function(){
    r.image={type:"image",key:key,name:(r.name||"room")+".jpg",format:"jpg",size:blob.size};});
  }).catch(function(){});
 });});
 chain.then(function(){if(saveAbout()){renderAbout();renderAboutAdmin();}});
}
var aboutRoomIdx=0,aboutPlaying=!REDUCED,aboutTimer=null,aboutProgressTimer=null,aboutVisible=false,aboutHotspotIdx=-1;
function aboutRoom(){return ABOUT.rooms[Math.min(aboutRoomIdx,ABOUT.rooms.length-1)]||ABOUT.rooms[0];}
function renderAbout(){
 var stats=document.getElementById("aboutStats");if(!stats)return;
 stats.innerHTML=ABOUT.stats.map(function(s){return '<div class="about-stat"><b><span class="about-count" data-target="'+(+s.value||0)+'">'+(+s.value||0)+'</span>'+esc(s.suffix||"")+'</b><span>'+esc(aboutLoc(s,"label"))+'</span></div>';}).join("");
 var icons=['<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/>','<path d="M12 3l9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>','<path d="M4 21V8l6-4v17M10 21V12h6v9M16 21V6l4 3v12M2 21h20"/>'];
 var vals=document.getElementById("aboutValues");
 if(vals)vals.innerHTML=(ABOUT.values||[]).map(function(v,i){return '<article class="about-value" data-reveal style="--d:'+(i*120)+'ms"><span class="vision-ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[i%icons.length]+'</svg></span><h4>'+esc(aboutLoc(v,"title"))+'</h4><p>'+esc(aboutLoc(v,"text"))+'</p></article>';}).join("");
 var proc=document.getElementById("aboutProcess");
 if(proc)proc.innerHTML=(ABOUT.process||[]).map(function(s,i){return '<li data-reveal style="--d:'+(i*90)+'ms"><h4>'+esc(aboutLoc(s,"title"))+'</h4><p>'+esc(aboutLoc(s,"text"))+'</p></li>';}).join("");
 var tl=document.getElementById("aboutTimeline");
 if(tl)tl.innerHTML=(ABOUT.timeline||[]).map(function(s){return '<li data-reveal><h4>'+esc(aboutLoc(s,"title"))+'</h4><p>'+esc(aboutLoc(s,"text"))+'</p></li>';}).join("");
 renderAboutRoom(false);observeReveals(document.getElementById("about"));startAboutCounters();
}
function renderAboutRoom(animate){
 var tabs=document.getElementById("aboutRoomTabs");if(!tabs)return;
 var room=aboutRoom();if(!room)return;
 tabs.innerHTML=ABOUT.rooms.map(function(r,i){var on=i===aboutRoomIdx;return '<button class="tour-tab'+(on?" active":"")+'" type="button" role="tab" aria-selected="'+on+'" data-about-room="'+i+'">'+esc(aboutLoc(r,"name"))+'</button>';}).join("");
 var img=document.getElementById("aboutStageImg");
 img.alt=aboutLoc(room,"name");img.classList.remove("fading");
 if(room.image&&typeof room.image==="object")setImgFromMeta(img,room.image);else{delete img.dataset.metaKey;img.src=aboutImgSrc(room.image);}
 if(animate&&!REDUCED){img.classList.remove("about-img-in","about-camera");void img.offsetWidth;img.classList.add("about-camera");}
 document.getElementById("aboutRoomNo").textContent=String(aboutRoomIdx+1).padStart(2,"0")+" / "+String(ABOUT.rooms.length).padStart(2,"0");
 document.getElementById("aboutRoomName").textContent=aboutLoc(room,"name");
 document.getElementById("aboutRoomDesc").textContent=aboutLoc(room,"desc");
 var hs=document.getElementById("aboutHotspots");
 hs.innerHTML=(room.hotspots||[]).map(function(h,i){return '<button class="about-hotspot'+(i===aboutHotspotIdx?" active":"")+'" type="button" style="left:'+Math.min(96,Math.max(4,+h.x||50))+'%;top:'+Math.min(92,Math.max(8,+h.y||50))+'%" data-about-hotspot="'+i+'" aria-label="'+esc(aboutLoc(h,"title"))+'"></button>';}).join("");
 if(aboutHotspotIdx<0)document.getElementById("aboutPopup").hidden=true;
 updateAboutPlayBtn();restartAboutProgress();
}
function updateAboutPlayBtn(){
 var b=document.getElementById("aboutPlayBtn");if(!b)return;
 b.setAttribute("aria-pressed",String(aboutPlaying));
 var l=document.getElementById("aboutPlayLabel");if(l)l.textContent=t(aboutPlaying?"aboutPause":"aboutPlay");
 var pa=document.getElementById("aboutPlayAll");if(pa)pa.textContent=t(aboutPlaying?"pauseAll":"playAll");
}
function restartAboutProgress(){
 var bar=document.getElementById("aboutProgressBar");if(!bar)return;
 clearInterval(aboutProgressTimer);bar.style.width="0%";
 if(!aboutPlaying||REDUCED)return;
 var start=Date.now();
 aboutProgressTimer=setInterval(function(){var p=Math.min(100,(Date.now()-start)/45);bar.style.width=p+"%";if(p>=100)clearInterval(aboutProgressTimer);},50);
}
function aboutNext(){aboutRoomIdx=(aboutRoomIdx+1)%ABOUT.rooms.length;aboutHotspotIdx=-1;renderAboutRoom(true);}
function scheduleAbout(){
 clearInterval(aboutTimer);
 if(aboutPlaying&&!REDUCED)aboutTimer=setInterval(function(){if(aboutVisible&&!document.hidden)aboutNext();},4500);
 restartAboutProgress();
}
function openAboutHotspot(i){
 var room=aboutRoom(),h=(room.hotspots||[])[i];if(!h)return;
 aboutHotspotIdx=i;
 document.querySelectorAll("[data-about-hotspot]").forEach(function(b,j){b.classList.toggle("active",j===i);});
 var prod=(typeof PRODUCTS!=="undefined")?PRODUCTS.filter(function(p){return p.id===h.productId;})[0]:null;
 var price=prod?prod.price:(+h.price||0);
 document.getElementById("aboutPopupTitle").textContent=prod?(LANG==="ar"&&prod.nameAr?prod.nameAr:prod.name):aboutLoc(h,"title");
 document.getElementById("aboutPopupDesc").textContent=aboutLoc(h,"desc");
 document.getElementById("aboutPopupPrice").textContent=price?("SAR "+Number(price).toLocaleString("en-US")):"";
 var link=document.getElementById("aboutPopupLink");
 link.textContent=t("aboutViewPiece");link.dataset.aboutProduct=h.productId||"";
 document.getElementById("aboutPopup").hidden=false;
}
document.addEventListener("click",function(e){
 var tab=e.target.closest?e.target.closest("[data-about-room]"):null;
 if(tab){aboutRoomIdx=+tab.dataset.aboutRoom;aboutHotspotIdx=-1;renderAboutRoom(true);scheduleAbout();return;}
 var hs=e.target.closest?e.target.closest("[data-about-hotspot]"):null;
 if(hs){openAboutHotspot(+hs.dataset.aboutHotspot);return;}
 var link=e.target.closest?e.target.closest("#aboutPopupLink"):null;
 if(link&&link.dataset.aboutProduct&&window.__aqiqOpenProductDetail){e.preventDefault();window.__aqiqOpenProductDetail(link.dataset.aboutProduct);}
});
(function(){
 var playAll=document.getElementById("aboutPlayAll");
 if(playAll)playAll.addEventListener("click",function(){if(aboutPlaying){aboutPlaying=false;}else{aboutPlaying=true;aboutRoomIdx=0;aboutHotspotIdx=-1;renderAboutRoom(true);}updateAboutPlayBtn();scheduleAbout();});
 var play=document.getElementById("aboutPlayBtn");
 if(play)play.addEventListener("click",function(){aboutPlaying=!aboutPlaying;updateAboutPlayBtn();scheduleAbout();});
 var close=document.getElementById("aboutPopupClose");
 if(close)close.addEventListener("click",function(){aboutHotspotIdx=-1;document.getElementById("aboutPopup").hidden=true;document.querySelectorAll("[data-about-hotspot]").forEach(function(b){b.classList.remove("active");});});
 var stage=document.getElementById("aboutStage"),tilt=document.getElementById("aboutTilt");
 if(stage&&tilt&&!REDUCED){
  stage.addEventListener("mousemove",function(e){var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform="rotateY("+(x*5)+"deg) rotateX("+(-y*4)+"deg)";});
  stage.addEventListener("mouseleave",function(){tilt.style.transform="";});
  stage.addEventListener("mouseenter",function(){clearInterval(aboutTimer);});
  stage.addEventListener("mouseleave",scheduleAbout);
 }
 var sec=document.getElementById("about");
 if(sec&&"IntersectionObserver" in window)new IntersectionObserver(function(en){aboutVisible=en[0].isIntersecting;if(aboutVisible)scheduleAbout();},{threshold:.12}).observe(sec);
 else aboutVisible=true;
 scheduleAbout();
})();
var aboutCounted=false;
function startAboutCounters(){
 var els=document.querySelectorAll(".about-count");if(!els.length)return;
 var run=function(){var fresh=document.querySelectorAll(".about-count");
  if(aboutCounted){fresh.forEach(function(el){el.textContent=+el.dataset.target||0;});return;}
  aboutCounted=true;
  fresh.forEach(function(el){var target=+el.dataset.target||0;
   el.textContent=target;});};
 var box=document.getElementById("aboutStats");
 var check=function(){if(!box)return;var r=box.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>0)run();};
 if(box&&"IntersectionObserver" in window)new IntersectionObserver(function(en,o){if(en[0].isIntersecting){run();o.disconnect();}},{threshold:.15}).observe(box);
 window.addEventListener("scroll",check,{passive:true});check();var _abIv=setInterval(function(){check();if(aboutCounted)clearInterval(_abIv);},600);/* keep checking until the stats have counted */
}
/* Dashboard About manager */
var aboutAdminRoom=0,aboutAdminImage=null,aboutAdminDraft=null;
/* switching tour room / moving / deleting must not wipe unsaved About edits */
function captureAboutDraft(){
 var ids=["abStats","abValues","abProcess","abTimeline","abTestimonials"];
 if(!document.getElementById("abStats"))return;
 var d={text:{}};
 ids.forEach(function(id){var el=document.getElementById(id);if(el)d[id]=el.value;});
 document.querySelectorAll("[data-about-text]").forEach(function(el){d.text[el.dataset.aboutText]=el.value;});
 aboutAdminDraft=d;
}
function draftVal(id,fallback){return aboutAdminDraft&&aboutAdminDraft[id]!==undefined?aboutAdminDraft[id]:fallback;}
function aboutLines(arr,fmt){return (arr||[]).map(fmt).join("\n");}
function renderAboutRoomPhotos(){
 var box=document.getElementById("aboutRoomPhotos");if(!box)return;
 box.innerHTML='<h4 class="dash-sec">'+esc(t("aboutRoomPhotosT"))+'</h4><p class="dash-sec-sub">'+esc(t("aboutRoomPhotosText"))+'</p><div class="home-media-grid">'+
 ABOUT.rooms.map(function(r,i){
  return '<div class="home-media-card" data-room-card="'+i+'"><img alt="" data-room-thumb="'+i+'"><strong>'+esc(LANG==="ar"&&r.nameAr?r.nameAr:r.name)+'</strong>'+
  '<label class="ctrl-btn home-media-upload">'+esc(t("aboutChangePhoto"))+'<input type="file" accept="image/*,.heic,.heif" hidden data-room-file="'+i+'" aria-label="'+esc(t("aboutChangePhoto"))+" "+esc(r.name)+'"></label>'+
  '<span class="hm-status" data-room-status="'+i+'" role="status"></span></div>';
 }).join("")+'</div>';
 ABOUT.rooms.forEach(function(r,i){
  var img=box.querySelector('[data-room-thumb="'+i+'"]');
  if(img){if(r.image&&typeof r.image==="object")setImgFromMeta(img,r.image);else img.src=aboutImgSrc(r.image||"");}
 });
 box.querySelectorAll("[data-room-file]").forEach(function(inp){
  inp.addEventListener("change",function(){
   var f=inp.files&&inp.files[0];inp.value="";if(!f)return;
   var i=+inp.dataset.roomFile,room=ABOUT.rooms[i];if(!room)return;
   var st=box.querySelector('[data-room-status="'+i+'"]');if(st)st.textContent="Uploading "+f.name+" …";
   storeAboutImage(f).then(function(meta){
    captureAboutDraft();
    var old=room.image;room.image=meta;
    if(old&&typeof old==="object"&&old.key&&old.key!==meta.key)deleteModelFile(old);
    if(!saveAbout()){room.image=old;throw new Error(t("errStorage"));}
    aboutAdminRoom=i;aboutAdminImage=null;
    renderAbout();renderAboutAdmin();
    var st2=document.querySelector('[data-room-status="'+i+'"]');
    var msg="✓ "+room.name+" "+t("aboutPhotoUpdated");
    if(st2)st2.textContent=msg;toast(msg);
   }).catch(function(e){var st3=box.querySelector('[data-room-status="'+i+'"]');if(st3)st3.textContent=e.message||"Upload failed — try a JPG/PNG photo.";});
  });
 });
}
function renderAboutAdmin(){
 var box=document.getElementById("aboutAdminForm");if(!box)return;
 renderAboutRoomPhotos();
 var room=ABOUT.rooms[Math.min(aboutAdminRoom,ABOUT.rooms.length-1)]||ABOUT.rooms[0];
 box.innerHTML='<h4 class="dash-sec">'+esc(t("aboutTextField"))+'</h4><div class="add-grid">'+
  ABOUT_TEXT_KEYS.map(function(f){var val=(aboutAdminDraft&&aboutAdminDraft.text[f[0]]!==undefined)?aboutAdminDraft.text[f[0]]:((SITE_TEXT.en&&SITE_TEXT.en[f[0]])||I18N.en[f[0]]||"");var lab=t(f[1]);return '<label class="field'+(f[2]?" wide":"")+'"><span>'+esc(lab)+'</span>'+(f[2]?'<textarea rows="2" data-about-text="'+f[0]+'" aria-label="'+esc(lab)+'">'+esc(val)+'</textarea>':'<input data-about-text="'+f[0]+'" aria-label="'+esc(lab)+'" value="'+esc(val)+'">')+'</label>';}).join("")+
  '</div><div class="add-grid">'+
  '<label class="field wide"><span>'+esc(t("aboutStatsField"))+'</span><textarea id="abStats" rows="4">'+esc(draftVal("abStats",aboutLines(ABOUT.stats,function(s){return s.value+" | "+(s.suffix||"")+" | "+s.label;})))+'</textarea></label>'+
  '<label class="field wide"><span>'+esc(t("aboutValuesField"))+'</span><textarea id="abValues" rows="5">'+esc(draftVal("abValues",aboutLines(ABOUT.values,function(v){return v.title+" | "+v.text;})))+'</textarea></label>'+
  '<label class="field wide"><span>'+esc(t("aboutProcessField"))+'</span><textarea id="abProcess" rows="5">'+esc(draftVal("abProcess",aboutLines(ABOUT.process,function(v){return v.title+" | "+v.text;})))+'</textarea></label>'+
  '<label class="field wide"><span>'+esc(t("aboutTimelineField"))+'</span><textarea id="abTimeline" rows="6">'+esc(draftVal("abTimeline",aboutLines(ABOUT.timeline,function(v){return v.title+" | "+v.text;})))+'</textarea></label>'+
  '<label class="field"><span>'+esc(t("aboutRoomSelect"))+'</span><select id="abRoomSelect">'+ABOUT.rooms.map(function(r,i){return '<option value="'+i+'"'+(i===aboutAdminRoom?" selected":"")+'>'+esc(r.name)+'</option>';}).join("")+'</select></label>'+
  '<label class="field"><span>'+esc(t("aboutRoomName"))+'</span><input id="abRoomName" value="'+esc(room.name)+'"></label>'+
  '<label class="field wide"><span>'+esc(t("aboutRoomDesc"))+'</span><textarea id="abRoomDesc" rows="2">'+esc(room.desc)+'</textarea></label>'+
  '<div class="field wide"><span>'+esc(t("aboutRoomImage"))+'</span><img class="about-admin-room-img" id="abRoomImg" src="'+esc(aboutImgSrc(typeof (aboutAdminImage||room.image)==="string"?(aboutAdminImage||room.image):""))+'" alt="">'+
  '<label class="upload-box" for="abRoomFile"><strong>'+esc(t("aboutRoomUpload"))+'</strong></label><input class="sr-file" id="abRoomFile" type="file" accept="image/*" aria-label="Upload room image">'+
  '<button class="ctrl-btn" type="button" id="abRoomResetImg">'+esc(t("aboutRoomResetImg"))+'</button>'+
  '<span class="row-actions"><button class="ctrl-btn" type="button" id="abRoomUp" aria-label="'+esc(t("aboutRoomUp"))+'"'+(aboutAdminRoom===0?" disabled":"")+'>↑ '+esc(t("aboutRoomUp"))+'</button>'+
  '<button class="ctrl-btn" type="button" id="abRoomDown" aria-label="'+esc(t("aboutRoomDown"))+'"'+(aboutAdminRoom>=ABOUT.rooms.length-1?" disabled":"")+'>↓ '+esc(t("aboutRoomDown"))+'</button>'+
  '<button class="del-btn" type="button" id="abRoomDelete">'+esc(t("aboutRoomDelete"))+'</button></span>'+
  '<label class="upload-box" for="abRoomFiles"><strong>'+esc(t("aboutRoomAddMany"))+'</strong></label><input class="sr-file" id="abRoomFiles" type="file" accept="image/*,.heic,.heif" multiple aria-label="Add tour photos">'+
  '<p class="hm-status" id="abRoomStatus" role="status"></p></div>'+
  '<label class="field wide"><span>'+esc(t("aboutHotspotsField"))+'</span><textarea id="abHotspots" rows="4">'+esc(aboutLines(room.hotspots,function(h){return h.x+", "+h.y+" | "+h.title+" | "+h.desc+" | "+(h.price||"")+" | "+(h.productId||"");}))+'</textarea></label>'+
  '</div><div class="form-btns"><button class="btn btn-gold" type="submit" id="abSave">'+esc(t("aboutSave"))+'</button>'+
  '<button class="ctrl-btn" type="button" id="abRestore">'+esc(t("aboutRestore"))+'</button></div>'+
  '<p class="form-err" id="abErr" role="alert"></p>';
 var sel=document.getElementById("abRoomSelect");
 sel.addEventListener("change",function(){captureAboutDraft();aboutAdminRoom=+sel.value;aboutAdminImage=null;renderAboutAdmin();});
 var thumb=document.getElementById("abRoomImg");
 if(thumb&&(aboutAdminImage||room.image)&&typeof (aboutAdminImage||room.image)==="object")setImgFromMeta(thumb,aboutAdminImage||room.image);
 var file=document.getElementById("abRoomFile");
 file.addEventListener("change",function(){var f=file.files&&file.files[0];file.value="";if(!f)return;
  var st=document.getElementById("abRoomStatus");if(st)st.textContent="Uploading "+f.name+" …";
  storeAboutImage(f).then(function(meta){aboutAdminImage=meta;setImgFromMeta(document.getElementById("abRoomImg"),meta);
   var st2=document.getElementById("abRoomStatus");if(st2)st2.textContent=f.name+" ready ✓ — tap Save About Us to apply.";})
  .catch(function(e){document.getElementById("abErr").textContent=e.message;});});
 document.getElementById("abRoomResetImg").addEventListener("click",function(){
  var defRoom=DEFAULT_ABOUT.rooms.filter(function(r){return r.id===room.id;})[0];
  var def=(defRoom||{}).image||"i3";aboutAdminImage=def;setImgFromMeta(document.getElementById("abRoomImg"),def);});
 var many=document.getElementById("abRoomFiles");
 many.addEventListener("change",function(){
  var files=Array.prototype.slice.call(many.files||[]);many.value="";if(!files.length)return;
  var st=document.getElementById("abRoomStatus"),total=files.length,ok=0,fails=[],firstNew=ABOUT.rooms.length;
  var chain=Promise.resolve();
  files.forEach(function(f,i){chain=chain.then(function(){
   if(st)st.textContent="Uploading "+(i+1)+" of "+total+": "+f.name+" …";
   return storeAboutImage(f).then(function(meta){
    var nm=f.name.replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").trim();
    nm=nm?nm.charAt(0).toUpperCase()+nm.slice(1):"New Room";
    var nr={id:"room-"+Date.now()+"-"+i,name:nm,nameAr:"",desc:"",descAr:"",image:meta,hotspots:[]};
    ABOUT.rooms.push(nr);ok++;
    return translateEnAr(nm).then(function(ar){if(ar)nr.nameAr=ar;}).catch(function(){});
   }).catch(function(e){fails.push(e&&e.message?e.message:String(e));});
  });});
  chain.then(function(){
   captureAboutDraft();
   if(ok&&!saveAbout()){document.getElementById("abErr").textContent=t("errStorage");return;}
   if(ok)aboutAdminRoom=firstNew;
   renderAbout();renderAboutAdmin();
   var msg=ok+" of "+total+" "+t("aboutRoomsAdded")+(fails.length?" — "+fails.join(" "):"");
   var st2=document.getElementById("abRoomStatus");if(st2)st2.textContent=msg;
   toast(ok?("✓ "+msg):msg);
  });
 });
 function moveRoom(dir){var j=aboutAdminRoom+dir;if(j<0||j>=ABOUT.rooms.length)return;captureAboutDraft();
  var tmp=ABOUT.rooms[aboutAdminRoom];ABOUT.rooms[aboutAdminRoom]=ABOUT.rooms[j];ABOUT.rooms[j]=tmp;
  aboutAdminRoom=j;aboutAdminImage=null;
  if(!saveAbout()){document.getElementById("abErr").textContent=t("errStorage");return;}
  renderAbout();renderAboutAdmin();toast(t("aboutSaved"));}
 document.getElementById("abRoomUp").addEventListener("click",function(){moveRoom(-1);});
 document.getElementById("abRoomDown").addEventListener("click",function(){moveRoom(1);});
 document.getElementById("abRoomDelete").addEventListener("click",function(){
  if(ABOUT.rooms.length<=1){document.getElementById("abErr").textContent=t("aboutErr");return;}
  if(!this.dataset.armed){this.dataset.armed="1";this.textContent=t("aboutRoomDeleteConfirm");return;}
  captureAboutDraft();
  var gone=ABOUT.rooms.splice(aboutAdminRoom,1)[0];
  if(gone&&gone.image&&typeof gone.image==="object")deleteModelFile(gone.image);
  aboutAdminRoom=Math.max(0,Math.min(aboutAdminRoom,ABOUT.rooms.length-1));aboutAdminImage=null;
  if(!saveAbout()){document.getElementById("abErr").textContent=t("errStorage");return;}
  renderAbout();renderAboutAdmin();toast(t("aboutRoomDeleted"));});
 document.getElementById("abRestore").addEventListener("click",function(){
  (ABOUT.rooms||[]).forEach(function(r){if(r.image&&typeof r.image==="object")deleteModelFile(r.image);});
  ABOUT=JSON.parse(JSON.stringify(DEFAULT_ABOUT));aboutAdminImage=null;aboutAdminRoom=0;aboutAdminDraft=null;
  ABOUT_TEXT_KEYS.forEach(function(f){if(SITE_TEXT.en)delete SITE_TEXT.en[f[0]];if(SITE_TEXT.ar)delete SITE_TEXT.ar[f[0]];});
  try{localStorage.setItem("aqiq-site-text-v1",JSON.stringify(SITE_TEXT));}catch(e){}
  ["aboutOpener","aboutHeritage","aboutVision"].forEach(function(k){
   try{var ov=JSON.parse(localStorage.getItem("aqiq-home-images-v1")||"{}");
    if(ov[k]&&typeof ov[k]==="object"&&ov[k].key)deleteModelFile(ov[k]);
    delete ov[k];localStorage.setItem("aqiq-home-images-v1",JSON.stringify(ov));}catch(e){}
   try{var mm=JSON.parse(localStorage.getItem("aqiq-home-media-multi-v1")||"{}");
    ((mm[k]||{}).items||[]).forEach(function(v){if(v&&typeof v==="object"&&v.key)deleteModelFile(v);});
    delete mm[k];localStorage.setItem("aqiq-home-media-multi-v1",JSON.stringify(mm));}catch(e){}
  });
  saveAbout();applyLang(LANG,false);
  if(window.__aqiqApplyHomeMedia)window.__aqiqApplyHomeMedia();
  if(window.__aqiqRenderHomeMediaAdmin)window.__aqiqRenderHomeMediaAdmin();
  if(window.__aqiqHomeMediaMulti){window.__aqiqHomeMediaMulti.apply();if(window.__aqiqHomeMediaMulti.renderDash)window.__aqiqHomeMediaMulti.renderDash();}
  toast(t("aboutSaved"));});
}
function parseAboutPairs(txt,old){
 return txt.split("\n").map(function(line){return line.trim();}).filter(Boolean).map(function(line,i){
  var parts=line.split("|").map(function(s){return s.trim();});
  var prev=(old||[])[i]||{};
  var same=prev.title===parts[0]&&prev.text===(parts[1]||"");
  return {title:parts[0]||"",titleAr:same?(prev.titleAr||""):"",text:parts[1]||"",textAr:same?(prev.textAr||""):""};
 });
}
(function(){
 var form=document.getElementById("aboutAdminForm");if(!form)return;
 form.addEventListener("submit",async function(e){
  e.preventDefault();
  var err=document.getElementById("abErr");err.textContent="";
  var stats=document.getElementById("abStats").value.split("\n").map(function(l){return l.trim();}).filter(Boolean).map(function(l,i){
   var p=l.split("|").map(function(s){return s.trim();});var prev=ABOUT.stats[i]||{};
   return {value:parseFloat(p[0])||0,suffix:p[1]||"",label:p[2]||"",labelAr:prev.label===p[2]?(prev.labelAr||""):""};});
  var values=parseAboutPairs(document.getElementById("abValues").value,ABOUT.values);
  var process=parseAboutPairs(document.getElementById("abProcess").value,ABOUT.process);
  var timeline=parseAboutPairs(document.getElementById("abTimeline").value,ABOUT.timeline);
  var testimonials=(document.getElementById("abTestimonials")?document.getElementById("abTestimonials").value:"").split("\n").map(function(l){return l.trim();}).filter(Boolean).map(function(l,i){
   var p=l.split("|").map(function(x){return x.trim();});var prev=(ABOUT.testimonials||[])[i]||{};
   var same=prev.quote===p[0]&&prev.role===(p[1]||"");
   return {quote:p[0]||"",quoteAr:same?(prev.quoteAr||""):"",role:p[1]||"",roleAr:same?(prev.roleAr||""):""};});
  var textJobs=[];
  document.querySelectorAll("[data-about-text]").forEach(function(el){
   var key=el.dataset.aboutText,val=el.value.trim();
   var prevEn=(SITE_TEXT.en&&SITE_TEXT.en[key])||I18N.en[key]||"";
   if(val&&val!==I18N.en[key])SITE_TEXT.en[key]=val;else delete SITE_TEXT.en[key];
   if(val&&val!==prevEn){delete SITE_TEXT.ar[key];
    textJobs.push(translateEnAr(val.replace(/<[^>]+>/g," ")).then(function(ar){if(ar&&ar!==val)SITE_TEXT.ar[key]=ar;}).catch(function(){}));}
  });
  if(!stats.length||!values.length||!ABOUT.rooms.length){err.textContent=t("aboutErr");return;}
  var room=ABOUT.rooms[aboutAdminRoom];
  var name=document.getElementById("abRoomName").value.trim(),desc=document.getElementById("abRoomDesc").value.trim();
  var hotspots=document.getElementById("abHotspots").value.split("\n").map(function(l){return l.trim();}).filter(Boolean).map(function(l,i){
   var p=l.split("|").map(function(s){return s.trim();});var xy=(p[0]||"").split(",");var prev=(room.hotspots||[])[i]||{};
   var same=prev.title===p[1]&&prev.desc===(p[2]||"");
   return {x:parseFloat(xy[0])||50,y:parseFloat(xy[1])||50,title:p[1]||"",titleAr:same?(prev.titleAr||""):"",desc:p[2]||"",descAr:same?(prev.descAr||""):"",price:parseFloat(p[3])||0,productId:p[4]||""};});
  ABOUT.stats=stats;ABOUT.values=values;ABOUT.process=process;ABOUT.timeline=timeline;if(testimonials.length)ABOUT.testimonials=testimonials;
  if(name&&name!==room.name){room.name=name;room.nameAr="";}
  if(desc!==room.desc){room.desc=desc;room.descAr="";}
  room.hotspots=hotspots;
  if(aboutAdminImage){if(room.image&&typeof room.image==="object"&&room.image.key!==(aboutAdminImage.key||""))deleteModelFile(room.image);room.image=aboutAdminImage;}
  /* auto-Arabic for anything new/changed */
  var jobs=[];
  function need(en,get,set){if(en&&!get())jobs.push(translateEnAr(en).then(function(ar){if(ar)set(ar);}));}
  ABOUT.stats.forEach(function(s){need(s.label,function(){return s.labelAr;},function(v){s.labelAr=v;});});
  [ABOUT.values,ABOUT.process,ABOUT.timeline].forEach(function(arr){arr.forEach(function(v){need(v.title,function(){return v.titleAr;},function(x){v.titleAr=x;});need(v.text,function(){return v.textAr;},function(x){v.textAr=x;});});});
  (ABOUT.testimonials||[]).forEach(function(v){need(v.quote,function(){return v.quoteAr;},function(x){v.quoteAr=x;});need(v.role,function(){return v.roleAr;},function(x){v.roleAr=x;});});
  textJobs.forEach(function(j){jobs.push(j);});
  need(room.name,function(){return room.nameAr;},function(v){room.nameAr=v;});
  need(room.desc,function(){return room.descAr;},function(v){room.descAr=v;});
  room.hotspots.forEach(function(h){need(h.title,function(){return h.titleAr;},function(v){h.titleAr=v;});need(h.desc,function(){return h.descAr;},function(v){h.descAr=v;});});
  try{await Promise.all(jobs);}catch(_){}
  if(!saveAbout()){err.textContent=t("errStorage");return;}
  try{localStorage.setItem("aqiq-site-text-v1",JSON.stringify(SITE_TEXT));}catch(e){err.textContent=t("errStorage");return;}
  aboutAdminImage=null;aboutAdminDraft=null;aboutCounted=false;applyLang(LANG,false);toast(t("aboutSaved"));
 });
})();
renderAbout();renderAboutAdmin();migrateAboutRoomImages();

Object.assign(I18N.en,{"tfAboutEyebrow":"About — small line","tfAboutTitle":"About — heading","tfAboutIntro":"About — intro","tfAboutHeritageTitle":"About — heritage heading","tfAboutHeritageP1":"About — heritage paragraph 1","tfAboutHeritageP2":"About — heritage paragraph 2","tfAboutHeritageP3":"About — heritage paragraph 3","tfAboutVisionP":"About — vision text","tfAboutMissionP":"About — mission text","tfAboutCtaTitle":"About — CTA heading","tfAboutCtaText":"About — CTA text"});
Object.assign(I18N.ar,{"tfAboutEyebrow":"من نحن — سطر صغير","tfAboutTitle":"من نحن — العنوان","tfAboutIntro":"من نحن — المقدمة","tfAboutHeritageTitle":"من نحن — عنوان الإرث","tfAboutHeritageP1":"من نحن — فقرة الإرث ١","tfAboutHeritageP2":"من نحن — فقرة الإرث ٢","tfAboutHeritageP3":"من نحن — فقرة الإرث ٣","tfAboutVisionP":"من نحن — نص الرؤية","tfAboutMissionP":"من نحن — نص الرسالة","tfAboutCtaTitle":"من نحن — عنوان الدعوة","tfAboutCtaText":"من نحن — نص الدعوة"});


/* ---------- Cinematic 3D-tour presentation: bottom room tabs, Play All, furniture hotspots ---------- */
Object.assign(I18N.en,{"playAll":"▶ Play all","pauseAll":"❚❚ Pause","tourRoomsLabel":"Tour rooms"});
Object.assign(I18N.ar,{"playAll":"▶ تشغيل الكل","pauseAll":"❚❚ إيقاف","tourRoomsLabel":"غرف الجولة"});
var TOUR_HOTSPOTS={
 "tour-arrival":[{x:34,y:64,productId:"modular-sofa-set",desc:"Modular seating for the open-plan arrival space.",descAr:"مقاعد معيارية لمساحة الوصول المفتوحة."},{x:66,y:56,productId:"chaise-lounge-sofa",desc:"A sculpted chaise by the glass.",descAr:"كرسي استرخاء منحوت بجانب الزجاج."}],
 "tour-entrance":[{x:42,y:60,productId:"sideboard-buffet-cabinet",desc:"Console storage for a composed entrance.",descAr:"وحدة تخزين لمدخل متناسق."},{x:68,y:50,productId:"modular-bookshelf",desc:"Shelving that frames the threshold.",descAr:"رفوف تؤطر المدخل."}],
 "tour-living":[{x:40,y:62,productId:"modular-sofa-set",desc:"Deep modular seats around honest timber.",descAr:"مقاعد معيارية عميقة حول خشب أصيل."},{x:70,y:52,productId:"luxury-velvet-sofa",desc:"Velvet upholstery, brushed-gold light.",descAr:"تنجيد مخملي وضوء ذهبي."}],
 "tour-lounge":[{x:46,y:60,productId:"chaise-lounge-sofa",desc:"One chair, one lamp, nowhere else to be.",descAr:"كرسي واحد ومصباح واحد ولا مكان آخر."},{x:72,y:54,productId:"convertible-sleeper-sofa",desc:"Lounge by day, guest bed by night.",descAr:"استراحة نهاراً وسرير ضيوف ليلاً."}],
 "tour-dining":[{x:46,y:60,productId:"extendable-dining-table",desc:"Extends in seconds when family grows.",descAr:"تتمدد في ثوانٍ عندما تكبر العائلة."},{x:70,y:48,productId:"upholstered-dining-chairs",desc:"Upholstered chairs for long dinners.",descAr:"كراسٍ منجدة لعشاء طويل."}],
 "tour-kitchen":[{x:50,y:62,productId:"kitchen-island",desc:"Storage and seating in one island.",descAr:"تخزين ومقاعد في جزيرة واحدة."},{x:74,y:50,productId:"modern-bar-stools",desc:"Counter stools with a tailored profile.",descAr:"كراسي بار بتصميم أنيق."}],
 "tour-bedroom":[{x:50,y:64,productId:"queen-upholstered-bed",desc:"Upholstered calm in softened light.",descAr:"هدوء منجد في ضوء مخفف."},{x:76,y:54,productId:"versatile-daybed",desc:"Sofa by day, guest bed by night.",descAr:"كنبة نهاراً وسرير ضيوف ليلاً."}],
 "tour-master":[{x:50,y:64,productId:"king-size-platform-bed",desc:"The master suite centrepiece.",descAr:"القطعة المركزية في الجناح الرئيسي."},{x:74,y:52,productId:"luxury-canopy-bed",desc:"Canopy drama, hotel calm.",descAr:"فخامة المظلة وهدوء الفنادق."}],
 "tour-finale":[{x:42,y:58,productId:"classic-sofa",desc:"Every room, distilled into pieces for home.",descAr:"كل غرفة مختصرة في قطع لمنزلك."},{x:68,y:52,productId:"executive-desk",desc:"Work pieces from the collection.",descAr:"قطع عمل من المجموعة."}]
};
(function(){
 if(DASH_PAGE)return;
 var stage=document.getElementById("heroStage");if(!stage)return;
 var bar=document.createElement("div");bar.className="tour-tabbar";bar.id="tourTabbar";
 bar.innerHTML='<button class="tour-playall" type="button" id="tourPlayAll">'+esc(t("playAll"))+'</button><div class="tour-tabs" id="tourTabs" role="tablist" aria-label="'+esc(t("tourRoomsLabel"))+'"></div>';
 stage.appendChild(bar);
 var hs=document.createElement("div");hs.className="tour-hotspots";hs.id="tourHotspots";stage.appendChild(hs);
 var pop=document.createElement("div");pop.className="about-popup tour-popup";pop.id="tourPopup";pop.hidden=true;
 pop.innerHTML='<button class="x about-popup-x" type="button" id="tourPopupClose" aria-label="Close">✕</button><p class="eyebrow">'+esc(t("aboutPiece"))+'</p><h4 id="tourPopupTitle"></h4><p id="tourPopupDesc"></p><p class="about-popup-price" id="tourPopupPrice"></p><a class="btn btn-gold about-popup-btn" href="#collection" id="tourPopupLink">'+esc(t("aboutViewPiece"))+'</a>';
 stage.appendChild(pop);
 var lastIdx=-1,lastLang="";
 function renderTabs(){
  var slides=tourSlides(),tabs=document.getElementById("tourTabs");
  tabs.innerHTML=slides.map(function(s,i){return '<button class="tour-tab'+(i===slideIdx?" active":"")+'" type="button" role="tab" aria-selected="'+(i===slideIdx)+'" data-tour-tab="'+i+'">'+esc(tourRoom(s))+'</button>';}).join("");
  var active=tabs.querySelector(".tour-tab.active");
  if(active)active.scrollIntoView({block:"nearest",inline:"center",behavior:REDUCED?"auto":"smooth"});
 }
 function renderHotspots(){
  var slides=tourSlides(),s=slides[slideIdx];if(!s)return;
  var list=TOUR_HOTSPOTS[s.id]||[];
  hs.innerHTML=list.map(function(h,i){
   var prod=PRODUCTS.filter(function(p){return p.id===h.productId;})[0];
   var name=prod?(LANG==="ar"&&prod.nameAr?prod.nameAr:prod.name):h.productId;
   return '<button class="about-hotspot tour-hotspot" type="button" style="left:'+h.x+'%;top:'+h.y+'%" data-tour-hotspot="'+i+'" aria-label="'+esc(name)+'"></button>';
  }).join("");
 }
 function sync(){
  if(slideIdx!==lastIdx||LANG!==lastLang){lastIdx=slideIdx;lastLang=LANG;renderTabs();renderHotspots();
   document.getElementById("tourPopup").hidden=true;
   var pa=document.getElementById("tourPlayAll");if(pa)pa.textContent=t(slidePauses.user?"playAll":"pauseAll");}
  var near=Math.abs(tourPos-slideIdx)<.18;
  hs.classList.toggle("show",near);
 }
 bar.addEventListener("click",function(e){
  var tab=e.target.closest?e.target.closest("[data-tour-tab]"):null;
  if(tab){goSlide(+tab.dataset.tourTab);return;}
  if(e.target.closest&&e.target.closest("#tourPlayAll")){
   if(slidePauses.user){setSlidePause("user",false);goSlide(0);}
   else setSlidePause("user",true);
   lastIdx=-1;sync();
  }
 });
 hs.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest("[data-tour-hotspot]"):null;if(!b)return;
  var s=tourSlides()[slideIdx],h=(TOUR_HOTSPOTS[s.id]||[])[+b.dataset.tourHotspot];if(!h)return;
  var prod=PRODUCTS.filter(function(p){return p.id===h.productId;})[0];
  document.getElementById("tourPopupTitle").textContent=prod?(LANG==="ar"&&prod.nameAr?prod.nameAr:prod.name):"";
  document.getElementById("tourPopupDesc").textContent=LANG==="ar"&&h.descAr?h.descAr:h.desc;
  document.getElementById("tourPopupPrice").textContent=prod?("SAR "+Number(prod.price).toLocaleString("en-US")):"";
  var link=document.getElementById("tourPopupLink");link.textContent=t("aboutViewPiece");link.dataset.aboutProduct=h.productId;
  document.getElementById("tourPopup").hidden=false;
  setSlidePause("hotspot",true);
 });
 document.getElementById("tourPopupClose").addEventListener("click",function(){
  document.getElementById("tourPopup").hidden=true;setSlidePause("hotspot",false);});
 document.getElementById("tourPopupLink").addEventListener("click",function(e){
  if(this.dataset.aboutProduct&&window.__aqiqOpenProductDetail){e.preventDefault();window.__aqiqOpenProductDetail(this.dataset.aboutProduct);}});
 renderTabs();renderHotspots();sync();
 setInterval(sync,350);
})();

/* ---------- Saudi Vision 2030 section ---------- */
Object.assign(I18N.en,{"navVision": "Vision 2030", "visionEyebrow": "Saudi Vision 2030", "visionTitle": "Designing for <em>Saudi Arabia's future</em>", "visionIntro": "AQIQ designs in step with Saudi Vision 2030 — spaces that celebrate Saudi culture, support a thriving economy and build an ambitious nation, one room at a time.", "visionP1T": "Vibrant Society", "visionP1P": "Creating living spaces that celebrate Saudi culture while embracing modern aesthetics, fostering community, and enhancing quality of life through thoughtful design.", "visionP2T": "Thriving Economy", "visionP2P": "Designing commercial and residential spaces that support economic growth, innovation, and sustainability while incorporating local materials and craftsmanship.", "visionP3T": "Ambitious Nation", "visionP3P": "Developing forward-thinking interior solutions that reflect Saudi Arabia's global aspirations while preserving cultural identity and heritage in every detail.", "visionAlignEyebrow": "Our Alignment", "visionAlignTitle": "Our design alignment with <em>Vision 2030</em>", "visionAlignText": "Five commitments shape every AQIQ project — from the first sketch to the final cushion.", "visionA1T": "Sustainable Cities", "visionA1P": "Eco-friendly materials & energy-efficient designs", "visionA2T": "Cultural Heritage", "visionA2P": "Modern interpretations of traditional elements", "visionA3T": "Innovation", "visionA3P": "Smart home integration & cutting-edge solutions", "visionA4T": "Community", "visionA4P": "Spaces that foster connection & wellbeing", "visionA5T": "Sustainability", "visionA5P": "Environmentally conscious design choices", "visionCtaEyebrow": "Made in Saudi Arabia", "visionCtaTitle": "Designing for Saudi Arabia's <em>future</em>", "visionCtaText": "Let us help you create spaces that not only reflect your personal style but also contribute to the realization of Saudi Vision 2030 through innovative, culturally rich, and sustainable interior design.", "visionCtaBtn": "Start a Project", "tfVisionEyebrow": "Vision 2030 — small line", "tfVisionTitle": "Vision 2030 heading", "tfVisionIntro": "Vision 2030 — description", "tfVisionP1T": "Vision pillar 1 title", "tfVisionP1P": "Vision pillar 1 text", "tfVisionP2T": "Vision pillar 2 title", "tfVisionP2P": "Vision pillar 2 text", "tfVisionP3T": "Vision pillar 3 title", "tfVisionP3P": "Vision pillar 3 text", "tfVisionAlignTitle": "Vision alignment heading", "tfVisionCtaTitle": "Vision CTA heading", "tfVisionCtaText": "Vision CTA text"});
Object.assign(I18N.ar,{"navVision": "رؤية 2030", "visionEyebrow": "رؤية السعودية 2030", "visionTitle": "نصمم من أجل <em>مستقبل السعودية</em>", "visionIntro": "تصمم عقيق بما يتماشى مع رؤية السعودية 2030 — مساحات تحتفي بالثقافة السعودية، وتدعم اقتصاداً مزدهراً، وتبني وطناً طموحاً، غرفةً بعد غرفة.", "visionP1T": "مجتمع حيوي", "visionP1P": "نبتكر مساحات معيشة تحتفي بالثقافة السعودية وتحتضن الجماليات العصرية، وتعزز روح المجتمع وترتقي بجودة الحياة عبر تصميم مدروس.", "visionP2T": "اقتصاد مزدهر", "visionP2P": "نصمم مساحات تجارية وسكنية تدعم النمو الاقتصادي والابتكار والاستدامة، مع توظيف الخامات والحرفية المحلية.", "visionP3T": "وطن طموح", "visionP3P": "نطوّر حلولاً داخلية مستقبلية تعكس طموحات المملكة العالمية مع الحفاظ على الهوية الثقافية والتراث في كل تفصيلة.", "visionAlignEyebrow": "توافقنا مع الرؤية", "visionAlignTitle": "توافق تصاميمنا مع <em>رؤية 2030</em>", "visionAlignText": "خمسة التزامات تشكّل كل مشروع في عقيق — من أول رسم إلى آخر وسادة.", "visionA1T": "مدن مستدامة", "visionA1P": "خامات صديقة للبيئة وتصاميم موفرة للطاقة", "visionA2T": "التراث الثقافي", "visionA2P": "تفسيرات عصرية للعناصر التقليدية", "visionA3T": "الابتكار", "visionA3P": "تكامل المنزل الذكي وحلول متطورة", "visionA4T": "المجتمع", "visionA4P": "مساحات تعزز التواصل والرفاهية", "visionA5T": "الاستدامة", "visionA5P": "خيارات تصميم واعية بالبيئة", "visionCtaEyebrow": "صُنع في السعودية", "visionCtaTitle": "نصمم من أجل <em>مستقبل السعودية</em>", "visionCtaText": "دعنا نساعدك على ابتكار مساحات لا تعكس ذوقك الشخصي فحسب، بل تسهم أيضاً في تحقيق رؤية السعودية 2030 عبر تصميم داخلي مبتكر وغني بالثقافة ومستدام.", "visionCtaBtn": "ابدأ مشروعك", "tfVisionEyebrow": "رؤية 2030 — السطر الصغير", "tfVisionTitle": "عنوان رؤية 2030", "tfVisionIntro": "رؤية 2030 — الوصف", "tfVisionP1T": "عنوان الركيزة الأولى", "tfVisionP1P": "نص الركيزة الأولى", "tfVisionP2T": "عنوان الركيزة الثانية", "tfVisionP2P": "نص الركيزة الثانية", "tfVisionP3T": "عنوان الركيزة الثالثة", "tfVisionP3P": "نص الركيزة الثالثة", "tfVisionAlignTitle": "عنوان التوافق مع الرؤية", "tfVisionCtaTitle": "عنوان الدعوة الختامية", "tfVisionCtaText": "نص الدعوة الختامية"});

/* ---------- Website text editor + contact settings ---------- */
var TEXT_FIELDS=[
 ["topbar","tfTopbar",1],["heroEyebrow","tfHeroEyebrow",0],["heroLine1","tfHeroLine1",0],["heroLine2","tfHeroLine2",0],
 ["heroLede","tfHeroLede",1],["explore","tfExplore",0],["viewDesigns","tfViewDesigns",0],
 ["colEyebrow","tfColEyebrow",0],["colTitle","tfColTitle",1],["colText","tfColText",1],
 ["designsEyebrow","tfDesignsEyebrow",0],["designsTitle","tfDesignsTitle",1],["designsText","tfDesignsText",1],["portfolioEyebrow","tfPortfolioEyebrow",0],["portfolioTitle","tfPortfolioTitle",1],["portfolioText","tfPortfolioText",1],
 ["aboutEyebrow","tfAboutEyebrow",0],["aboutTitle","tfAboutTitle",1],["aboutIntro","tfAboutIntro",1],["aboutHeritageEyebrow","tfAboutHeritageEyebrow",0],["aboutHeritageTitle","tfAboutHeritageTitle",1],["aboutHeritageP1","tfAboutHeritageP1",1],["aboutHeritageP2","tfAboutHeritageP2",1],["aboutHeritageP3","tfAboutHeritageP3",1],["aboutYearsExp","tfAboutYearsExp",0],["aboutCtaBtn","tfAboutCtaBtn",0],["aboutPortfolioBtn","tfAboutPortfolioBtn",0],["aboutHomeEyebrow","tfAboutHomeEyebrow",0],["aboutHomeTitle","tfAboutHomeTitle",1],["aboutHomeText","tfAboutHomeText",1],["aboutHomeHint","tfAboutHomeHint",1],["aboutValuesEyebrow","tfAboutValuesEyebrow",0],["aboutValuesTitle","tfAboutValuesTitle",1],["aboutValuesText","tfAboutValuesText",1],["aboutVisionT","tfAboutVisionT",0],["aboutVisionP","tfAboutVisionP",1],["aboutMissionT","tfAboutMissionT",0],["aboutMissionP","tfAboutMissionP",1],["aboutProcessEyebrow","tfAboutProcessEyebrow",0],["aboutProcessTitle","tfAboutProcessTitle",1],["aboutJourneyEyebrow","tfAboutJourneyEyebrow",0],["aboutJourneyTitle","tfAboutJourneyTitle",1],["aboutJourneyText","tfAboutJourneyText",1],["aboutQuotesEyebrow","tfAboutQuotesEyebrow",0],["aboutCtaEyebrow","tfAboutCtaEyebrow",0],["aboutCtaTitle","tfAboutCtaTitle",1],
 ["svcEyebrow","tfSvcEyebrow",0],["svcTitle","tfSvcTitle",1],["svcText","tfSvcText",1],
 
 ["visionEyebrow","tfVisionEyebrow",0],["visionTitle","tfVisionTitle",1],["visionIntro","tfVisionIntro",1],
 ["visionP1T","tfVisionP1T",0],["visionP1P","tfVisionP1P",1],["visionP2T","tfVisionP2T",0],["visionP2P","tfVisionP2P",1],
 ["visionP3T","tfVisionP3T",0],["visionP3P","tfVisionP3P",1],["visionAlignTitle","tfVisionAlignTitle",1],
 ["visionCtaTitle","tfVisionCtaTitle",1],["visionCtaText","tfVisionCtaText",1],
 ["lgHeroCardT","tfLgHeroCardT",1],["lgApproachP","tfLgApproachP",1],["lgTailoredT","tfLgTailoredT",1],["lgSpacesT","tfLgSpacesT",1],["footText","tfFootText",1]];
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
var CONTACT={business:"AQIQ Furniture & Designs",phone:"+966 51 143 5450",whatsapp:"+966 51 143 5450",email:"info@aqiqdesigns.com",address:"Building No: 7348, Al Najah Street, Al Munisiyah Dist, 4380",city:"Riyadh, Saudi Arabia",hours:"Saturday – Thursday: 9:00 AM – 9:00 PM · Friday: 4:00 PM – 9:00 PM",mapsUrl:"",mapQuery:"",instagram:"",facebook:"",tiktok:"",logo:""};
try{var _ct=JSON.parse(localStorage.getItem("aqiq-contact-v1")||"null");if(_ct){Object.assign(CONTACT,_ct);if(CONTACT.logo){CONTACT.logo="";try{localStorage.setItem("aqiq-contact-v1",JSON.stringify(CONTACT));}catch(e){}}}}catch(e){} /* migrate: remove any old stored logo; only the exact updated AQIQ logo is used */
function digitsOf(v){return String(v||"").replace(/\D/g,"");}
function normUrl(v){v=String(v||"").trim();if(!v)return "";return /^https?:\/\//i.test(v)?v:"https://"+v;}
function directionsUrl(){
  if(CONTACT.mapsUrl)return normUrl(CONTACT.mapsUrl);
  var dest=[CONTACT.business,CONTACT.address,CONTACT.city].filter(Boolean).join(", ")||"AQIQ Furniture";
  return "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(dest);
}
var pendingLogo=null;
function applyLogo(){
  var L=window.__AQIQ_LOGO||{};
  document.querySelectorAll(".logo-img-dark").forEach(function(i){i.src=L.dark||"";});
  document.querySelectorAll(".logo-img-light").forEach(function(i){i.src=L.light||"";});
  document.body.classList.remove("custom-logo");
  if(L.dark)document.body.classList.add("logo-ready");
  var pv=document.getElementById("cLogoPreview");
  if(pv)pv.src=L.light||"";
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
  var mapQ=(CONTACT.mapQuery||"").trim()||[CONTACT.business,CONTACT.address,CONTACT.city].filter(Boolean).join(", ")||"AQIQ Furniture Riyadh";
  var mf=document.getElementById("contactMap");
  if(mf){var embed="https://maps.google.com/maps?q="+encodeURIComponent(mapQ)+"&z=15&output=embed";if(mf.getAttribute("src")!==embed)mf.setAttribute("src",embed);}
  var mo=document.getElementById("contactMapOpen");if(mo)mo.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(mapQ);
  var ma=document.getElementById("contactMapAddress");if(ma)ma.textContent=[CONTACT.business,CONTACT.address,CONTACT.city].filter(Boolean).join(" · ");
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
  var _mq=document.getElementById("cMapQuery");if(_mq)_mq.value=CONTACT.mapQuery||"";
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
    mapQuery:(document.getElementById("cMapQuery")?document.getElementById("cMapQuery").value.trim():""),
    instagram:aqiqEl("cInstagram").value.trim(),
    facebook:aqiqEl("cFacebook").value.trim(),
    tiktok:aqiqEl("cTiktok").value.trim(),
    logo:""};
  try{localStorage.setItem("aqiq-contact-v1",JSON.stringify(CONTACT));}catch(err){
    aqiqEl("contactErr").textContent=t("errStorage");return;}
  aqiqEl("contactErr").textContent="";
  applyContact();renderGrid();renderCart();
  toast(t("contactSavedToast"));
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
  ["خدمات التصميم","تُعدّ مفاهيم التصميم الداخلي — سكني وتجاري وفنادق والعروض ثلاثية الأبعاد لمشروعك، وتُؤكَّد المقاسات النهائية وظروف الموقع قبل صناعة أو تركيب أي شيء."]]}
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
  ["en","ar"].forEach(function(l){if(SITE_TEXT[l])["storyEyebrow","storyTitle","storyP1","storyP2","trustLabel","catEyebrow","catTitle"].forEach(function(k){delete SITE_TEXT[l][k];});});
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
 var pendingRevPhoto=null,pendingAdmRevPhoto=null;
 function revPhotoPreview(elId,src,name){var el=document.getElementById(elId);if(el)el.innerHTML=src?'<img class="rev-avatar rev-avatar-sm" src="'+esc(src)+'" alt="">':(name?'<span class="rev-avatar rev-initials rev-avatar-sm">'+esc(revInitials(name))+'</span>':"");}
 var _rp=document.getElementById("revPhoto");if(_rp)_rp.addEventListener("change",function(){var f=(this.files||[])[0];if(!f)return;processImageFile(f).then(function(src){pendingRevPhoto=src;revPhotoPreview("revPhotoPreview",src);}).catch(function(e){document.getElementById("reviewErr").textContent=e.message;});});
 var _ap=document.getElementById("admRevPhoto");if(_ap)_ap.addEventListener("change",function(){var f=(this.files||[])[0];if(!f)return;processImageFile(f).then(function(src){pendingAdmRevPhoto=src;revPhotoPreview("admRevPhotoPreview",src);}).catch(function(e){document.getElementById("admRevErr").textContent=e.message;});});
 var _apr=document.getElementById("admRevPhotoRemove");if(_apr)_apr.addEventListener("click",function(){pendingAdmRevPhoto="";revPhotoPreview("admRevPhotoPreview","",document.getElementById("admRevName").value);});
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
    status:document.getElementById("admRevStatus").value,photo:pendingAdmRevPhoto!==null?pendingAdmRevPhoto:undefined};
   if(editingReviewId){var r=REVIEWS.filter(function(x){return x.id===editingReviewId;})[0];
    if(r){if(data.photo===undefined)delete data.photo;Object.assign(r,data);delete r.sample;}}
   else REVIEWS.unshift(Object.assign({id:"review-"+Date.now()},data));
   editingReviewId=null;pendingAdmRevPhoto=null;admForm.reset();revPhotoPreview("admRevPhotoPreview","");document.getElementById("admRevCancel").hidden=true;
   refreshOffersReviews();toast(t("reviewSavedToast"));
  });
  document.getElementById("admRevCancel").addEventListener("click",function(){
   editingReviewId=null;pendingAdmRevPhoto=null;admForm.reset();revPhotoPreview("admRevPhotoPreview","");this.hidden=true;});
  document.getElementById("reviewAdminList").addEventListener("click",function(e){
   var ap=e.target.closest("[data-review-approve]"),hi=e.target.closest("[data-review-hide]"),
       ed=e.target.closest("[data-review-edit]"),del=e.target.closest("[data-review-delete]");
   function find(id){return REVIEWS.filter(function(x){return x.id===id;})[0];}
   if(ap){var r=find(ap.dataset.reviewApprove);if(r)r.status="published";refreshOffersReviews();return;}
   if(hi){var r2=find(hi.dataset.reviewHide);if(r2)r2.status="hidden";refreshOffersReviews();return;}
   if(ed){var r3=find(ed.dataset.reviewEdit);if(!r3)return;editingReviewId=r3.id;populateOfferReviewSelects();
    document.getElementById("admRevName").value=r3.name;document.getElementById("admRevRating").value=String(r3.rating||5);
    document.getElementById("admRevProduct").value=r3.productId||"";document.getElementById("admRevStatus").value=r3.status;
    document.getElementById("admRevText").value=r3.text;document.getElementById("admRevTextAr").value=r3.textAr||"";pendingAdmRevPhoto=null;revPhotoPreview("admRevPhotoPreview",r3.photo||"",r3.name);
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
    productId:document.getElementById("revProduct").value||"",text:text,textAr:"",status:"pending",photo:pendingRevPhoto||""});
   saveReviews();renderReviews();pendingRevPhoto=null;clientForm.reset();revPhotoPreview("revPhotoPreview","");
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
 return {company:c.business||"AQIQ Furniture & Designs",companyAr:"عقيق للأثاث والتصميم",logoText:"AQIQ",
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
  '<div class="a4-head"><div>'+((window.__AQIQ_LOGO&&window.__AQIQ_LOGO.light)?'<img class="a4-logo-img" alt="'+esc(company)+'" src="'+esc(window.__AQIQ_LOGO.light)+'">':'<div class="a4-logo">'+esc(s.logoText||"A.QIQ")+"</div>")+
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
  (hasModel3d(p)?'<button class="pd-btn" type="button" data-view3d-product="'+esc(p.id)+'">'+esc(t("view3d"))+"</button>":"")+"</div>"+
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

/* LAGO template images + carousel */
/* v20270102-1 home HQ: LAGO screenshot crops were 165-627px wide and stretched
   over 430-1440px slots (blur + baked-in UI fragments). Home slots now use the
   highest-resolution existing AQIQ photos (1200-1600px tour renders, portfolio
   and imported project photos). Dashboard/home override: localStorage
   "aqiq-home-images-v1" {slot: src} wins over these defaults. Hero is a recreated HQ render of the same scene, 1968x1296 (v22), with 960/1440 responsive variants. */
(function(){function hqSrc(key){var A=window.__AQIQ_ASSETS||{},P=window.__AQIQ_PORTFOLIO_IMAGES||{};
var HQ={};
try{var ov=JSON.parse(localStorage.getItem("aqiq-home-images-v1")||"{}");var v=ov&&ov[key];if(typeof v==="string")return v;if(v&&(!v.type||v.type==="image")&&(v.src||v.url)&&!v.parts)return v.src||v.url;}catch(e){}
return HQ[key]||(window.AQIQ_LAGO||{})[key];}
function hydrate(){document.querySelectorAll("[data-lago]").forEach(function(img){var src=hqSrc(img.dataset.lago);if(src&&img.getAttribute("src")!==src)img.src=src;
img.decoding=img.dataset.lago==="hero"?"sync":"async";
/* v22 HQ hero 1968x1296: responsive variants, full-res on large screens */
if(img.dataset.lago==="hero"){var L=window.AQIQ_LAGO||{},ov=null;try{var _hv=(JSON.parse(localStorage.getItem("aqiq-home-images-v1")||"{}")||{}).hero;ov=typeof _hv==="string"?_hv:(_hv&&(_hv.src||_hv.url))||null;}catch(e){}
 if(!ov&&L.hero960&&L.hero1440&&L.hero){img.srcset=L.hero960+" 960w,"+L.hero1440+" 1440w,"+L.hero+" 1968w";img.sizes="100vw";img.width=1968;img.height=1296;img.loading="eager";try{img.fetchPriority="high";}catch(e){}}
 else{img.removeAttribute("srcset");}}});}
hydrate();document.addEventListener("DOMContentLoaded",hydrate);

Object.assign(I18N.en,{"tabMedia":"Home Media","secDescMedia":"Every home, About and Vision photo — change, delete, reorder","mediaManage":"Home & website media","mediaManageText":"Every photo on the home page, About heritage and Vision 2030. Upload to change, delete to restore the original, use ↑ ↓ to reorder groups. Changes show on the website immediately in this browser.","mediaResetAll":"Restore all original photos","mediaChange":"Change photo","mediaDelete":"Delete / restore original","mediaUrlPh":"…or paste image URL","mediaApplyUrl":"Apply URL","mediaSaved":"Photo updated — the website is refreshed ✦","mediaReset":"Original photo restored ✦","mediaCustom":"Custom","mediaOriginal":"Original","mediaChange2":"Upload photo / video / 3D","mediaNote":"Photo, video (MP4/WebM/MOV) or 3D (GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ, ZIP) — any size. Files are stored in this browser (IndexedDB); very large files may be session-only or exceed browser storage, and a server is needed to share them with all visitors. CAD formats (STEP, IGES, SKP, MAX, BLEND, RVT, DWG) cannot preview — convert to GLB/OBJ/STL/FBX first.","mediaCad":"This CAD format cannot preview in the browser. Please convert it to GLB, OBJ, STL or FBX, then upload.","mediaTooBig":"File is over 500 MB — please use a smaller/compressed file, or the server version for very large media.","mediaBadType":"Unsupported file. Upload a photo, MP4/WebM/MOV video, or GLB/glTF/OBJ/STL/PLY/FBX/DAE/3DS/USDZ/ZIP 3D file.","mediaVideo":"Video","media3d":"3D model","mediaSession":"Session only (too large for browser storage)"});
Object.assign(I18N.ar,{"tabMedia":"صور الصفحة الرئيسية","secDescMedia":"كل صور الرئيسية ومن نحن والرؤية — تغيير وحذف وترتيب","mediaManage":"صور الصفحة الرئيسية والموقع","mediaManageText":"كل صورة في الصفحة الرئيسية وتراث من نحن ورؤية 2030. ارفع للتغيير، احذف لاستعادة الأصلية، واستخدم ↑ ↓ لإعادة الترتيب. تظهر التغييرات في الموقع فوراً في هذا المتصفح.","mediaResetAll":"استعادة كل الصور الأصلية","mediaChange":"تغيير الصورة","mediaDelete":"حذف / استعادة الأصلية","mediaUrlPh":"…أو الصق رابط صورة","mediaApplyUrl":"تطبيق الرابط","mediaSaved":"تم تحديث الصورة — الموقع محدّث ✦","mediaReset":"تمت استعادة الصورة الأصلية ✦","mediaCustom":"مخصصة","mediaOriginal":"أصلية","mediaChange2":"رفع صورة / فيديو / ثلاثي الأبعاد","mediaNote":"صورة أو فيديو (MP4/WebM/MOV) أو ثلاثي الأبعاد (GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ, ZIP) — أي حجم. تُحفظ الملفات في هذا المتصفح؛ الملفات الضخمة قد تكون للجلسة فقط، ويلزم خادم لمشاركتها مع كل الزوار. صيغ CAD لا تُعاين — حوّلها إلى GLB/OBJ/STL/FBX أولاً.","mediaCad":"صيغة CAD هذه لا تُعاين في المتصفح. حوّلها إلى GLB أو OBJ أو STL أو FBX ثم ارفعها.","mediaTooBig":"الملف أكبر من 500MB — استخدم ملفاً أصغر.","mediaBadType":"ملف غير مدعوم.","mediaVideo":"فيديو","media3d":"نموذج ثلاثي الأبعاد","mediaSession":"للجلسة فقط"});
var HOME_MEDIA_SLOTS=[
 {key:"hero",en:"Home hero — 3D interior render",ar:"رئيسية — عرض داخلي ثلاثي الأبعاد"},
 {key:"svc1",en:"Service photo 1 — Interior Design",ar:"صورة خدمة 1 — التصميم الداخلي",group:"svc"},
 {key:"svc2",en:"Service photo 2 — Bespoke Furniture",ar:"صورة خدمة 2 — الأثاث المصمم",group:"svc"},
 {key:"svc3",en:"Service photo 3 — Space Styling",ar:"صورة خدمة 3 — تنسيق المساحات",group:"svc"},
 {key:"tailored",en:"Tailored Environments — full-width photo",ar:"بيئات مصممة — صورة عريضة"},
 {key:"spaces",en:"Spaces Designed With Intention + hero card",ar:"مساحات مصممة بقصد + بطاقة البطل"},
 {key:"journal",en:"Studio Journal photo",ar:"صورة مجلة الاستوديو"},
 {key:"why1",en:"Why AQIQ carousel 1",ar:"لماذا عقيق 1",group:"why"},
 {key:"why2",en:"Why AQIQ carousel 2",ar:"لماذا عقيق 2",group:"why"},
 {key:"strip1",en:"Image strip 1",ar:"شريط الصور 1",group:"strip"},
 {key:"strip2",en:"Image strip 2",ar:"شريط الصور 2",group:"strip"},
 {key:"strip3",en:"Image strip 3",ar:"شريط الصور 3",group:"strip"},
 {key:"aboutHeritage",en:"About Us — heritage photo",ar:"من نحن — صورة التراث"},
 {key:"vision1",en:"Vision 2030 — pillar 1",ar:"رؤية 2030 — ركيزة 1",group:"vision"},
 {key:"vision2",en:"Vision 2030 — pillar 2",ar:"رؤية 2030 — ركيزة 2",group:"vision"},
 {key:"vision3",en:"Vision 2030 — pillar 3",ar:"رؤية 2030 — ركيزة 3",group:"vision"}];
function homeMediaOverrides(){try{return JSON.parse(localStorage.getItem("aqiq-home-images-v1")||"{}")||{};}catch(e){return {};}}
function homeMediaDefault(key){var A=window.__AQIQ_ASSETS||{},P=window.__AQIQ_PORTFOLIO_IMAGES||{};
 var D=Object.assign({},window.AQIQ_LAGO||{},{
 aboutHeritage:importedSrc("assets/imported/project-luxury-duplex-apartment.jpg"),
 vision1:importedSrc("assets/imported/project-luxury-duplex-apartment.jpg"),
 vision2:importedSrc("assets/imported/project-modern-office-space.jpg"),
 vision3:importedSrc("assets/imported/project-contemporary-villa.jpg")});
 return D[key];}
function homeMediaSrc(key){var v=homeMediaOverrides()[key];if(typeof v==="string")return v;if(v&&(v.src||v.url))return v.src||v.url;return homeMediaDefault(key);}
function saveHomeMedia(ov){try{localStorage.setItem("aqiq-home-images-v1",JSON.stringify(ov));return true;}
 catch(e){var err=document.getElementById("homeMediaErr");if(err)err.textContent=t("tourQuota");return false;}}
var HOME_VIDEO_EXTS=["mp4","webm","mov","m4v","ogv"];
var HOME_CAD_EXTS=["step","stp","iges","igs","skp","max","blend","rvt","dwg","dxf","sldprt","sldasm","ipt","iam","catpart","3dm","x_t"];
var homeMediaViewers=[],dashMediaViewers=[];
function homeMediaValue(key){return homeMediaOverrides()[key];}
function homeMediaKind(v){if(!v)return "image";if(typeof v==="string")return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(v)?"video":"image";return v.type||"image";}
function storeHomeFile(key,file){
 var meta={key:key,name:file.name,format:modelExtOf(file.name),size:file.size,sessionOnly:false};
 return idbTx("readwrite",function(store){return store.put(file,key);})
  .then(function(){delete modelSessionBlobs[key];return meta;})
  .catch(function(){modelSessionBlobs[key]=file;meta.sessionOnly=true;return meta;});
}
function unzipFirstMedia(file){
 return file.arrayBuffer().then(function(buf){
  var dv=new DataView(buf),bytes=new Uint8Array(buf),eocd=-1;
  for(var i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--){if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;}}
  if(eocd<0)throw new Error("zip");
  var count=dv.getUint16(eocd+10,true),off=dv.getUint32(eocd+16,true),entries=[];
  for(var n=0;n<count;n++){
   if(dv.getUint32(off,true)!==0x02014b50)break;
   var method=dv.getUint16(off+10,true),csize=dv.getUint32(off+20,true),
       nlen=dv.getUint16(off+28,true),elen=dv.getUint16(off+30,true),clen=dv.getUint16(off+32,true),
       lho=dv.getUint32(off+42,true);
   var name=new TextDecoder().decode(bytes.subarray(off+46,off+46+nlen));
   entries.push({name:name,method:method,csize:csize,lho:lho});
   off+=46+nlen+elen+clen;
  }
  var ok=function(name){var e=modelExtOf(name);return MODEL_FORMATS.indexOf(e)>-1||HOME_VIDEO_EXTS.indexOf(e)>-1||/^(jpg|jpeg|png|webp|gif|avif)$/.test(e);};
  var ent=entries.filter(function(e){return ok(e.name)&&e.name.indexOf("__MACOSX")!==0;})[0];
  if(!ent)throw new Error(t("mediaBadType"));
  var lnlen=dv.getUint16(ent.lho+26,true),lelen=dv.getUint16(ent.lho+28,true);
  var start=ent.lho+30+lnlen+lelen;
  var raw=bytes.subarray(start,start+ent.csize);
  var done=function(ab){return new File([ab],ent.name.split("/").pop());};
  if(ent.method===0)return done(raw.slice().buffer);
  if(!window.DecompressionStream)throw new Error(t("mediaBadType"));
  var ds=new DecompressionStream("deflate-raw");
  return new Response(new Blob([raw]).stream().pipeThrough(ds)).arrayBuffer().then(done);
 });
}
window.__aqiqUnzipFirstMedia=unzipFirstMedia;
function clearHomeMediaOverlays(){
 homeMediaViewers.forEach(function(v){try{v.dispose();}catch(e){}});homeMediaViewers=[];
 document.querySelectorAll(".home-media-overlay").forEach(function(el){el.remove();});
 document.querySelectorAll("[data-home-hidden]").forEach(function(el){el.style.visibility="";el.removeAttribute("data-home-hidden");});
}
function mountHomeMedia(img,key,isFirst){
 var v=homeMediaValue(key),kind=homeMediaKind(v);
 if(kind==="image"){img.removeAttribute("srcset");if(typeof v==="string"){img.src=v;}else if(v&&(v.src||v.url)&&!v.parts){img.src=v.src||v.url;}else if(v&&(v.key||v.parts)){getModelBlob(v).then(function(b){if(b&&img.isConnected){img.removeAttribute("srcset");img.src=URL.createObjectURL(b);}});}else{var src=homeMediaDefault(key);if(src)img.src=src;}return;}
 if(!isFirst){var src2=homeMediaDefault(key);if(src2)img.src=src2;return;}
 var parent=img.parentElement;if(!parent)return;
 if(key==="hero"){var stage=document.querySelector(".hero3d-stage");if(stage)parent=stage;
  document.querySelectorAll('[data-lago="hero"]').forEach(function(h){h.style.visibility="hidden";h.setAttribute("data-home-hidden","1");});}
 if(getComputedStyle(parent).position==="static")parent.style.position="relative";
 var ov=document.createElement("div");ov.className="home-media-overlay";ov.dataset.slot=key;ov.dataset.sig=key+":"+(typeof v==="string"?v:(v.key||v.name||""));
 parent.appendChild(ov);img.style.visibility="hidden";img.setAttribute("data-home-hidden","1");
 if(kind==="video"){
  var vid=document.createElement("video");
  vid.autoplay=true;vid.muted=true;vid.loop=true;vid.playsInline=true;vid.controls=false;
  vid.setAttribute("aria-label",(v&&v.name)||t("mediaVideo"));
  ov.appendChild(vid);
  if(typeof v==="string")vid.src=v;
  else if(v&&(v.url||v.src)&&!v.parts){vid.src=v.url||v.src;vid.play().catch(function(){});}
  else getModelBlob(v).then(function(b){if(b){vid.src=URL.createObjectURL(b);vid.play().catch(function(){});}});
 }else if(kind==="model"){
  var host=document.createElement("div");host.className="home-media-3d-host";ov.appendChild(host);
  var badge=document.createElement("span");badge.className="home-media-3d-badge";badge.textContent="3D · "+(v.name||"");ov.appendChild(badge);
  (v.url?fetch(v.url).then(function(r){return r.blob();}).catch(function(){return null;}):getModelBlob(v)).then(function(b){
   if(!b||!ov.isConnected)return;
   var viewer=createViewer3D({host:host,loadingEl:null,errorEl:null,errorMsgEl:null,autoRotate:!REDUCED});
   homeMediaViewers.push(viewer);viewer.loadBlob(b,v);
  });
 }
}
function applyHomeMedia(){
 var want={};HOME_MEDIA_SLOTS.forEach(function(sl){var v=homeMediaValue(sl.key);if(v&&homeMediaKind(v)!=="image")want[sl.key]=sl.key+":"+(typeof v==="string"?v:(v.key||v.name||""));});
 var keep=false;
 document.querySelectorAll(".home-media-overlay").forEach(function(ov){if(want[ov.dataset.slot]&&ov.dataset.sig===want[ov.dataset.slot])keep=true;});
 if(keep&&document.querySelectorAll(".home-media-overlay").length===Object.keys(want).length)return;
 clearHomeMediaOverlays();
 var seen={};
 document.querySelectorAll("[data-lago],[data-media]").forEach(function(img){
  var key=img.dataset.lago||img.dataset.media;
  var first=!seen[key];seen[key]=1;
  if(key==="spaces"&&!img.closest(".lago-spaces"))first=false;
  if(key==="spaces"&&img.closest(".lago-spaces"))first=true;
  mountHomeMedia(img,key,first);
 });
}
function renderHomeMediaAdmin(){var box=document.getElementById("homeMediaList");if(!box)return;
 dashMediaViewers.forEach(function(v){try{v.dispose();}catch(e){}});dashMediaViewers=[];
 var ov=homeMediaOverrides();
 box.innerHTML='<p class="dash-sec-sub home-media-note">'+esc(t("mediaNote"))+"</p>"+HOME_MEDIA_SLOTS.map(function(slot,i){
  var custom=!!ov[slot.key],val=ov[slot.key],kind=homeMediaKind(val);
  var preview=kind==="video"?'<div class="home-media-preview" data-media-preview="'+slot.key+'"><span>▶ '+esc(t("mediaVideo"))+'</span></div>'
   :kind==="model"?'<div class="home-media-preview home-media-preview-3d" data-media-preview="'+slot.key+'"><span>3D</span></div>'
   :(val&&typeof val==="object"&&val.key)?'<div class="home-media-preview" data-media-preview="'+slot.key+'"><span>…</span></div>'
   :'<img src="'+esc(homeMediaSrc(slot.key)||"")+'" alt="">';
  var state=custom?(kind==="model"?t("media3d")+" · "+esc(val.name||"")+" · "+esc(fmtBytes(val.size))+(val.sessionOnly?" · "+t("mediaSession"):"")
   :kind==="video"?t("mediaVideo")+" · "+esc(val.name||val)+(val.sessionOnly?" · "+t("mediaSession"):"")
   :(val&&typeof val==="object"&&val.name)?t("mediaCustom")+" · "+esc(val.name)+(val.sessionOnly?" · "+t("mediaSession"):""):t("mediaCustom")):t("mediaOriginal");
  return '<div class="home-media-card" data-media-card="'+slot.key+'">'+preview+
  '<strong>'+esc(LANG==="ar"?slot.ar:slot.en)+'</strong>'+
  '<span class="home-media-state">'+state+'</span>'+
  '<label class="ctrl-btn home-media-upload">'+esc(t("mediaChange2"))+'<input type="file" accept="image/*,video/*,.glb,.gltf,.obj,.stl,.ply,.fbx,.dae,.3ds,.usdz,.zip,.step,.stp,.iges,.igs,.skp,.max,.blend,.rvt,.dwg" hidden data-media-file="'+slot.key+'"></label>'+
  '<span class="home-media-url"><input type="url" placeholder="'+esc(t("mediaUrlPh"))+'" data-media-url="'+slot.key+'"><button class="ctrl-btn" type="button" data-media-apply="'+slot.key+'">'+esc(t("mediaApplyUrl"))+'</button></span>'+
  '<span class="home-media-btns">'+(slot.group?'<button class="ctrl-btn" type="button" data-media-move="'+slot.key+':-1" aria-label="Move up">↑</button><button class="ctrl-btn" type="button" data-media-move="'+slot.key+':1" aria-label="Move down">↓</button>':"")+
  '<button class="ctrl-btn" type="button" data-media-delete="'+slot.key+'"'+(custom?"":" disabled")+'>'+esc(t("mediaDelete"))+'</button></span></div>';
 }).join("");
 box.querySelectorAll("[data-media-file]").forEach(function(inp){inp.addEventListener("change",function(){
  var f=inp.files&&inp.files[0];if(!f)return;
  var key=inp.dataset.mediaFile,err=document.getElementById("homeMediaErr");
  function fail(m){if(err)err.textContent=m;}
  function saveVal(val){var o=homeMediaOverrides(),old=o[key];
   if(old&&typeof old==="object"&&old.key&&old.key!==val.key)deleteModelFile(old);
   o[key]=val;if(saveHomeMedia(o)){if(window.__aqiqHomeMediaMulti&&window.__aqiqHomeMediaMulti.clearSlot)window.__aqiqHomeMediaMulti.clearSlot(key);renderHomeMediaAdmin();applyHomeMedia();if(window.__aqiqHomeMediaMulti)window.__aqiqHomeMediaMulti.apply();toast(t("mediaSaved"));}}
  function handle(file){
   var ext=modelExtOf(file.name);
   if(HOME_CAD_EXTS.indexOf(ext)>-1){fail(t("mediaCad"));return;}
   if(file.size>500*1024*1024){fail(t("mediaTooBig"));return;}
   if(/^image\//.test(file.type)||/^(jpg|jpeg|png|webp|gif|avif|heic|heif)$/.test(ext)){
    var ikey="home-"+key+"-"+Date.now();
    compressImageBlob(file).then(function(blob){
     return storeHomeFile(ikey,blob).then(function(meta){meta.type="image";meta.name=file.name;meta.size=blob.size;saveVal(meta);});
    }).catch(function(e){fail(e.message||t("mediaBadType"));});return;}
   var isVideo=/^video\//.test(file.type)||HOME_VIDEO_EXTS.indexOf(ext)>-1;
   var isModel=MODEL_FORMATS.indexOf(ext)>-1;
   if(!isVideo&&!isModel){fail(t("mediaBadType"));return;}
   var storeKey="home-"+key+"-"+Date.now();
   storeHomeFile(storeKey,file).then(function(meta){
    meta.type=isVideo?"video":"model";saveVal(meta);
   }).catch(function(){fail(t("mediaBadType"));});
  }
  if(modelExtOf(f.name)==="zip"){unzipFirstMedia(f).then(handle).catch(function(e){fail(e.message||t("mediaBadType"));});}
  else handle(f);
 });});
 box.querySelectorAll("[data-media-apply]").forEach(function(btn){btn.addEventListener("click",function(){
  var inp=box.querySelector('[data-media-url="'+btn.dataset.mediaApply+'"]');var url=inp?inp.value.trim():"";
  if(!/^https?:\/\//.test(url))return;var o=homeMediaOverrides();
  var uext=modelExtOf(url.split(/[?#]/)[0]);
  if(HOME_CAD_EXTS.indexOf(uext)>-1){var e2=document.getElementById("homeMediaErr");if(e2)e2.textContent=t("mediaCad");return;}
  o[btn.dataset.mediaApply]=MODEL_FORMATS.indexOf(uext)>-1?{type:"model",key:"",name:url.split("/").pop(),format:uext,url:url}:url;
  if(saveHomeMedia(o)){if(window.__aqiqHomeMediaMulti&&window.__aqiqHomeMediaMulti.clearSlot)window.__aqiqHomeMediaMulti.clearSlot(btn.dataset.mediaApply);renderHomeMediaAdmin();applyHomeMedia();if(window.__aqiqHomeMediaMulti)window.__aqiqHomeMediaMulti.apply();toast(t("mediaSaved"));}});});
 box.querySelectorAll("[data-media-delete]").forEach(function(btn){btn.addEventListener("click",function(){
  var o=homeMediaOverrides();var old=o[btn.dataset.mediaDelete];
  if(old&&typeof old==="object"&&old.key)deleteModelFile(old);
  delete o[btn.dataset.mediaDelete];
  if(saveHomeMedia(o)){if(window.__aqiqHomeMediaMulti&&window.__aqiqHomeMediaMulti.clearSlot)window.__aqiqHomeMediaMulti.clearSlot(btn.dataset.mediaDelete);renderHomeMediaAdmin();applyHomeMedia();if(window.__aqiqHomeMediaMulti)window.__aqiqHomeMediaMulti.apply();toast(t("mediaReset"));}});});
 box.querySelectorAll("[data-media-move]").forEach(function(btn){btn.addEventListener("click",function(){
  var parts=btn.dataset.mediaMove.split(":"),key=parts[0],dir=+parts[1];
  var slot=HOME_MEDIA_SLOTS.filter(function(x){return x.key===key;})[0];if(!slot||!slot.group)return;
  var grp=HOME_MEDIA_SLOTS.filter(function(x){return x.group===slot.group;});
  var idx=grp.map(function(x){return x.key;}).indexOf(key),j=idx+dir;
  if(j<0||j>=grp.length)return;var other=grp[j].key;
  var o=homeMediaOverrides();
  var a=o[key]!==undefined?o[key]:homeMediaDefault(key),b=o[other]!==undefined?o[other]:homeMediaDefault(other);
  o[key]=b;o[other]=a;
  if(saveHomeMedia(o)){renderHomeMediaAdmin();applyHomeMedia();toast(t("mediaSaved"));}});});
 box.querySelectorAll("[data-media-preview]").forEach(function(pv){
  var key=pv.dataset.mediaPreview,val=homeMediaOverrides()[key],kind=homeMediaKind(val);
  if(kind==="image"&&val&&typeof val==="object"&&(val.src||val.url)&&!val.parts){
   var im2=document.createElement("img");im2.alt="";im2.style.cssText="width:100%;height:100%;object-fit:cover";im2.src=val.src||val.url;pv.innerHTML="";pv.appendChild(im2);
  }else if(kind==="image"&&val&&typeof val==="object"&&(val.key||val.parts)){
   getModelBlob(val).then(function(b){if(!b||!pv.isConnected)return;var im=document.createElement("img");im.alt="";im.style.cssText="width:100%;height:100%;object-fit:cover";im.src=URL.createObjectURL(b);pv.innerHTML="";pv.appendChild(im);});
  }else if(kind==="video"){
   var vid=document.createElement("video");vid.muted=true;vid.loop=true;vid.playsInline=true;vid.controls=true;
   pv.innerHTML="";pv.appendChild(vid);
   if(typeof val==="string")vid.src=val;
   else if(val&&(val.url||val.src)&&!val.parts)vid.src=val.url||val.src;
   else getModelBlob(val).then(function(b){if(b)vid.src=URL.createObjectURL(b);});
  }else if(kind==="model"){
   getModelBlob(val).then(function(b){
    if(!b||!pv.isConnected)return;pv.innerHTML="";
    var viewer=createViewer3D({host:pv,loadingEl:null,errorEl:null,errorMsgEl:null,autoRotate:!REDUCED});
    dashMediaViewers.push(viewer);viewer.loadBlob(b,val);
   });
  }
 });
}
renderHomeMediaAdmin();applyHomeMedia();
window.__aqiqApplyHomeMedia=applyHomeMedia;window.__aqiqRenderHomeMediaAdmin=renderHomeMediaAdmin;
window.__aqiqClearSingleMedia=function(key){var o=homeMediaOverrides();if(!(key in o))return;var old=o[key];if(old&&typeof old==="object"&&old.key)deleteModelFile(old);delete o[key];saveHomeMedia(o);renderHomeMediaAdmin();applyHomeMedia();};
if(typeof applyLang==="function")applyLang(LANG,false);
var _hmReset=document.getElementById("homeMediaResetAll");
if(_hmReset)_hmReset.addEventListener("click",function(){var o=homeMediaOverrides();
 Object.keys(o).forEach(function(k){if(o[k]&&typeof o[k]==="object"&&o[k].key)deleteModelFile(o[k]);});
 try{localStorage.removeItem("aqiq-home-images-v1");}catch(e){}
 renderHomeMediaAdmin();applyHomeMedia();toast(t("mediaReset"));});
var car=document.getElementById("lagoCarousel");
if(car){var step=function(){return Math.min(car.clientWidth*.7,780);};
var pv=document.getElementById("lagoPrev"),nx=document.getElementById("lagoNext");
if(pv)pv.addEventListener("click",function(){car.scrollBy({left:-step(),behavior:"smooth"});});
if(nx)nx.addEventListener("click",function(){car.scrollBy({left:step(),behavior:"smooth"});});}})();

/* v9: LAGO-only home, every tab its own view (hash routing) */
(function aqiqViewRouter(){
  if(!document.body||!document.body.classList.contains("shop-page"))return;
  if(typeof I18N!=="undefined"){I18N.en.backHome="Back to home";I18N.ar.backHome="العودة إلى الرئيسية";I18N.en.offersEmpty="No offers right now — check back soon.";I18N.ar.offersEmpty="لا توجد عروض حالياً — تابعنا قريباً.";}
  var VIEWS={collection:["collection"],catalog:["catalog"],portfolio:["portfolio"],about:["hero","about"],services:["services"],offers:["offers"],reviews:["reviews"],vision:["vision"],faq:["faq"],contact:["contact"]};
  var HOME_SEL=".lago-hero,.hero-search-sec,.lago-approach,.lago-services,.lago-tailored,.lago-journal,.lago-why,.lago-cta,.lago-strip";
  var main=document.querySelector("main");if(!main)return;
  var sections=Array.prototype.slice.call(main.querySelectorAll(":scope > section"));
  function viewOf(sec){
    if(sec.matches(HOME_SEL))return "home";
    for(var v in VIEWS){if(VIEWS[v].indexOf(sec.id)>=0)return v;}
    return "home";
  }
  sections.forEach(function(sec){sec.dataset.aqiqView=viewOf(sec);});
  /* back bars before each tab view's first section */
  Object.keys(VIEWS).forEach(function(v){
    var first=document.getElementById(VIEWS[v][0]);if(!first)return;
    var bar=document.createElement("div");bar.className="view-backbar";bar.dataset.aqiqView=v;
    bar.innerHTML='<a class="view-back" href="#home"><span aria-hidden="true">←</span><span data-i18n="backHome">Back to home</span></a><span class="view-name"></span>';
    var label=document.querySelector('.mobile-menu a[href="#'+v+'"]');
    if(label)bar.querySelector(".view-name").textContent=label.textContent;
    first.parentNode.insertBefore(bar,first);
  });
  var offersNote=document.createElement("p");offersNote.className="offers-empty";offersNote.dataset.aqiqView="offers";offersNote.setAttribute("data-i18n","offersEmpty");offersNote.textContent="No offers right now — check back soon.";
  var offersSec=document.getElementById("offers");if(offersSec)offersSec.parentNode.insertBefore(offersNote,offersSec.nextSibling);
  var current=null;
  function show(view,scrollTarget){
    current=view;document.body.dataset.aqiqView=view;
    sections.forEach(function(sec){sec.classList.toggle("aqiq-view-active",sec.dataset.aqiqView===view);});
    document.querySelectorAll(".view-backbar").forEach(function(b){b.classList.toggle("aqiq-view-active",b.dataset.aqiqView===view);});
    if(view==="offers"&&offersSec){
      var empty=!offersSec.querySelector(".offer-card");
      offersNote.classList.toggle("aqiq-view-active",empty);
      if(empty)offersSec.hidden=false;
    }else offersNote.classList.remove("aqiq-view-active");
    document.querySelectorAll('.topnav-links a,.lago-cols a,.mobile-menu a,.hero-glass a').forEach(function(a){
      if(a.getAttribute("href")==="#"+view)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    });
    var mm=document.getElementById("mobileMenu");if(mm)mm.hidden=true;
    var mb=document.getElementById("menuBtn");if(mb)mb.setAttribute("aria-expanded","false");
    if(scrollTarget){var el=document.getElementById(scrollTarget);if(el){el.scrollIntoView();return;}}
    window.scrollTo(0,0);
  }
  function route(){
    var hash=(window.location.hash||"").replace(/^#/,"");
    if(hash==="bag"){if(!current)show("home");var ob=document.getElementById("openBag");if(ob)ob.click();return;}
    var drawer=document.getElementById("drawer");
    if(drawer&&drawer.classList.contains("open")){var cb=document.getElementById("closeBag");if(cb)cb.click();}
    if(!hash||hash==="home"||hash==="top"){show("home");return;}
    if(/^catalog-.+/.test(hash)){show("catalog");return;}
    if(VIEWS[hash]){show(hash);return;}
    if(hash==="inquiry"){show("services","inquiry");return;}
    var el=document.getElementById(hash);
    if(el){var sec=el.closest?el.closest("main > section"):null;show(sec?sec.dataset.aqiqView||"home":"home",hash);return;}
    show("home");
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest?e.target.closest('a[href^="#"]'):null;if(!a)return;
    var hash=a.getAttribute("href").slice(1);
    if(hash==="bag"){e.preventDefault();history.pushState(null,"","#bag");route();return;}
    var view=null;
    if(!hash||hash==="home"||hash==="top")view="home";
    else if(VIEWS[hash])view=hash;
    else if(hash==="inquiry")view="services";
    else if(/^catalog-.+/.test(hash))view="catalog";
    else{var el=document.getElementById(hash);if(el&&el.closest){var sec=el.closest("main > section");if(sec)view=sec.dataset.aqiqView;}}
    if(!view)return;
    e.preventDefault();
    if(window.location.hash!=="#"+hash)history.pushState(null,"","#"+hash);
    if(hash==="inquiry")show("services","inquiry");
    else if(view==="home"&&hash!=="home"&&hash!=="top"&&hash)show("home",hash);
    else show(view);
  },true);
  window.addEventListener("hashchange",route);
  window.addEventListener("popstate",route);
  route();
})();

/* v10: sticky glass nav shrink + drawer outside-click */
(function(){
  var bar=document.getElementById("topNav");if(!bar)return;
  function onScroll(){bar.classList.toggle("scrolled",window.scrollY>36);}
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  document.addEventListener("click",function(e){
    var menu=document.getElementById("mobileMenu"),btn=document.getElementById("menuBtn");
    if(!menu||menu.hidden)return;
    if(!menu.contains(e.target)&&btn&&!btn.contains(e.target)){menu.hidden=true;btn.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open");}
  });
})();

/* v15: cinematic 3D hero — mouse parallax, scroll zoom, play/pause */
(function(){
  var hero=document.getElementById("lagoHero3d");if(!hero)return;
  var stage=hero.querySelector(".hero3d-stage"),btn=document.getElementById("hero3dPlay");
  if(typeof I18N!=="undefined"){
    Object.assign(I18N.en,{hero3dBadge:"3D Interior View",hero3dSofa:"Modular Sofa Set",hero3dTable:"Coffee Table",hero3dLounge:"Chaise Lounge Sofa",hero3dShop:"Shop",hero3dPause:"Pause",hero3dPlay:"Play"});
    Object.assign(I18N.ar,{hero3dBadge:"عرض داخلي ثلاثي الأبعاد",hero3dSofa:"طقم كنب قابل للتركيب",hero3dTable:"طاولة قهوة",hero3dLounge:"كرسي استرخاء شيزلونج",hero3dShop:"تسوّق",hero3dPause:"إيقاف",hero3dPlay:"تشغيل"});
  }
  /* Hero keys register after the initial applyLang(), which left raw keys
     (e.g. "hero3dBadge") on the badge/hotspots — re-apply hero labels now
     that the translations exist. Later language toggles re-run applyLang()
     with the keys registered, and label() below owns Play/Pause. */
  if(typeof t==="function")hero.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.dataset.i18n);});
  var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var playing=!reduced,tx=0,ty=0,cx=0,cy=0,raf=null;
  function label(){
    if(!btn)return;
    var ar=document.documentElement.lang==="ar"||document.documentElement.dir==="rtl";
    var txt=btn.querySelector("[data-i18n]");
    if(txt){txt.dataset.i18n=playing?"hero3dPause":"hero3dPlay";txt.textContent=ar?(playing?"إيقاف":"تشغيل"):(playing?"Pause":"Play");}
    var icon=btn.querySelector(".hero3d-play-icon");if(icon)icon.textContent=playing?"❚❚":"▶";
    btn.setAttribute("aria-pressed",playing?"true":"false");
    btn.setAttribute("aria-label",(playing?"Pause":"Play")+" 3D hero animation");
  }
  function apply(){
    hero.classList.toggle("is-paused",!playing);label();
  }
  if(btn)btn.addEventListener("click",function(){playing=!playing;apply();});
  function loop(){
    cx+=(tx-cx)*.055;cy+=(ty-cy)*.055;
    if(stage){stage.style.setProperty("--mx",cx.toFixed(3));stage.style.setProperty("--my",cy.toFixed(3));}
    if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)raf=requestAnimationFrame(loop);else raf=null;
  }
  function kick(){if(!raf&&!reduced)raf=requestAnimationFrame(loop);}
  hero.addEventListener("pointermove",function(e){
    if(reduced||e.pointerType==="touch")return;
    var r=hero.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;kick();
  },{passive:true});
  hero.addEventListener("pointerleave",function(){tx=0;ty=0;kick();},{passive:true});
  function onScroll(){
    if(!stage)return;
    var r=hero.getBoundingClientRect();
    var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height)));
    stage.style.setProperty("--scrollZoom",p.toFixed(3));
  }
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window){
    var wasPlaying=playing;
    new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting){wasPlaying=playing;hero.classList.add("is-paused");}
        else if(wasPlaying&&playing)hero.classList.remove("is-paused");
      });
    },{threshold:.08}).observe(hero);
  }
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
  apply();
})();

/* v20261225-2: hero glass group menus (Studio/Services/Projects/Connect) */
(function(){
  var bar=document.querySelector(".hero-glass");if(!bar)return;
  var groups=Array.prototype.slice.call(bar.querySelectorAll(".hg-group"));
  function closeAll(except){groups.forEach(function(g){if(g!==except){g.classList.remove("open");var b=g.querySelector(".hg-btn");if(b)b.setAttribute("aria-expanded","false");}});}
  groups.forEach(function(g){
    var btn=g.querySelector(".hg-btn");if(!btn)return;
    btn.addEventListener("click",function(e){e.stopPropagation();var open=g.classList.contains("open");closeAll(g);g.classList.toggle("open",!open);btn.setAttribute("aria-expanded",!open?"true":"false");});
    g.querySelectorAll(".hg-menu a").forEach(function(a){a.addEventListener("click",function(){closeAll(null);});});
  });
  document.addEventListener("click",function(e){if(!bar.contains(e.target))closeAll(null);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll(null);});
})();


/* v20270102-1 preview: home scroll animation + automation (preview only) */
(function(){
  if(!document.body||!document.body.classList.contains("shop-page"))return;
  if(!document.querySelector(".lago-hero"))return;
  var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function isHome(){return document.body.dataset.aqiqView==="home"||!document.body.dataset.aqiqView;}
  function q(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));}

  /* ---- word-by-word headings (re-split after language toggle) ---- */
  var wordHeads=q(".lago-tailored-copy h2,.lago-spaces-card h3,.lago-journal-head h2,.lago-why h2,.lago-cta h2,.lago-svc-main h3");
  function splitWords(el){
    var text=(el.textContent||"").replace(/\s+/g," ").trim();
    if(!text||el.dataset.saText===text&&el.querySelector(".sa-word"))return;
    el.dataset.saText=text;el.classList.add("sa-words");
    el.setAttribute("aria-label",text);
    el.innerHTML=text.split(" ").map(function(w,i){
      return '<span class="sa-word-wrap" aria-hidden="true"><span class="sa-word" style="--i:'+i+'">'+w.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span></span>';
    }).join(" ");
    if(reduced)el.classList.add("sa-in");
  }
  wordHeads.forEach(splitWords);
  if(window.MutationObserver){
    var langTimer=null;
    new MutationObserver(function(){
      clearTimeout(langTimer);
      langTimer=setTimeout(function(){wordHeads.forEach(splitWords);},80);
    }).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
  }

  /* ---- scroll reveals with stagger ---- */
  var revealEls=[];
  function add(sel,variant,stagger){
    q(sel).forEach(function(el,i){
      if(el.classList.contains("sa-reveal")||el.classList.contains("sa-words")){revealEls.push(el);return;}
      el.classList.add("sa-reveal");
      if(variant)el.dataset.sa=variant;
      el.style.setProperty("--sa-d",((stagger||0)*i)+"ms");
      revealEls.push(el);
    });
  }
  add(".lago-approach .lago-kicker");add(".lago-approach .lago-big");add(".lago-approach .lago-side","right");
  add(".lago-services > .lago-wrap > .lago-kicker");
  q(".lago-svc-row").forEach(function(row){
    add(".lago-svc-main > p,.lago-svc-main > .lago-kicker",null,0);
    q(".lago-svc-main li",row).forEach(function(li,i){li.classList.add("sa-reveal");li.style.setProperty("--sa-d",(i*90)+"ms");revealEls.push(li);});
    q("figure",row).forEach(function(f){f.classList.add("sa-reveal");f.dataset.sa="image";revealEls.push(f);});
  });
  wordHeads.forEach(function(el){revealEls.push(el);});
  add(".lago-tailored-copy .lago-kicker");add(".lago-spaces-card","left");add(".lago-spaces figure","image");
  q(".lago-spaces-card li").forEach(function(li,i){li.classList.add("sa-reveal");li.style.setProperty("--sa-d",(i*110)+"ms");revealEls.push(li);});
  add(".lago-journal-head .lago-kicker");add(".lago-journal-row",null,110);add(".lago-journal .lago-center","zoom");
  add(".lago-why .lago-kicker");add(".lago-carousel figure","image",140);add(".lago-carousel-btns");
  add(".lago-cta .lago-kicker");add(".lago-cta .lago-btn-dark","zoom");
  /* de-dupe */
  revealEls=revealEls.filter(function(el,i){return revealEls.indexOf(el)===i;});
  if(reduced||!("IntersectionObserver" in window)){
    revealEls.forEach(function(el){el.classList.add("sa-in");});
  }else{
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add("sa-in");io.unobserve(en.target);}
      });
    },{threshold:.12,rootMargin:"0px 0px -7% 0px"});
    revealEls.forEach(function(el){io.observe(el);});
    /* failsafe: never leave home content hidden */
    setTimeout(function(){
      revealEls.forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.top<window.innerHeight&&r.bottom>0)el.classList.add("sa-in");
      });
    },3500);
  }

  /* ---- animated counters: spaces + journal numbers ---- */
  var nums=q(".lago-spaces-card li > span,.lago-journal-row > span:first-child");
  nums.forEach(function(el){el.classList.add("sa-num");});
  function countUp(el){
    var target=parseInt(el.dataset.saTarget||el.textContent,10);
    if(isNaN(target))return;
    el.dataset.saTarget=target;
    if(reduced){el.textContent=(target<10?"0":"")+target;return;}
    var start=null,dur=950;
    function step(ts){
      if(!start)start=ts;
      var p=Math.min(1,(ts-start)/dur),e=1-Math.pow(1-p,3),v=Math.round(target*e);
      el.textContent=(v<10?"0":"")+v;
      if(p<1)requestAnimationFrame(step);
    }
    el.textContent="00";requestAnimationFrame(step);
  }
  if("IntersectionObserver" in window&&!reduced){
    var nio=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){countUp(en.target);nio.unobserve(en.target);}});
    },{threshold:.55});
    nums.forEach(function(el){nio.observe(el);});
  }

  /* ---- image strip marquee (duplicate set for seamless loop) ---- */
  var strip=document.querySelector(".lago-strip");
  if(strip&&!strip.querySelector(".sa-strip-track")){
    var track=document.createElement("div");track.className="sa-strip-track";
    q("img",strip).forEach(function(img){track.appendChild(img);});
    q("img",track).forEach(function(img){
      var c=img.cloneNode(true);c.setAttribute("aria-hidden","true");c.alt="";track.appendChild(c);
    });
    strip.appendChild(track);strip.classList.add("sa-strip");
    if(reduced)strip.classList.add("sa-paused");
    else if("IntersectionObserver" in window){
      new IntersectionObserver(function(en){
        strip.classList.toggle("sa-paused",!en[0].isIntersecting||!isHome());
      },{threshold:.05}).observe(strip);
    }
    strip.addEventListener("pointerenter",function(){strip.classList.add("sa-paused");});
    strip.addEventListener("pointerleave",function(){if(!reduced)strip.classList.remove("sa-paused");});
  }

  /* ---- parallax + smooth progress (one rAF loop) ---- */
  var progress=document.getElementById("scrollProgress");
  var pImgs=q(".lago-svc-row figure img,.lago-tailored > img,.lago-spaces figure img,.lago-journal-row img,.lago-carousel figure img");
  pImgs.forEach(function(img){img.classList.add("sa-parallax");});
  var ticking=false;
  function frame(){
    ticking=false;
    if(progress){
      var max=document.documentElement.scrollHeight-window.innerHeight;
      var p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
      progress.style.transform="scaleX("+p.toFixed(4)+")";
    }
    if(reduced||!isHome())return;
    var vh=window.innerHeight,mobile=window.innerWidth<820;
    pImgs.forEach(function(img){
      var r=img.getBoundingClientRect();
      if(r.bottom<-80||r.top>vh+80)return;
      var off=((r.top+r.height/2)-vh/2)/vh; /* -0.5..0.5 near centre */
      var amt=mobile?9:(img.closest(".lago-tailored")?30:17);
      var y=Math.max(-amt,Math.min(amt,-off*amt*1.6));
      img.style.setProperty("--py",y.toFixed(1)+"px");
    });
  }
  function kick(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
  window.addEventListener("scroll",kick,{passive:true});
  window.addEventListener("resize",kick,{passive:true});
  kick();

  /* ---- automation: why carousel auto-play ---- */
  var car=document.getElementById("lagoCarousel");
  if(car&&!reduced){
    var carVisible=false,carHoldUntil=0;
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(en){carVisible=en[0].isIntersecting;},{threshold:.25}).observe(car);
    }else carVisible=true;
    ["pointerenter","focusin"].forEach(function(ev){car.addEventListener(ev,function(){carHoldUntil=Date.now()+9000;});});
    car.addEventListener("pointerdown",function(){carHoldUntil=Date.now()+9000;},{passive:true});
    ["lagoPrev","lagoNext"].forEach(function(id){
      var b=document.getElementById(id);
      if(b)b.addEventListener("click",function(){carHoldUntil=Date.now()+9000;});
    });
    setInterval(function(){
      if(!carVisible||!isHome()||document.hidden||Date.now()<carHoldUntil)return;
      var rtl=document.documentElement.dir==="rtl";
      var max=car.scrollWidth-car.clientWidth;
      var pos=Math.abs(car.scrollLeft);
      if(pos>=max-12){car.scrollTo({left:0,behavior:"smooth"});return;}
      var step=Math.min(car.clientWidth*.72,780);
      car.scrollBy({left:(rtl?-step:step),behavior:"smooth"});
    },4600);
  }

  /* ---- automation: rotate hero hotspot highlight ---- */
  var spots=q(".hero3d-hotspot"),hero=document.getElementById("lagoHero3d");
  if(spots.length&&!reduced){
    var si=0,spotVisible=true,spotHold=false;
    if("IntersectionObserver" in window&&hero){
      new IntersectionObserver(function(en){spotVisible=en[0].isIntersecting;},{threshold:.15}).observe(hero);
    }
    spots.forEach(function(s){
      s.addEventListener("pointerenter",function(){spotHold=true;spots.forEach(function(x){x.classList.remove("sa-hot-active");});});
      s.addEventListener("pointerleave",function(){spotHold=false;});
      s.addEventListener("focus",function(){spotHold=true;});
      s.addEventListener("blur",function(){spotHold=false;});
    });
    setInterval(function(){
      if(!spotVisible||spotHold||!isHome()||document.hidden)return;
      if(hero&&hero.classList.contains("is-paused"))return;
      spots.forEach(function(x){x.classList.remove("sa-hot-active");});
      spots[si%spots.length].classList.add("sa-hot-active");
      si++;
    },2700);
  }
})();

/* ===== v20270102-1: full-view photos + professional catalog ===== */
(function(){
"use strict";
Object.assign(I18N.en,{catProContents:"Contents",catProPrice:"Price",catProStarting:"Starting from",catProFeatures:"Features",catProSpecs:"Specifications",catProOptions:"Options",catProView:"View details",catProFull:"Full view",catProClose:"Close",catProZoomIn:"Zoom in",catProZoomOut:"Zoom out",catProReset:"Reset",catProShowDesc:"Show descriptions",catProShowFeat:"Show features",catProShowSpecs:"Show specifications",catProPieces:"pieces",catProBack:"Visit our showroom",catProNote:"Every piece can be customized in size, material and colour. Contact AQIQ for a quotation."});
Object.assign(I18N.ar,{catProContents:"المحتويات",catProPrice:"السعر",catProStarting:"ابتداءً من",catProFeatures:"المميزات",catProSpecs:"المواصفات",catProOptions:"الخيارات",catProView:"عرض التفاصيل",catProFull:"عرض كامل",catProClose:"إغلاق",catProZoomIn:"تكبير",catProZoomOut:"تصغير",catProReset:"إعادة تعيين",catProShowDesc:"إظهار الوصف",catProShowFeat:"إظهار المميزات",catProShowSpecs:"إظهار المواصفات",catProPieces:"قطعة",catProBack:"زوروا معرضنا",catProNote:"يمكن تخصيص كل قطعة في المقاس والخامة واللون. تواصلوا مع عقيق لطلب عرض سعر."});
function proDetails(p){
 var base=(window.__AQIQ_PRODUCT_DETAILS||{})[p.id]||{};
 var d=Object.assign({},base,p.details||{});
 return d;
}
function proDesc(p,d){
 if(LANG==="ar"&&(d.longDescAr||p.descAr))return d.longDescAr||p.descAr;
 var s=d.longDesc||d.short||descOf(p)||p.description||"";
 return String(s).split(/\n\n+/)[0];
}
function proShort(p,d){
 if(LANG==="ar"&&p.detailAr)return p.detailAr;
 return p.detail||d.short||"";
}
function proSpecs(d){
 return (d.specs||[]).filter(function(x){return x&&!/^(dimensions|materials|الأبعاد|المواد)$/i.test(String(x).trim());});
}
function proOptions(d){
 return (d.groups||[]).map(function(g){return g.group+": "+(g.values||[]).slice(0,4).join(", ");}).filter(Boolean);
}
function show(key){return CAT_DL[key]!==false;}
function priceHtml(p,cls){
 if(!CAT_DL.showPrices)return "";
 var d=proDetails(p),start=Number(d.startingPrice||0),price=salePrice(p);
 var h='<div class="'+(cls||"cat-prod-prices")+'"><span><span class="cat-price-label">'+esc(t("catProPrice"))+'</span><b class="cat-prod-price">'+money(price)+'</b></span>';
 if(start&&start<price)h+='<span><span class="cat-price-label">'+esc(t("catProStarting"))+'</span><b class="cat-prod-start">'+money(start)+'</b></span>';
 return h+"</div>";
}
/* ----- full-view lightbox ----- */
var fv=null,fvScale=1,fvX=0,fvY=0;
function fvApply(){var img=fv&&fv.querySelector(".fv-img");if(img)img.style.transform="translate("+fvX+"px,"+fvY+"px) scale("+fvScale+")";}
function fvSet(s){fvScale=Math.min(4,Math.max(1,s));if(fvScale===1){fvX=0;fvY=0;}fvApply();}
function ensureFv(){
 if(fv)return fv;
 fv=document.createElement("div");fv.className="fv-overlay";fv.hidden=true;
 fv.setAttribute("role","dialog");fv.setAttribute("aria-modal","true");
 fv.innerHTML='<button class="fv-btn fv-close" type="button" data-fv-close aria-label="Close">✕</button>'
  +'<div class="fv-stage"><img class="fv-img" alt="" draggable="false"></div>'
  +'<div class="fv-bar"><h3 class="fv-title"></h3>'
  +'<button class="fv-btn" type="button" data-fv-out>−</button>'
  +'<button class="fv-btn" type="button" data-fv-reset></button>'
  +'<button class="fv-btn" type="button" data-fv-in>+</button>'
  +'<button class="fv-btn" type="button" data-fv-close></button></div>';
 document.body.appendChild(fv);
 fv.addEventListener("click",function(e){
  if(e.target.closest("[data-fv-close]")||e.target===fv)closeFv();
  else if(e.target.closest("[data-fv-in]"))fvSet(fvScale+0.5);
  else if(e.target.closest("[data-fv-out]"))fvSet(fvScale-0.5);
  else if(e.target.closest("[data-fv-reset]"))fvSet(1);
 });
 var stage=fv.querySelector(".fv-stage"),drag=null;
 stage.addEventListener("dblclick",function(){fvSet(fvScale>1?1:2);});
 stage.addEventListener("wheel",function(e){e.preventDefault();fvSet(fvScale+(e.deltaY<0?0.25:-0.25));},{passive:false});
 stage.addEventListener("pointerdown",function(e){drag={x:e.clientX-fvX,y:e.clientY-fvY};stage.setPointerCapture(e.pointerId);});
 stage.addEventListener("pointermove",function(e){if(!drag||fvScale===1)return;fvX=e.clientX-drag.x;fvY=e.clientY-drag.y;fvApply();});
 stage.addEventListener("pointerup",function(){drag=null;});
 stage.addEventListener("pointercancel",function(){drag=null;});
 document.addEventListener("keydown",function(e){if(fv&&!fv.hidden&&e.key==="Escape")closeFv();});
 return fv;
}
function openFv(src,title){
 ensureFv();fvScale=1;fvX=0;fvY=0;
 var img=fv.querySelector(".fv-img");img.src=src;img.alt=title||"";
 fv.querySelector(".fv-title").textContent=title||"";
 fv.querySelector("[data-fv-reset]").textContent=t("catProReset");
 fv.querySelectorAll("[data-fv-close]")[1].textContent=t("catProClose");
 fv.querySelector("[data-fv-in]").setAttribute("aria-label",t("catProZoomIn"));
 fv.querySelector("[data-fv-out]").setAttribute("aria-label",t("catProZoomOut"));
 fvApply();fv.hidden=false;document.body.style.overflow="hidden";
}
function closeFv(){if(!fv)return;fv.hidden=true;document.body.style.overflow="";}
window.__aqiqFullView=openFv;
var FV_SEL=".card .ph img,.modal-card .ph img,.pd-main-img,.cat-prod-photo img,.cat-shop-item img,.catalog-card .cat-ph img,.cat-thumbs img,.dash-row img,.cart-item img,.lb-stage img.main,.design-card .ph img";
document.addEventListener("click",function(e){
 var img=e.target.closest?e.target.closest(FV_SEL):null;
 if(!img)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 openFv(img.currentSrc||img.src,img.alt||"");
},true);
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-cat-detail]"):null;
 if(b&&typeof openModal==="function")openModal(b.dataset.catDetail);
});
/* ----- professional web catalog ----- */
function productCard(p){
 var d=proDetails(p),feats=(d.features||[]).slice(0,4),specs=proSpecs(d).slice(0,5),opts=proOptions(d).slice(0,3);
 var desc=proDesc(p,d);if(desc.length>300)desc=desc.slice(0,297)+"…";
 return '<article class="cat-prod">'
  +'<button class="cat-prod-photo" type="button" aria-label="'+esc(t("catProFull"))+": "+esc(prodName(p))+'"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(prodName(p))+'" loading="lazy" onerror="this.onerror=null;this.src=window.__AQIQ_ASSETS.i0">'
  +(p.badge?'<span class="cat-prod-badge">'+esc(badgeName(p.badge))+'</span>':"")
  +'<span class="cat-prod-zoom">⛶ '+esc(t("catProFull"))+'</span></button>'
  +'<div class="cat-prod-body"><span class="cat-prod-cat">'+esc(catName(p.category))+'</span><h4>'+esc(prodName(p))+'</h4>'
  +(proShort(p,d)?'<p class="cat-prod-detail">'+esc(proShort(p,d))+'</p>':"")
  +(show("showDesc")&&desc?'<p class="cat-prod-desc">'+esc(desc)+'</p>':"")
  +(show("showFeatures")&&feats.length?'<h5>'+esc(t("catProFeatures"))+'</h5><ul>'+feats.map(function(f){return "<li>"+esc(f)+"</li>";}).join("")+"</ul>":"")
  +(show("showSpecs")&&specs.length?'<h5>'+esc(t("catProSpecs"))+'</h5><ul class="cat-prod-specs">'+specs.map(function(s){return "<li>"+esc(s)+"</li>";}).join("")+"</ul>":"")
  +(opts.length?'<p class="cat-prod-options"><b>'+esc(t("catProOptions"))+":</b> "+esc(opts.join(" · "))+"</p>":"")
  +priceHtml(p)
  +'<div class="cat-prod-actions"><button class="btn btn-gold" type="button" data-cat-detail="'+esc(p.id)+'">'+esc(t("catProView"))+'</button></div>'
  +"</div></article>";
}
renderFullCatalog=function(){
 if(typeof CAT_DL==="undefined"||typeof CAT_SERVICES==="undefined")return;
 var box=document.getElementById("catalogFull");if(!box)return;
 var prods=catDlProducts(),svcs=catDlServices(),boards=CATALOG.filter(function(b){return !b.hidden;});
 var cats=[];prods.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category);});
 var ttl=document.getElementById("catFullTitle");if(ttl)ttl.textContent=catDlTitle();
 var sub=document.getElementById("catFullSubtitle");if(sub)sub.textContent=catDlSubtitle();
 var st=document.getElementById("catFullStats");if(st)st.textContent=prods.length+" "+t("catDlItems")+" · "+cats.length+" "+t("catDlCats")+" · "+svcs.length+" "+t("catDlSvc")+" · "+boards.length+" "+t("catDlBoards");
 var cbox=document.getElementById("catalogCategories");
 if(cbox){cbox.className="cat-toc";cbox.innerHTML='<span class="cat-cat-chip">'+esc(t("catProContents"))+"</span>"+cats.map(function(c,i){
   var n=prods.filter(function(p){return p.category===c;}).length;
   return '<a href="#cat-cat-'+i+'">'+esc(catName(c))+" <b>"+n+"</b></a>";}).join("")
   +'<a href="#catalogServices">'+esc(t("catServicesHead"))+" <b>"+svcs.length+"</b></a>"
   +'<a href="#catalogGrid">'+esc(t("catBoardsHead"))+" <b>"+boards.length+"</b></a>";}
 var pbox=document.getElementById("catalogProducts");
 if(pbox)pbox.innerHTML=cats.map(function(cat,i){
   var list=prods.filter(function(p){return p.category===cat;});
   return '<section class="cat-cat-section" id="cat-cat-'+i+'"><div class="cat-cat-head"><h4>'+esc(catName(cat))+'</h4><span>'+list.length+" "+esc(t("catProPieces"))+'</span></div><div class="cat-pro-grid">'
    +list.map(productCard).join("")+"</div></section>";
 }).join("");
 var sbox=document.getElementById("catalogServices");
 if(sbox)sbox.innerHTML=svcs.map(function(s,i){
  return '<article class="cat-svc"><div class="cat-svc-num">'+("0"+(i+1)).slice(-2)+'</div><h4>'+esc(svcTitle(s))+'</h4><p>'+esc(svcDesc(s))+'</p><ul>'+svcIncludes(s).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul></article>";
 }).join("");
};
/* ----- professional downloadable catalog (PDF print + HTML, same design) ----- */
function docCard(p){
 var d=proDetails(p),feats=(d.features||[]).slice(0,4),specs=proSpecs(d).slice(0,5),opts=proOptions(d).slice(0,3);
 var desc=proDesc(p,d);if(desc.length>320)desc=desc.slice(0,317)+"…";
 return '<article class="card"><div class="ph"><img src="'+esc(importedSrc(p.image))+'" alt="'+esc(prodName(p))+'">'
  +(p.badge?'<span class="badge">'+esc(badgeName(p.badge))+'</span>':"")+'</div><div class="body">'
  +'<p class="cat">'+esc(catName(p.category))+'</p><h4>'+esc(prodName(p))+'</h4>'
  +(proShort(p,d)?'<p class="detail">'+esc(proShort(p,d))+'</p>':"")
  +(show("showDesc")&&desc?'<p class="desc">'+esc(desc)+'</p>':"")
  +(show("showFeatures")&&feats.length?'<h5>'+esc(t("catProFeatures"))+'</h5><ul>'+feats.map(function(f){return "<li>"+esc(f)+"</li>";}).join("")+"</ul>":"")
  +(show("showSpecs")&&specs.length?'<h5>'+esc(t("catProSpecs"))+'</h5><ul class="specs">'+specs.map(function(s){return "<li>"+esc(s)+"</li>";}).join("")+"</ul>":"")
  +(opts.length?'<p class="opts"><b>'+esc(t("catProOptions"))+":</b> "+esc(opts.join(" · "))+"</p>":"")
  +priceHtml(p,"prices")+"</div></article>";
}
catalogHtmlDoc=function(forPrint){
 var prods=catDlProducts(),svcs=catDlServices(),boards=CATALOG.filter(function(b){return !b.hidden;});
 var logo=(window.__AQIQ_LOGO&&window.__AQIQ_LOGO.light)||"";
 var c=(typeof CONTACT!=="undefined"&&CONTACT)?CONTACT:{};
 var cats=[];prods.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category);});
 var css='@page{size:A4;margin:13mm;@bottom-center{content:"AQIQ Furniture & Designs · " counter(page) " / " counter(pages);font:11px Georgia,serif;color:#8a6a2f}}'
  +'*{box-sizing:border-box}body{font-family:Georgia,"Times New Roman",serif;color:#241b0f;margin:0;background:#f7f2e7;line-height:1.5}'
  +'.cover{min-height:94vh;display:flex;flex-direction:column;justify-content:center;padding:52px;background:radial-gradient(900px 500px at 85% -10%,#3a2c14,#0d0c0a 60%);color:#f2ead9;page-break-after:always}'
  +'.cover img.logo{width:300px;max-width:72%;filter:invert(1) brightness(1.6);margin-bottom:30px}.cover .ph{background:#f7f1e3;border-radius:18px;padding:12px;margin:22px 0}.cover img.hero{width:100%;height:42vh;object-fit:contain;display:block}'
  +'.cover h1{font-size:52px;line-height:1.05;margin:0 0 12px;font-weight:500}.cover p{font-size:17px;opacity:.88;max-width:640px}.gold{color:#c9a45c;letter-spacing:.08em;text-transform:uppercase;font-size:13px}'
  +'section{padding:30px 38px}.toc{page-break-after:always}.toc h2,.spread h2{font-size:34px;font-weight:500;border-bottom:2px solid #c9a45c;padding-bottom:10px;margin:0 0 18px}'
  +'.toc-row{display:flex;justify-content:space-between;gap:16px;padding:13px 2px;border-bottom:1px solid #e0d2b2;font-size:18px}.toc-row b{color:#8a6a2f}'
  +'.spread{page-break-before:always}.spread .count{color:#8a6a2f;letter-spacing:.1em;text-transform:uppercase;font-size:12px;margin:-8px 0 18px}'
  +'.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.card{background:#fffdf7;border:1px solid #e4d9c3;border-radius:16px;overflow:hidden;page-break-inside:avoid;display:flex;flex-direction:column}'
  +'.card .ph{position:relative;background:linear-gradient(145deg,#fbf7ec,#f1e7d2);height:215px}.card .ph img{width:100%;height:100%;object-fit:contain;display:block;padding:12px}'
  +'.badge{position:absolute;top:10px;inset-inline-start:10px;background:#c9a45c;color:#171207;font:700 10px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;border-radius:999px;padding:4px 10px}'
  +'.card .body{padding:15px 17px 17px;display:flex;flex-direction:column;gap:6px;flex:1}.card h4{margin:0;font-size:23px;font-weight:500;line-height:1.12}'
  +'.card .cat{margin:0;color:#8a6a2f;font:800 10.5px system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}.card .detail{margin:0;font-weight:bold;font-size:13.5px}'
  +'.card .desc{margin:0;font-size:12.5px;opacity:.85}.card h5{margin:7px 0 1px;font:800 10.5px system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;color:#8a6a2f}'
  +'.card ul{margin:0;padding-inline-start:16px;font-size:12px}.card ul.specs{list-style:none;padding:0}.card ul.specs li{border-bottom:1px dashed #e4d9c3;padding:2px 0}'
  +'.card .opts{margin:4px 0 0;font-size:11.5px;opacity:.85}.prices{margin-top:auto;padding-top:10px;border-top:1px solid #e4d9c3;display:flex;gap:18px;flex-wrap:wrap}'
  +'.cat-price-label{display:block;font:700 9.5px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.65}.cat-prod-price{color:#8a6a2f;font-size:19px}.cat-prod-start{font-size:14px}'
  +'.svc{background:#fffdf7;border:1px solid #e4d9c3;border-radius:16px;padding:20px 22px;margin:0 0 14px;page-break-inside:avoid}.svc .num{font-size:36px;color:#c9a45c;line-height:1}.svc h4{margin:4px 0 6px;font-size:24px;font-weight:500}.svc p{margin:0;opacity:.85}.svc ul{margin:10px 0 0;padding-inline-start:18px}'
  +'.foot{padding:44px 38px;background:#0d0c0a;color:#f2ead9;page-break-before:always}.foot h2{font-size:34px;font-weight:500;color:#e6c987;margin:0 0 14px}.foot p{margin:5px 0}.foot a{color:#e6c987}'
  +'@media(max-width:700px){.grid{grid-template-columns:1fr}section{padding:22px 16px}.cover{padding:30px 20px}.cover h1{font-size:38px}}'
  +'@media print{body{background:#fff}.cover{min-height:auto;height:268mm}.toc{min-height:250mm}}';
 var h='<!doctype html><html lang="'+LANG+'" dir="'+(LANG==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(catDlTitle())+' — AQIQ</title><style>'+css+'</style></head><body>'
  +'<div class="cover">'+(logo?'<img class="logo" src="'+esc(logo)+'" alt="AQIQ Furniture & Designs">':"")
  +'<p class="gold">'+esc(t("catalogEyebrow"))+'</p><h1>'+esc(catDlTitle())+'</h1><p>'+esc(catDlSubtitle())+'</p>'
  +'<div class="ph"><img class="hero" src="'+esc(catDlCoverSrc())+'" alt=""></div>'
  +'<p class="gold">'+prods.length+" "+esc(t("catDlItems"))+" · "+cats.length+" "+esc(t("catDlCats"))+" · "+svcs.length+" "+esc(t("catDlSvc"))+" · "+boards.length+" "+esc(t("catDlBoards"))+"</p></div>";
 h+='<section class="toc"><h2>'+esc(t("catProContents"))+'</h2>'
  +cats.map(function(cat){return '<div class="toc-row"><span>'+esc(catName(cat))+'</span><b>'+prods.filter(function(p){return p.category===cat;}).length+" "+esc(t("catProPieces"))+"</b></div>";}).join("")
  +'<div class="toc-row"><span>'+esc(t("catServicesHead"))+'</span><b>'+svcs.length+"</b></div>"
  +(boards.length?'<div class="toc-row"><span>'+esc(t("catBoardsHead"))+'</span><b>'+boards.length+"</b></div>":"")
  +'<div class="toc-row"><span>'+esc(t("catDlContact"))+'</span><b>AQIQ</b></div>'
  +'<p style="margin-top:22px;opacity:.8">'+esc(t("catProNote"))+"</p></section>";
 cats.forEach(function(cat){
  var list=prods.filter(function(p){return p.category===cat;});
  h+='<section class="spread"><h2>'+esc(catName(cat))+'</h2><p class="count">'+list.length+" "+esc(t("catProPieces"))+'</p><div class="grid">'+list.map(docCard).join("")+"</div></section>";
 });
 h+='<section class="spread"><h2>'+esc(t("catServicesHead"))+'</h2>'+svcs.map(function(s,i){
  return '<article class="svc"><div class="num">'+("0"+(i+1)).slice(-2)+'</div><h4>'+esc(svcTitle(s))+'</h4><p>'+esc(svcDesc(s))+'</p><ul>'+svcIncludes(s).map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul></article>";
 }).join("")+"</section>";
 if(boards.length)h+='<section class="spread"><h2>'+esc(t("catBoardsHead"))+'</h2><div class="grid">'+boards.map(function(b){
  var items=(typeof catProducts==="function"?catProducts(b):[]).map(function(p){return prodName(p);}).join(" · ");
  return '<article class="card"><div class="ph"><img src="'+esc(catImgSrc(b.image))+'" alt="'+esc(catTitle(b))+'"></div><div class="body"><p class="cat">'+esc(catStyleName(b.style))+" · "+esc(catRoomName(b))+'</p><h4>'+esc(catTitle(b))+'</h4><p class="desc">'+esc(catDesc(b))+"</p>"
   +(items?'<p class="opts"><b>'+esc(t("catalogShopLook"))+":</b> "+esc(items)+"</p>":"")
   +(CAT_DL.showPrices?'<div class="prices"><span><span class="cat-price-label">'+esc(t("catalogLookTotal"))+'</span><b class="cat-prod-price">'+money(catTotal(b))+"</b></span></div>":"")
   +"</div></article>";
 }).join("")+"</div></section>";
 h+='<div class="foot"><h2>'+esc(t("catProBack"))+'</h2><p><b>'+esc(c.business||"AQIQ Furniture & Designs")+'</b></p><p>'+esc([c.address,c.city].filter(Boolean).join(", "))+'</p><p dir="ltr">'+esc(c.phone||"")+(c.email?" · "+esc(c.email):"")+'</p><p>'+esc(c.hours||"")+'</p><p style="opacity:.75;margin-top:18px">'+esc(t("catDlGenerated"))+"</p></div>";
 if(forPrint)h+='<script>window.addEventListener("load",function(){setTimeout(function(){window.print();},700);});<\/script>';
 return h+"</body></html>";
};
window.__aqiqCatalogHtml=function(){return catalogHtmlDoc(false);};
/* ----- dashboard toggles for catalog data sections ----- */
(function(){
 var form=document.getElementById("catalogDownloadForm");if(!form)return;
 var wrap=document.createElement("div");wrap.className="cat-dl-toggles";
 [["showDesc","catProShowDesc"],["showFeatures","catProShowFeat"],["showSpecs","catProShowSpecs"]].forEach(function(pair){
  var lab=document.createElement("label");
  var cb=document.createElement("input");cb.type="checkbox";cb.checked=CAT_DL[pair[0]]!==false;cb.dataset.catdlToggle=pair[0];
  var sp=document.createElement("span");sp.textContent=t(pair[1]);
  lab.appendChild(cb);lab.appendChild(sp);wrap.appendChild(lab);
 });
 var btns=form.querySelector(".form-btns");form.insertBefore(wrap,btns||null);
 wrap.addEventListener("change",function(e){
  var cb=e.target.closest("[data-catdl-toggle]");if(!cb)return;
  CAT_DL[cb.dataset.catdlToggle]=cb.checked;saveCatDl();renderFullCatalog();
 });
 form.addEventListener("submit",function(){
  /* keep toggles through the existing save handler */
  setTimeout(function(){
   wrap.querySelectorAll("[data-catdl-toggle]").forEach(function(cb){CAT_DL[cb.dataset.catdlToggle]=cb.checked;});
   saveCatDl();renderFullCatalog();
  },0);
 });
})();
renderFullCatalog();
})();

/* ===== v20270102-1: 5 selectable catalog designs (dashboard-managed, preview) ===== */
(function(){
"use strict";
Object.assign(I18N.en,{catDesignHead:"Catalog design (choose 1 of 20)",catDesignText:"Select a design — it applies to the website Catalog tab, the downloadable PDF/HTML catalog and the WhatsApp catalog. Preview it on the website before publishing.",catDesignPreview:"Preview catalog on website",catDesignActive:"Active design",catDesignSelect:"Select design",catDesignSaved:"Catalog design saved ✦",
catDesignLuxury:"1 · Luxury Dark Gold",catDesignLuxuryD:"Dark spread, large 2-column cards, gold lines, elegant serif.",
catDesignClassic:"2 · Classic Price List",catDesignClassicD:"Cream price-list rows — photo, details and price in a clear table.",
catDesignMinimal:"3 · Modern Minimal Grid",catDesignMinimalD:"White 4-column grid, small cards, name and price only.",
catDesignEditorial:"4 · Editorial Magazine",catDesignEditorialD:"Magazine lookbook — huge photos, big headlines, burgundy accent.",
catDesignHeritage:"5 · Saudi Heritage Green & Gold",catDesignHeritageD:"Saudi story style — deep green, gold pattern borders, crafted feel.",
catDesignDetails:"6 · Details First, Big Photo",catDesignDetailsD:"All details first, then a big full photo below.",
catDesignBigphoto:"7 · Big Photo First",catDesignBigphotoD:"One huge photo first, details below — showroom poster style.",
catDesignSplit:"8 · Split 50/50",catDesignSplitD:"Photo left, details right, clean two halves.",
catDesignSplitrev:"9 · Split Reversed Teal",catDesignSplitrevD:"Details left, photo right, deep teal accent.",
catDesignGallery:"10 · Gallery Grid",catDesignGalleryD:"Three-column gallery, photo-led, short details.",
catDesignCompact:"11 · Compact List",catDesignCompactD:"Small thumb rows — fast price-list browsing.",
catDesignShowcase:"12 · Showcase Center",catDesignShowcaseD:"Centered text under a tall showcase photo.",
catDesignNoir:"13 · Noir Black & White",catDesignNoirD:"Black and white, grayscale photos, bold type.",
catDesignSand:"14 · Desert Sand",catDesignSandD:"Staggered arch-photo masonry, warm sand.",
catDesignRoyal:"15 · Royal Navy & Gold",catDesignRoyalD:"Centered double-frame navy & gold formal.",
catDesignRose:"16 · Rose Blush",catDesignRoseD:"Alternating blush rows, pill photos.",
catDesignForest:"17 · Forest Botanical",catDesignForestD:"Botanical leaf-corner grid, featured first.",
catDesignSlate:"18 · Slate Modern",catDesignSlateD:"Mono table rows, sharp slate price list.",
catDesignTerracotta:"19 · Terracotta Warm",catDesignTerracottaD:"Zigzag offset arch cards, clay tones.",
catDesignMarble:"20 · Marble White & Gold",catDesignMarbleD:"Single-column framed marble showcase."});
Object.assign(I18N.ar,{catDesignHead:"تصميم الكتالوج (اختر ١ من ٢٠)",catDesignText:"اختر تصميماً — يُطبق على تبويب الكتالوج في الموقع والكتالوج القابل للتنزيل PDF/HTML وكتالوج واتساب. عاينه على الموقع قبل النشر.",catDesignPreview:"معاينة الكتالوج على الموقع",catDesignActive:"التصميم النشط",catDesignSelect:"اختيار التصميم",catDesignSaved:"تم حفظ تصميم الكتالوج ✦",
catDesignLuxury:"١ · فخامة داكنة ذهبية",catDesignLuxuryD:"فحمي داكن وخطوط ذهبية وخط أنيق — مظهر معرض فاخر.",
catDesignClassic:"٢ · كلاسيكي كريمي نظيف",catDesignClassicD:"كريمي دافئ وبني ناعم، كلاسيكي وهادئ.",
catDesignMinimal:"٣ · أبيض عصري بسيط",catDesignMinimalD:"أبيض وأسود ورمادي، خط عصري نظيف.",
catDesignEditorial:"٤ · مجلة تحريرية",catDesignEditorialD:"أسلوب مجلة، عناوين كبيرة، لمسة عنابية.",
catDesignHeritage:"٥ · تراث سعودي أخضر وذهبي",catDesignHeritageD:"أخضر عميق مع ذهبي مستوحى من التراث السعودي.",
catDesignDetails:"٦ · التفاصيل أولاً ثم صورة كبيرة",catDesignDetailsD:"كل التفاصيل أولاً ثم صورة كبيرة كاملة.",
catDesignBigphoto:"٧ · صورة كبيرة أولاً",catDesignBigphotoD:"صورة ضخمة أولاً ثم التفاصيل.",
catDesignSplit:"٨ · مقسوم نصفين",catDesignSplitD:"الصورة يسار والتفاصيل يمين.",
catDesignSplitrev:"٩ · مقسوم معكوس فيروزي",catDesignSplitrevD:"التفاصيل يسار والصورة يمين.",
catDesignGallery:"١٠ · شبكة معرض",catDesignGalleryD:"معرض ثلاثي الأعمدة يركز على الصورة.",
catDesignCompact:"١١ · قائمة مدمجة",catDesignCompactD:"صفوف صغيرة لتصفح سريع.",
catDesignShowcase:"١٢ · عرض مركزي",catDesignShowcaseD:"نص في المنتصف تحت صورة طويلة.",
catDesignNoir:"١٣ · أسود وأبيض",catDesignNoirD:"أبيض وأسود وصور رمادية.",
catDesignSand:"١٤ · رمال صحراوية",catDesignSandD:"ألوان رملية دافئة وبطاقات ناعمة.",
catDesignRoyal:"١٥ · كحلي ملكي وذهبي",catDesignRoyalD:"كحلي مع خطوط ذهبية رسمية.",
catDesignRose:"١٦ · وردي ناعم",catDesignRoseD:"وردي هادئ وأنيق.",
catDesignForest:"١٧ · أخضر نباتي",catDesignForestD:"أخضر طبيعي فاتح.",
catDesignSlate:"١٨ · رمادي عصري",catDesignSlateD:"رمادي مزرق بحواف حادة عصرية.",
catDesignTerracotta:"١٩ · طيني دافئ",catDesignTerracottaD:"ألوان طينية دافئة.",
catDesignMarble:"٢٠ · رخام أبيض وذهبي",catDesignMarbleD:"مظهر رخام أبيض وإطارات ذهبية."});
var DESIGNS=[
 {id:"luxury",name:"catDesignLuxury",desc:"catDesignLuxuryD"},
 {id:"classic",name:"catDesignClassic",desc:"catDesignClassicD"},
 {id:"minimal",name:"catDesignMinimal",desc:"catDesignMinimalD"},
 {id:"editorial",name:"catDesignEditorial",desc:"catDesignEditorialD"},
 {id:"heritage",name:"catDesignHeritage",desc:"catDesignHeritageD"},
 {id:"details",name:"catDesignDetails",desc:"catDesignDetailsD"},
 {id:"bigphoto",name:"catDesignBigphoto",desc:"catDesignBigphotoD"},
 {id:"split",name:"catDesignSplit",desc:"catDesignSplitD"},
 {id:"splitrev",name:"catDesignSplitrev",desc:"catDesignSplitrevD"},
 {id:"gallery",name:"catDesignGallery",desc:"catDesignGalleryD"},
 {id:"compact",name:"catDesignCompact",desc:"catDesignCompactD"},
 {id:"showcase",name:"catDesignShowcase",desc:"catDesignShowcaseD"},
 {id:"noir",name:"catDesignNoir",desc:"catDesignNoirD"},
 {id:"sand",name:"catDesignSand",desc:"catDesignSandD"},
 {id:"royal",name:"catDesignRoyal",desc:"catDesignRoyalD"},
 {id:"rose",name:"catDesignRose",desc:"catDesignRoseD"},
 {id:"forest",name:"catDesignForest",desc:"catDesignForestD"},
 {id:"slate",name:"catDesignSlate",desc:"catDesignSlateD"},
 {id:"terracotta",name:"catDesignTerracotta",desc:"catDesignTerracottaD"},
 {id:"marble",name:"catDesignMarble",desc:"catDesignMarbleD"}];
function designId(){var d=CAT_DL&&CAT_DL.design;return DESIGNS.some(function(x){return x.id===d;})?d:"luxury";}
function designName(id){var d=DESIGNS.filter(function(x){return x.id===(id||designId());})[0]||DESIGNS[0];return t(d.name);}
window.__aqiqCatDesignName=function(){return designName();};
window.__aqiqCatalogDesigns=DESIGNS.map(function(d){return d.id;});
/* one-time: ensure highlighted services (indoor/outdoor/furniture/electrical/mechanical) are in catalog */
if(!CAT_DL.design){CAT_DL.design="luxury";
 if(Array.isArray(CAT_DL.serviceIds)){["indoor","outdoor","furniture","electrical","mechanical"].forEach(function(id){if(CAT_DL.serviceIds.indexOf(id)<0)CAT_DL.serviceIds.push(id);});}
 saveCatDl();}
function applyDesign(){
 var id=designId();
 var sec=document.getElementById("catalog");if(sec)sec.setAttribute("data-cat-design",id);
 var full=document.getElementById("catalogFull");if(full)full.setAttribute("data-cat-design",id);
 var badge=document.getElementById("catDesignBadge");
 if(!badge){var bar=document.querySelector(".cat-download-bar > div");if(bar){badge=document.createElement("p");badge.id="catDesignBadge";badge.className="cat-design-badge";bar.appendChild(badge);}}
 if(badge)badge.textContent=t("catDesignActive")+": "+designName(id);
 document.querySelectorAll("[data-cat-design-card]").forEach(function(card){
  var on=card.getAttribute("data-cat-design-card")===id;
  card.classList.toggle("is-active",on);card.setAttribute("aria-checked",on?"true":"false");
  var st=card.querySelector(".cat-design-state");if(st)st.textContent=on?t("catDesignActive"):t("catDesignSelect");
 });
}
var _render=renderFullCatalog;
renderFullCatalog=function(){_render();applyDesign();};
/* downloadable catalog theme */
var DOC_CSS={
 luxury:".cover{text-align:center}.cover img.logo{margin-inline:auto}.cover p{margin-inline:auto}.grid{gap:22px}.card .ph{height:260px}.toc-row{letter-spacing:.04em}body{background:#111009;color:#f2ead9}.cover{background:radial-gradient(900px 500px at 85% -10%,#3a2c14,#0d0c0a 60%);color:#f2ead9}.toc,.spread{background:#17130c;color:#f2ead9}.card,.svc{background:#201a10;border-color:#4a3a1c;color:#f2ead9}.card .ph{background:linear-gradient(145deg,#fbf7ec,#e9dcc0)}.toc-row{border-color:#4a3a1c}.foot{background:#0d0c0a}",
 classic:".grid{grid-template-columns:1fr;gap:0}.card{flex-direction:row;border-radius:0;border:0;border-bottom:1px solid #d8c9a3;background:transparent}.card .ph{width:220px;flex:none;height:170px}.card .body{flex:1}.prices{margin-left:auto;text-align:right}.cover{text-align:left;border-left:14px solid #8a6a2f}.toc-row{font-family:system-ui,sans-serif}.svc{border-radius:0;border:0;border-bottom:1px solid #d8c9a3;background:transparent}body{background:#f7f1e3;color:#3a2c1c;font-family:Georgia,serif}.cover{background:linear-gradient(150deg,#fbf7ec,#eadfc6);color:#3a2c1c}.cover img.logo{filter:none}.cover .gold{color:#8a6a2f}.card,.svc{background:#fffdf7;border-color:#e0d2b2;border-radius:18px}.foot{background:#3a2c1c;color:#f7f1e3}",
 minimal:".grid{grid-template-columns:repeat(3,1fr);gap:10px}.card .ph{height:140px}.card .desc,.card ul,.card .opts,.card h5{display:none}.card h4{font-size:16px;font-weight:700}.cover{text-align:left}.svc{display:inline-block;width:48%;vertical-align:top;margin:0 1% 10px 0}body{background:#fff;color:#111;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}.cover{background:#fff;color:#111;border-bottom:6px solid #111}.cover img.logo{filter:none}.cover h1{font-weight:800;letter-spacing:-.02em}.gold{color:#555}.toc h2,.spread h2{border-color:#111;font-weight:800}.card,.svc{background:#fff;border:1px solid #ddd;border-radius:6px;box-shadow:none}.card .ph{background:#f4f4f4}.card .cat,.card h5,.cat-prod-price,.svc .num{color:#111}.badge{background:#111;color:#fff}.foot{background:#111;color:#fff}",
 editorial:".grid{grid-template-columns:1fr;gap:34px}.card{flex-direction:row;align-items:stretch}.card:nth-child(even){flex-direction:row-reverse}.card .ph{width:58%;flex:none;height:340px}.card .body{justify-content:center}.cover{text-align:left}.cover img.hero{height:52vh}.svc{border:0;border-left:6px solid #6d1f2c;background:transparent}body{background:#faf7f2;color:#1c1714;font-family:Georgia,serif}.cover{background:#faf7f2;color:#1c1714;border-top:14px solid #6d1f2c}.cover img.logo{filter:none}.cover h1{font-size:68px;font-style:italic}.gold{color:#6d1f2c}.toc h2,.spread h2{font-size:44px;font-style:italic;border-color:#6d1f2c}.grid{grid-template-columns:1fr 1fr;gap:26px}.card,.svc{background:transparent;border:0;border-top:3px solid #1c1714;border-radius:0}.card .ph{background:#efe7da;height:260px}.card h4{font-size:30px}.card .cat,.card h5,.cat-prod-price,.svc .num{color:#6d1f2c}.badge{background:#6d1f2c;color:#fff;border-radius:0}.foot{background:#6d1f2c;color:#fff}",
 heritage:".cover{text-align:center}.cover img.logo{margin-inline:auto}.toc{border:6px double #c9a45c;margin:24px}.spread h2{text-align:center}.card{border-radius:4px;outline:1px solid #c9a45c;outline-offset:-7px}.svc{border-radius:4px;outline:1px solid #c9a45c;outline-offset:-7px}body{background:#f4efe0;color:#173b2d}.cover{background:radial-gradient(800px 460px at 85% -10%,#1d5c43,#0f3d2e 62%);color:#f4efe0;border-bottom:8px solid #c9a45c}.card,.svc{background:#fffdf4;border:1px solid #cbbd8f;border-top:5px solid #14532d;border-radius:14px}.card .ph{background:linear-gradient(145deg,#fbf7ec,#e3ecd9)}.toc h2,.spread h2{border-color:#14532d;color:#0f3d2e}.card .cat,.card h5,.cat-prod-price,.svc .num{color:#14532d}.badge{background:#14532d;color:#f4efe0}.foot{background:#0f3d2e;color:#f4efe0}",
 details:".grid{grid-template-columns:1fr 1fr;gap:24px}.card{flex-direction:column-reverse}.card .ph{height:340px;width:100%}body{background:#fbf6ea;color:#33241a}.cover{background:linear-gradient(150deg,#fffdf7,#f0e2c4);color:#33241a}.cover img.logo{filter:none}.card,.svc{background:#fffdf7;border-color:#e3d3ae}.gold{color:#9a6a2f}.foot{background:#33241a;color:#fbf6ea}",
 bigphoto:".grid{grid-template-columns:1fr;gap:30px}.card .ph{height:460px}body{background:#141210;color:#f5efe4}.cover{background:#141210;color:#f5efe4}.card,.svc{background:#1e1a16;border-color:#453a28;color:#f5efe4}.gold{color:#d8b36a}.foot{background:#0d0c0a}",
 split:".grid{grid-template-columns:1fr;gap:20px}.card{flex-direction:row}.card .ph{width:50%;flex:none;height:320px}.card .body{flex:1;justify-content:center}body{background:#fff;color:#17303a}.cover{background:#fff;color:#17303a;border-bottom:6px solid #0f766e}.cover img.logo{filter:none}.card,.svc{background:#f7f9f9;border-color:#cfe0dd}.gold{color:#0f766e}.foot{background:#0d2f2c;color:#fff}",
 splitrev:".grid{grid-template-columns:1fr;gap:20px}.card{flex-direction:row-reverse}.card .ph{width:50%;flex:none;height:320px}.card .body{flex:1;justify-content:center}body{background:#eef6f5;color:#0d2f2c}.cover{background:#0d2f2c;color:#eef6f5}.card,.svc{background:#fff;border-color:#bcd8d3}.gold{color:#0f766e}.foot{background:#0d2f2c;color:#fff}",
 gallery:".grid{grid-template-columns:repeat(3,1fr);gap:14px}.card .ph{height:230px}.card .desc,.card ul,.card h5{display:none}body{background:#fafafa;color:#1a1a1a}.cover{background:#fafafa;color:#1a1a1a}.cover img.logo{filter:none}.card,.svc{background:#fff;border-color:#e5e0d8}.gold{color:#b45309}.foot{background:#1a1a1a;color:#fff}",
 compact:".grid{grid-template-columns:1fr;gap:6px}.card{flex-direction:row;align-items:center}.card .ph{width:140px;flex:none;height:110px}.card .desc,.card ul,.card h5,.card .opts{display:none}body{background:#f3f4f6;color:#22262b;font-family:system-ui,sans-serif}.cover{background:#fff;color:#22262b}.cover img.logo{filter:none}.card,.svc{background:#fff;border-color:#d9dee6;border-radius:8px}.gold{color:#475569}.foot{background:#22262b;color:#fff}",
 showcase:".grid{grid-template-columns:1fr 1fr;gap:26px}.card .ph{height:340px}.card .body{align-items:center;text-align:center}body{background:#fdfaf3;color:#2b2118}.cover{background:#fdfaf3;color:#2b2118;text-align:center}.cover img.logo{filter:none;margin-inline:auto}.card,.svc{background:#fff;border-color:#ead9b0;border-radius:24px}.gold{color:#a16207}.foot{background:#2b2118;color:#fdfaf3}",
 noir:".grid{grid-template-columns:1fr 1fr;gap:18px}.card .ph img{filter:grayscale(1) contrast(1.08)}body{background:#0a0a0a;color:#f5f5f5}.cover{background:#0a0a0a;color:#f5f5f5}.card,.svc{background:#161616;border-color:#3a3a3a;border-radius:0;color:#f5f5f5}.gold{color:#fff}.foot{background:#000;color:#fff}",
 sand:".grid{grid-template-columns:repeat(3,1fr);gap:16px;align-items:start}.card:nth-child(even){margin-top:34px}.card .ph{height:300px;border-radius:999px 999px 18px 18px;overflow:hidden}body{background:#f3e5cf;color:#4a3220}.cover{background:linear-gradient(150deg,#fdf6e9,#ecd9b8);color:#4a3220}.cover img.logo{filter:none}.card,.svc{background:#fdf6e9;border-color:#dec39a;border-radius:28px}.gold{color:#b0793f}.foot{background:#4a3220;color:#f3e5cf}",
 royal:".grid{grid-template-columns:1fr 1fr;gap:22px}.card{text-align:center;border:3px double #d8b36a}.card .body{align-items:center}.card .ph{height:280px;margin:14px;border:1px solid #d8b36a}body{background:#0e1a33;color:#eef2fb}.cover{background:radial-gradient(800px 460px at 85% -10%,#1d3a6e,#0e1a33 62%);color:#eef2fb}.card,.svc{background:#16264a;border-color:#33507f;color:#eef2fb}.gold{color:#d8b36a}.foot{background:#081226;color:#eef2fb}",
 rose:".grid{grid-template-columns:1fr;gap:16px}.card{flex-direction:row;align-items:center}.card:nth-child(even){flex-direction:row-reverse}.card .ph{width:38%;flex:none;height:240px;border-radius:999px;overflow:hidden;margin:14px}body{background:#fdf1f2;color:#4a2430}.cover{background:linear-gradient(150deg,#fff,#fbe3e7);color:#4a2430}.cover img.logo{filter:none}.card,.svc{background:#fff;border-color:#f0ccd3;border-radius:20px}.gold{color:#be5a72}.foot{background:#4a2430;color:#fdf1f2}",
 forest:".grid{grid-template-columns:repeat(3,1fr);gap:16px}.card:first-child{grid-column:span 2}.card{border-radius:0 52px 0 52px;overflow:hidden}.card .ph{height:240px;border-radius:0 52px 0 0}body{background:#eef5ec;color:#1d3524}.cover{background:linear-gradient(150deg,#fff,#dcefe0);color:#1d3524}.cover img.logo{filter:none}.card,.svc{background:#fff;border-color:#c4dcc8}.gold{color:#2f7d4f}.foot{background:#1d3524;color:#eef5ec}",
 slate:".grid{grid-template-columns:1fr;gap:0}.card{flex-direction:row;align-items:center;border-radius:0;font-family:ui-monospace,monospace}.card .ph{width:170px;flex:none;height:130px}.card .desc,.card ul,.card h5{display:none}body{background:#e8edf2;color:#1e293b;font-family:system-ui,sans-serif}.cover{background:#fff;color:#1e293b;border-bottom:6px solid #0369a1}.cover img.logo{filter:none}.card,.svc{background:#fff;border-color:#c3d0de;border-radius:4px}.gold{color:#0369a1}.foot{background:#1e293b;color:#fff}",
 terracotta:".grid{grid-template-columns:1fr 1fr;gap:30px}.card:nth-child(even){margin-top:46px}.card .ph{height:300px;border-radius:160px 160px 0 0;overflow:hidden}body{background:#f9ece4;color:#47261a}.cover{background:linear-gradient(150deg,#fffaf6,#f3d9c6);color:#47261a}.cover img.logo{filter:none}.card,.svc{background:#fffaf6;border-color:#eac9b4}.gold{color:#c05621}.foot{background:#47261a;color:#f9ece4}",
 marble:".grid{grid-template-columns:1fr;max-width:760px;margin-inline:auto;gap:34px}.card .ph{height:420px;margin:18px}.card .body{align-items:center;text-align:center}.card,.svc{outline:1px solid #c9a45c;outline-offset:-7px}body{background:#fbfaf7;color:#2a2620}.cover{background:#fbfaf7;color:#2a2620;text-align:center;border-bottom:8px double #c9a45c}.cover img.logo{filter:none;margin-inline:auto}.card,.svc{background:#fff;border-color:#d9c9a3;border-radius:6px}.gold{color:#a8834a}.foot{background:#2a2620;color:#fbfaf7}"};
var _doc=catalogHtmlDoc;
catalogHtmlDoc=function(forPrint){
 var id=designId(),h=_doc(forPrint);
 h=h.replace("</style>",DOC_CSS[id]+"</style>");
 h=h.replace("<body>",'<body data-cat-design="'+id+'">');
 h=h.replace('class="gold">', 'class="gold">'+esc(designName(id))+" · ");
 return h;
};
window.__aqiqCatalogHtml=function(){return catalogHtmlDoc(false);};
/* dashboard picker */
function buildPicker(){
 var form=document.getElementById("catalogDownloadForm");if(!form||document.getElementById("catDesignPicker"))return;
 var wrap=document.createElement("div");wrap.className="cat-design-wrap";wrap.id="catDesignPicker";
 var head=document.createElement("h4");head.className="dash-sec";head.textContent=t("catDesignHead");wrap.appendChild(head);
 var sub=document.createElement("p");sub.className="dash-sec-sub";sub.textContent=t("catDesignText");wrap.appendChild(sub);
 var grid=document.createElement("div");grid.className="cat-design-grid";grid.setAttribute("role","radiogroup");grid.setAttribute("aria-label",t("catDesignHead"));
 DESIGNS.forEach(function(d){
  var b=document.createElement("button");b.type="button";b.className="cat-design-card";b.setAttribute("data-cat-design-card",d.id);b.setAttribute("role","radio");
  b.innerHTML='<span class="cat-design-mini mini-'+d.id+'" aria-hidden="true"><i></i><i></i><i></i><i></i></span><strong></strong><small></small><span class="cat-design-state"></span>';
  b.querySelector("strong").textContent=t(d.name);b.querySelector("small").textContent=t(d.desc);
  b.addEventListener("click",function(){CAT_DL.design=d.id;saveCatDl();applyDesign();renderFullCatalog();toast(t("catDesignSaved"));});
  grid.appendChild(b);
 });
 wrap.appendChild(grid);
 var prev=document.createElement("a");prev.className="btn btn-gold cat-design-preview";prev.href="index.html#catalog";prev.target="_blank";prev.rel="noopener";prev.textContent=t("catDesignPreview");
 wrap.appendChild(prev);
 form.insertBefore(wrap,form.firstChild);
 /* preserve design through existing save handler (which rebuilds CAT_DL) */
 form.addEventListener("submit",function(){var keep=designId();setTimeout(function(){CAT_DL.design=keep;saveCatDl();applyDesign();renderFullCatalog();},0);});
 var rs=document.getElementById("catDlReset");
 if(rs)rs.addEventListener("click",function(){setTimeout(function(){CAT_DL.design="luxury";saveCatDl();applyDesign();renderFullCatalog();},0);});
}
buildPicker();applyDesign();renderFullCatalog();
/* re-apply labels after language toggle re-renders */
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-lang],#langToggle,.lang-btn"))setTimeout(function(){var p=document.getElementById("catDesignPicker");if(p)p.remove();buildPicker();applyDesign();renderFullCatalog();},350);});
})();

/* ===== v20270102-1: high-quality picture rendering ===== */
(function(){
"use strict";
function enhance(img){
 if(!img||img.dataset.hq)return;img.dataset.hq="1";
 img.decoding="async";
 var hero=img.closest&&img.closest(".hero3d,.lago-hero-media");
 var logo=img.classList&&img.classList.contains("logo-img");
 if(hero||logo){img.loading="eager";try{img.fetchPriority="high";}catch(e){}}
 else{if(!img.getAttribute("loading"))img.loading="lazy";try{img.fetchPriority="low";}catch(e){}}
 if(!img.getAttribute("sizes"))img.setAttribute("sizes","(max-width:640px) 100vw,(max-width:1100px) 50vw,720px");
 /* srcset with the highest-res source we have (embedded original), no upscale candidates */
 var src=img.getAttribute("src");
 if(src&&src.indexOf("data:")!==0&&src.indexOf("blob:")!==0&&!img.hasAttribute("data-media")&&!img.hasAttribute("data-lago")&&!img.getAttribute("srcset"))img.setAttribute("srcset",src+" 1600w");
}
function scan(root){(root||document).querySelectorAll("img").forEach(enhance);}
scan(document);
new MutationObserver(function(muts){muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.tagName==="IMG")enhance(n);else if(n.querySelectorAll)scan(n);}});});}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* ===== v20270102-1 home media: multiple attachments per slot + 7 preview styles ===== */
(function(){
"use strict";
var STYLES=[["slideshow","Slideshow"],["fade","Fade"],["zoom","Zoom / Ken Burns"],["carousel","Carousel"],["grid","Grid collage"],["filmstrip","Filmstrip"],["parallax","Parallax stack"]];
var SLOTS=[["hero","Home hero"],["svc1","Service 1"],["svc2","Service 2"],["svc3","Service 3"],["tailored","Tailored"],["spaces","Spaces"],["journal","Journal"],["why1","Why 1"],["why2","Why 2"],["strip1","Strip 1"],["strip2","Strip 2"],["strip3","Strip 3"],["aboutHeritage","About heritage"],["vision1","Vision 1"],["vision2","Vision 2"],["vision3","Vision 3"]];
function load(){try{return JSON.parse(localStorage.getItem("aqiq-home-media-multi-v1")||"{}")||{};}catch(e){return {};}}
function save(o){try{localStorage.setItem("aqiq-home-media-multi-v1",JSON.stringify(o));return true;}catch(e){toast("Storage full — use smaller files or server version");return false;}}
function kind(v){if(typeof v==="string")return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(v)?"video":/\.(glb|gltf|obj|stl|ply|fbx|dae|3ds|usdz)(\?|#|$)/i.test(v)?"model":"image";return v.type||"image";}
function itemEl(v){
 var k=kind(v),wrap=document.createElement("div");wrap.className="hm-item";
 if(k==="video"){var vid=document.createElement("video");vid.muted=true;vid.loop=true;vid.playsInline=true;vid.autoplay=true;wrap.appendChild(vid);
  if(typeof v==="string")vid.src=v;else if((v.url||v.src)&&!v.parts){vid.src=v.url||v.src;vid.play().catch(function(){});}else getModelBlob(v).then(function(b){if(b){vid.src=URL.createObjectURL(b);vid.play().catch(function(){});}});}
 else if(k==="model"){var host=document.createElement("div");host.className="hm-3d";host.textContent="3D";wrap.appendChild(host);
  var loadB=(typeof v==="string"||(v.url&&!v.parts))?fetch(v.url||v).then(function(r){return r.blob();}).catch(function(){return null;}):getModelBlob(v);
  loadB.then(function(b){if(!b||!host.isConnected)return;host.textContent="";try{createViewer3D({host:host,loadingEl:null,errorEl:null,errorMsgEl:null,autoRotate:true}).loadBlob(b,typeof v==="object"?v:{name:"model.glb",format:"glb"});}catch(e){host.textContent="3D";}});}
 else{var img=document.createElement("img");img.alt=(v&&v.name)||"";wrap.appendChild(img);
  if(typeof v==="string")img.src=v;else if(v&&(v.key||v.parts))getModelBlob(v).then(function(b){if(b&&img.isConnected)img.src=URL.createObjectURL(b);else if(img.isConnected){var st=img.closest(".hm-stage-home");if(st){st.remove();document.querySelectorAll("[data-hm-hidden]").forEach(function(el){el.style.visibility="";el.removeAttribute("data-hm-hidden");});}}});
  else img.src=(v&&(v.src||v.url))||"";}
 return wrap;
}
function renderStage(stage,slot){
 var data=load()[slot];if(!data||!data.items||!data.items.length)return false;
 var style=data.style||"slideshow";var keepPreview=stage.classList.contains("hm-preview");stage.className="hm-stage hm-"+style+(keepPreview?" hm-preview":"");stage.innerHTML="";
 data.items.forEach(function(v,i){var el=itemEl(v);if(i===0)el.classList.add("on");stage.appendChild(el);});
 if(style==="carousel"){var prev=document.createElement("button");prev.className="hm-nav hm-prev";prev.textContent="‹";var next=document.createElement("button");next.className="hm-nav hm-next";next.textContent="›";
  prev.onclick=function(){stage.scrollBy({left:-stage.clientWidth*.8,behavior:"smooth"});};next.onclick=function(){stage.scrollBy({left:stage.clientWidth*.8,behavior:"smooth"});};stage.appendChild(prev);stage.appendChild(next);}
 if(["slideshow","fade","zoom","parallax"].indexOf(style)>-1&&data.items.length>1){
  var idx=0;stage._hmTimer=setInterval(function(){if(!stage.isConnected){clearInterval(stage._hmTimer);return;}
   var els=stage.querySelectorAll(".hm-item");els[idx%els.length].classList.remove("on");idx++;els[idx%els.length].classList.add("on");},3500);}
 return true;
}
/* home apply */
function applyHome(){
 document.querySelectorAll(".hm-stage-home").forEach(function(s){if(s._hmTimer)clearInterval(s._hmTimer);s.remove();});
 document.querySelectorAll("[data-hm-hidden]").forEach(function(el){el.style.visibility="";el.removeAttribute("data-hm-hidden");});
 var seen={},data=load();
 document.querySelectorAll("[data-lago],[data-media]").forEach(function(img){
  var key=img.dataset.lago||img.dataset.media;if(seen[key]||!data[key]||!data[key].items||!data[key].items.length)return;seen[key]=1;
  var parent=img.parentElement;if(!parent)return;
  if(key==="hero"){var st=document.querySelector(".hero3d-stage");if(st)parent=st;}
  if(getComputedStyle(parent).position==="static")parent.style.position="relative";
  var stage=document.createElement("div");stage.classList.add("hm-stage-home");parent.appendChild(stage);
  img.style.visibility="hidden";img.setAttribute("data-hm-hidden","1");
  renderStage(stage,key);stage.classList.add("hm-stage-home");
 });
}
window.__aqiqHomeMediaMulti={apply:applyHome,renderDash:function(){renderDash();},styles:STYLES.map(function(s){return s[0];}),
 clearSlot:function(key){var o=load();if(!o[key]||!o[key].items||!o[key].items.length)return;o[key].items.forEach(function(v){if(v&&typeof v==="object"&&v.key)deleteModelFile(v);});delete o[key];save(o);renderDash();applyHome();}};
/* dashboard manager */
function renderDash(){
 renderDashInto("homeMediaList","homeMediaMulti",null);
 renderDashInto("aboutMediaList","aboutMediaMulti",["aboutHeritage"]);
}
function renderDashInto(listId,wrapId,onlyKeys){
 var list=document.getElementById(listId);if(!list)return;
 var old=document.getElementById(wrapId);if(old)old.remove();
 var data=load(),wrap=document.createElement("div");wrap.id=wrapId;wrap.className="hm-dash";
 wrap.innerHTML=onlyKeys?"<h4>About photos — multiple attachments + preview style</h4><p class='dash-sec-sub'>"+esc(t("aboutMediaNote"))+" Choose 1 of 7 styles, preview here — applies to the About page. Reorder ↑↓, delete ✕.</p>"
  :"<h4>Multiple attachments + preview style (per slot)</h4><p class='dash-sec-sub'>Add more than 5 files to one slot — select many at once or drag &amp; drop. Photos, videos and 3D are stored in this browser (IndexedDB), so many large files fit; a server is needed to share them with all visitors. Choose 1 of 7 styles, preview here — applies to home page. Reorder ↑↓, delete ✕.</p>";
 SLOTS.filter(function(sl){return !onlyKeys||onlyKeys.indexOf(sl[0])>-1;}).forEach(function(sl){
  var key=sl[0],d=data[key]||{style:"slideshow",items:[]};
  var card=document.createElement("div");card.className="hm-card";
  var head=document.createElement("div");head.className="hm-head";
  head.innerHTML="<strong>"+esc(sl[1])+"</strong><span>"+d.items.length+" attachment(s)</span>";
  var sel=document.createElement("select");sel.setAttribute("aria-label","Preview style "+sl[1]);
  STYLES.forEach(function(s){var o=document.createElement("option");o.value=s[0];o.textContent=s[1];if(d.style===s[0])o.selected=true;sel.appendChild(o);});
  sel.onchange=function(){var o=load();o[key]=o[key]||{items:[]};o[key].style=sel.value;if(save(o)){renderDash();applyHome();toast("Preview style saved ✦");}};
  head.appendChild(sel);card.appendChild(head);
  var stage=document.createElement("div");stage.className="hm-stage hm-preview";
  if(d.items.length)renderStage(stage,key);else stage.innerHTML="<span class='hm-empty'>No attachments — original photo shows. Add files below.</span>";
  card.appendChild(stage);
  var items=document.createElement("div");items.className="hm-items";
  d.items.forEach(function(v,i){
   var row=document.createElement("div");row.className="hm-row";
   row.innerHTML="<span>"+(i+1)+". "+esc(kind(v))+" "+esc(typeof v==="string"?v.slice(0,42):(v.name||""))+"</span>";
   [["↑",-1],["↓",1]].forEach(function(m){var b=document.createElement("button");b.type="button";b.className="ctrl-btn";b.textContent=m[0];
    b.onclick=function(){var o=load(),a=o[key].items,j=i+m[1];if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;if(save(o)){renderDash();applyHome();}};row.appendChild(b);});
   var del=document.createElement("button");del.type="button";del.className="ctrl-btn";del.textContent="✕ Delete";
   del.onclick=function(){var o=load(),old=o[key].items.splice(i,1)[0];if(old&&typeof old==="object"&&old.key)deleteModelFile(old);if(save(o)){renderDash();applyHome();toast("Attachment deleted");}};
   row.appendChild(del);items.appendChild(row);
  });
  card.appendChild(items);
  var status=document.createElement("p");status.className="hm-status";status.setAttribute("role","status");status.dataset.hmStatus=key;card.appendChild(status);
  var lab=document.createElement("label");lab.className="ctrl-btn home-media-upload hm-drop";lab.textContent="＋ Add more than 5 files — select many photos / videos / 3D, or drag & drop here";
  var inp=document.createElement("input");inp.type="file";inp.multiple=true;inp.hidden=true;
  inp.accept="image/*,video/*,.glb,.gltf,.obj,.stl,.ply,.fbx,.dae,.3ds,.usdz,.zip,.heic,.heif,.step,.stp,.iges,.igs,.skp,.max,.blend,.rvt,.dwg";
  inp.onchange=function(){var fs=Array.prototype.slice.call(inp.files||[]);inp.value="";handleFiles(key,fs);};
  ["dragenter","dragover"].forEach(function(ev){lab.addEventListener(ev,function(e){e.preventDefault();lab.classList.add("hm-drag");});});
  ["dragleave","drop"].forEach(function(ev){lab.addEventListener(ev,function(e){e.preventDefault();lab.classList.remove("hm-drag");});});
  lab.addEventListener("drop",function(e){var fs=Array.prototype.slice.call((e.dataTransfer&&e.dataTransfer.files)||[]);if(fs.length)handleFiles(key,fs);});
  lab.appendChild(inp);card.appendChild(lab);
  var urlRow=document.createElement("span");urlRow.className="home-media-url";
  urlRow.innerHTML="<input type='url' placeholder='…or paste photo/video/3D URL'><button class='ctrl-btn' type='button'>Add URL</button>";
  urlRow.querySelector("button").onclick=function(){var u=urlRow.querySelector("input").value.trim();if(!/^https?:\/\//.test(u))return;
   var o=load();o[key]=o[key]||{style:"slideshow",items:[]};
   var ext=(u.split(/[?#]/)[0].split(".").pop()||"").toLowerCase();
   if(window.__aqiqClearSingleMedia)window.__aqiqClearSingleMedia(key);o=load();o[key]=o[key]||{style:"slideshow",items:[]};
   o[key].items.push(["glb","gltf","obj","stl","ply","fbx","dae","3ds","usdz"].indexOf(ext)>-1?{type:"model",key:"",name:u.split("/").pop(),format:ext,url:u}:u);
   if(save(o)){renderDash();applyHome();}};
  card.appendChild(urlRow);
  wrap.appendChild(card);
 });
 list.parentNode.insertBefore(wrap,list);
}
function handleFiles(key,files){
 if(!files.length)return;
 var status=document.querySelector('[data-hm-status="'+key+'"]');
 var total=files.length,okCount=0,failMsgs=[];
 function setStatus(txt){document.querySelectorAll('[data-hm-status="'+key+'"]').forEach(function(el){el.textContent=txt;});}
 function add(val){if(window.__aqiqClearSingleMedia)window.__aqiqClearSingleMedia(key);var o=load();o[key]=o[key]||{style:"slideshow",items:[]};o[key].items.push(val);
  if(!save(o)){o[key].items.pop();throw new Error("Browser storage full — delete some media or use the server version.");}}
 function storeBlob(file,type){
  var storeKey="home-multi-"+key+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
  return idbTx("readwrite",function(store){return store.put(file,storeKey);})
   .then(function(){return {type:type,key:storeKey,name:file.name,format:(file.name.split(".").pop()||"").toLowerCase(),size:file.size};})
   .catch(function(){modelSessionBlobs[storeKey]=file;return {type:type,key:storeKey,name:file.name,format:(file.name.split(".").pop()||"").toLowerCase(),size:file.size,sessionOnly:true};});
 }
 function one(file){
  var ext=(file.name.split(".").pop()||"").toLowerCase();
  if(["step","stp","iges","igs","skp","max","blend","rvt","dwg","dxf"].indexOf(ext)>-1)
   return Promise.reject(new Error(file.name+": CAD format cannot preview — convert to GLB, OBJ, STL or FBX first."));
  if(file.size>500*1024*1024)return Promise.reject(new Error(file.name+": over 500 MB — use a smaller/compressed file."));
  if(ext==="zip"){
   if(!window.__aqiqUnzipFirstMedia)return Promise.reject(new Error(file.name+": ZIP could not be opened."));
   return window.__aqiqUnzipFirstMedia(file).then(one);
  }
  if(/^image\//.test(file.type)||/^(jpg|jpeg|png|webp|gif|avif|heic|heif)$/.test(ext)){
   return compressImageBlob(file).then(function(blob){
    var named=blob===file?file:new File([blob],file.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"});
    return storeBlob(named,"image");
   }).then(add);
  }
  var isVideo=/^video\//.test(file.type)||["mp4","webm","mov","m4v","ogv"].indexOf(ext)>-1;
  var isModel=["glb","gltf","obj","stl","ply","fbx","dae","3ds","usdz"].indexOf(ext)>-1;
  if(!isVideo&&!isModel)return Promise.reject(new Error(file.name+": unsupported — upload a photo, MP4/WebM/MOV video, or GLB/glTF/OBJ/STL/PLY/FBX/DAE/3DS/USDZ/ZIP 3D file."));
  return storeBlob(file,isVideo?"video":"model").then(add);
 }
 setStatus("Uploading 0 of "+total+" file(s)… please wait");
 var chain=Promise.resolve();
 files.forEach(function(f,i){
  chain=chain.then(function(){setStatus("Uploading "+(i+1)+" of "+total+": "+f.name+" …");return one(f);})
   .then(function(){okCount++;})
   .catch(function(e){failMsgs.push(e&&e.message?e.message:String(e));});
 });
 chain.then(function(){
  renderDash();applyHome();
  var msg=okCount+" of "+total+" file(s) added ✓"+(failMsgs.length?" — "+failMsgs.length+" failed: "+failMsgs.join(" "):"");
  document.querySelectorAll('[data-hm-status="'+key+'"]').forEach(function(el){el.textContent=msg;});
  toast(okCount?("✓ "+okCount+" file(s) added ✓"):"No files added — see the message under the slot");
 });
}
/* Migrate old data-URL photo attachments into IndexedDB to free localStorage */
function migrateDataUrls(){
 var data=load(),jobs=[];
 Object.keys(data).forEach(function(key){((data[key]||{}).items||[]).forEach(function(v,i){
  if(typeof v==="string"&&v.indexOf("data:")===0)jobs.push({key:key,i:i,v:v});});});
 if(!jobs.length)return;
 var chain=Promise.resolve();
 jobs.forEach(function(j){chain=chain.then(function(){
  return fetch(j.v).then(function(r){return r.blob();}).then(function(blob){
   var storeKey="home-multi-"+j.key+"-mig-"+Date.now()+"-"+j.i;
   return idbTx("readwrite",function(store){return store.put(blob,storeKey);}).then(function(){
    var o=load();if(o[j.key]&&o[j.key].items&&o[j.key].items[j.i]===j.v){
     o[j.key].items[j.i]={type:"image",key:storeKey,name:"photo-"+(j.i+1)+".jpg",format:"jpg",size:blob.size};save(o);}});
  }).catch(function(){});
 });});
 chain.then(function(){renderDash();applyHome();});
}
renderDash();applyHome();migrateDataUrls();
document.addEventListener("DOMContentLoaded",function(){renderDash();applyHome();});
})();


/* v20270102-1: glossy search + Explore below hero (render stays fully visible) */
(function(){
  var form=document.getElementById("heroSearchForm");if(!form)return;
  var input=document.getElementById("heroSearch"),box=document.getElementById("heroSearchResults");
  if(typeof I18N!=="undefined"){
    Object.assign(I18N.en,{heroSearchLbl:"Search products and services",heroSearchPh:"Search sofas, beds, interior design…",heroExplore:"Explore",heroChipSofas:"Sofas",heroChipBeds:"Beds",heroChipInterior:"Interior Design",heroSearchProduct:"Product",heroSearchService:"Service",heroSearchNone:"No matches — press Explore to browse the collection"});
    Object.assign(I18N.ar,{heroSearchLbl:"ابحث عن المنتجات والخدمات",heroSearchPh:"ابحث عن كنب، أسرّة، تصميم داخلي…",heroExplore:"استكشف",heroChipSofas:"كنب",heroChipBeds:"أسرّة",heroChipInterior:"تصميم داخلي",heroSearchProduct:"منتج",heroSearchService:"خدمة",heroSearchNone:"لا توجد نتائج — اضغط استكشف لتصفح المجموعة"});
    form.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.dataset.i18n);});
    input.placeholder=t("heroSearchPh");input.setAttribute("aria-label",t("heroSearchLbl"));
  }
  function go(hash){
    if(window.location.hash==="#"+hash){window.dispatchEvent(new HashChangeEvent("hashchange"));}
    else window.location.hash=hash;
  }
  function isService(q){
    return /(service|interior|outdoor|electrical|mechanical|consult|bespoke|styling|hotel|residential|commercial|fit.?out|تصميم|خدم|كهرب|ميكانيك|استشار|فنادق|سكني|تجاري)/i.test(q);
  }
  function runSearch(raw){
    var q=String(raw||"").trim();
    hide();
    if(!q){go("collection");return;}
    if(/^(catalog|catalogue|كتالوج)$/i.test(q)){go("catalog");return;}
    if(isService(q)){go("services");return;}
    var main=document.getElementById("search");
    if(main){main.value=q;main.dispatchEvent(new Event("input",{bubbles:true}));}
    go("collection");
  }
  function hide(){box.hidden=true;box.innerHTML="";input.setAttribute("aria-expanded","false");}
  function matches(q){
    q=q.trim().toLowerCase();if(q.length<2)return[];
    var out=[];
    try{(typeof visibleServices==="function"?visibleServices():[]).forEach(function(s){
      var title=svcTitle(s),desc=svcDesc(s);
      if((title+" "+desc+" "+(s.title||"")).toLowerCase().indexOf(q)>-1)out.push({kind:"service",label:title,sub:t("heroSearchService"),q:title});
    });}catch(e){}
    try{(typeof PRODUCTS!=="undefined"?PRODUCTS:[]).forEach(function(p){
      if(p.hidden)return;
      var hay=(p.name+" "+p.category+" "+(p.detail||"")+" "+(p.description||"")).toLowerCase();
      if(hay.indexOf(q)>-1)out.push({kind:"product",label:p.name,sub:t("heroSearchProduct")+" · "+p.category,q:p.name});
    });}catch(e){}
    return out.slice(0,6);
  }
  input.addEventListener("input",function(){
    var list=matches(input.value);
    if(input.value.trim().length<2){hide();return;}
    box.innerHTML=list.length?list.map(function(m){
      return '<button type="button" role="option" data-hero-result="'+esc(m.q)+'"><span>'+esc(m.label)+'</span><small>'+esc(m.sub)+'</small></button>';
    }).join(""):'<p class="hero-search-none">'+esc(t("heroSearchNone"))+'</p>';
    box.hidden=false;input.setAttribute("aria-expanded","true");
  });
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-hero-result]");if(!b)return;
    input.value=b.dataset.heroResult;runSearch(input.value);
  });
  form.addEventListener("submit",function(e){e.preventDefault();runSearch(input.value);});
  form.querySelectorAll("[data-hero-chip]").forEach(function(chip){
    chip.addEventListener("click",function(){input.value=chip.dataset.heroChip;runSearch(input.value);});
  });
  document.addEventListener("click",function(e){if(!form.contains(e.target))hide();});
  input.addEventListener("keydown",function(e){if(e.key==="Escape")hide();});
})();

/* ===== v20270102-1: catalog PDF downloads as a real PDF file AND opens in a new tab ===== */
(function(){
"use strict";
var VER="20270102-1",busy=false;
var MSG={
 en:{prep:"Preparing your catalog PDF…",wait:"Please wait — your PDF will download and open in this tab.",done:"Catalog PDF downloaded ✓ and opened in a new tab",fail:"PDF could not be made here — opening the catalog page instead. Choose “Save as PDF”.",blocked:"Catalog PDF downloaded ✓ (allow pop-ups to also open it in a new tab)"},
 ar:{prep:"جارٍ تجهيز كتالوج PDF…",wait:"يرجى الانتظار — سيتم تنزيل ملف PDF وفتحه في علامة التبويب هذه.",done:"تم تنزيل كتالوج PDF ✓ وفتحه في علامة تبويب جديدة",fail:"تعذّر إنشاء PDF هنا — يتم فتح صفحة الكتالوج بدلاً من ذلك. اختر «حفظ بتنسيق PDF».",blocked:"تم تنزيل كتالوج PDF ✓ (اسمح بالنوافذ المنبثقة لفتحه أيضاً في علامة تبويب جديدة)"}
};
function m(k){var l=(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en";return MSG[l][k];}
function loadScript(src){
 return new Promise(function(res,rej){
  var s=document.createElement("script");s.src=src;s.async=true;
  s.onload=function(){res();};s.onerror=function(){rej(new Error("load "+src));};
  document.head.appendChild(s);
 });
}
var libsPromise=null;
function loadLibs(){
 if(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF)return Promise.resolve();
 if(!libsPromise)libsPromise=loadScript("assets/html2canvas.min.js?v="+VER)
  .then(function(){return loadScript("assets/jspdf.umd.min.js?v="+VER);});
 return libsPromise;
}
function waitImages(doc){
 var imgs=[].slice.call(doc.images||[]);
 return Promise.all(imgs.map(function(img){
  if(img.complete)return Promise.resolve();
  return new Promise(function(res){
   var done=function(){res();};
   img.addEventListener("load",done);img.addEventListener("error",done);
   setTimeout(done,8000);
  });
 }));
}
function rgbToHex(rgb){
 var p=String(rgb||"").match(/[\d.]+/g);
 if(!p||p.length<3)return "#ffffff";
 if(p.length>3&&parseFloat(p[3])===0)return "#ffffff";
 return "#"+p.slice(0,3).map(function(v){return ("0"+Math.round(parseFloat(v)).toString(16)).slice(-2);}).join("");
}
async function makePdfBlob(onProgress){
 await loadLibs();
 var PW=794,PH=Math.round(PW*297/210),SCALE=1.5;
 var frame=document.createElement("iframe");
 frame.setAttribute("aria-hidden","true");
 frame.style.cssText="position:fixed;left:-10000px;top:0;width:"+PW+"px;height:1200px;border:0;visibility:hidden";
 document.body.appendChild(frame);
 try{
  var doc=frame.contentDocument;
  doc.open();doc.write(catalogHtmlDoc(false));doc.close();
  await waitImages(doc);
  if(doc.fonts&&doc.fonts.ready){try{await Promise.race([doc.fonts.ready,new Promise(function(r){setTimeout(r,3000);})]);}catch(e){}}
  var style=doc.createElement("style");
  style.textContent="html,body{width:"+PW+"px!important;margin:0!important}.cover{min-height:0!important;height:"+PH+"px!important;page-break-after:auto!important}.toc,.spread{page-break-before:auto!important;page-break-after:auto!important}section,.foot{width:"+PW+"px!important}";
  doc.head.appendChild(style);
  /* html2canvas ignores CSS filter:invert on the logo — swap in the right logo variant for the cover background */
  try{
   var cover=doc.querySelector(".cover"),logoImg=doc.querySelector(".cover img.logo");
   if(cover&&logoImg&&window.__AQIQ_LOGO){
    var rgb=(frame.contentWindow.getComputedStyle(cover).backgroundColor.match(/[\d.]+/g)||[0,0,0]).map(Number);
    var lum=(0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2]);
    /* gradient covers report transparent bg — fall back to cover text colour */
    if(rgb.length>3&&rgb[3]===0){var trgb=(frame.contentWindow.getComputedStyle(cover).color.match(/[\d.]+/g)||[255,255,255]).map(Number);lum=255-(0.2126*trgb[0]+0.7152*trgb[1]+0.0722*trgb[2]);}
    logoImg.style.filter="none";
    var logoSrc=lum<140?(window.__AQIQ_LOGO.dark||logoImg.src):(window.__AQIQ_LOGO.light||logoImg.src);
    /* rasterise the SVG logo first — html2canvas fills its thin strokes */
    logoImg.src=await new Promise(function(res){
     var im=new Image();
     im.onload=function(){try{var c=document.createElement("canvas");c.width=1000;c.height=378;c.getContext("2d").drawImage(im,0,0,1000,378);res(c.toDataURL("image/png"));}catch(e){res(logoSrc);}};
     im.onerror=function(){res(logoSrc);};
     im.src=logoSrc;
    });
   }
  }catch(e){}
  await waitImages(doc);
  await new Promise(function(r){setTimeout(r,250);});
  var chunks=[].slice.call(doc.body.children).filter(function(el){return el.offsetHeight>4;});
  if(!chunks.length)throw new Error("empty catalog");
  var pdf=new window.jspdf.jsPDF({unit:"mm",format:"a4",orientation:"portrait",compress:true});
  var first=true;
  for(var ci=0;ci<chunks.length;ci++){
   var el=chunks[ci];
   if(onProgress)onProgress(ci+1,chunks.length);
   var canvas=await window.html2canvas(el,{
    scale:SCALE,useCORS:true,allowTaint:false,logging:false,
    width:PW,height:el.offsetHeight,windowWidth:PW,
    backgroundColor:null
   });
   /* page-break offsets at card/row boundaries so items are not cut in half */
   var breaks=[0],elTop=el.getBoundingClientRect().top;
   el.querySelectorAll(".card,.svc,.toc-row,h2,h3").forEach(function(n){
    var y=Math.round(n.getBoundingClientRect().top-elTop);
    if(y>40&&y<el.offsetHeight-40)breaks.push(y);
   });
   breaks=breaks.filter(function(v,i,a){return a.indexOf(v)===i;}).sort(function(a,b){return a-b;});
   var totalH=el.offsetHeight,y0=0;
   var bg=rgbToHex(frame.contentWindow.getComputedStyle(el).backgroundColor);
   if(el.classList.contains("cover"))bg="#0d0c0a";
   while(y0<totalH-2){
    var y1=Math.min(totalH,y0+PH);
    if(y1<totalH){
     var best=0;
     breaks.forEach(function(b){if(b>y0+PH*0.45&&b<=y0+PH&&b>best)best=b;});
     if(best)y1=best;
    }
    var stripH=y1-y0;
    var strip=document.createElement("canvas");
    strip.width=canvas.width;strip.height=Math.max(1,Math.round(stripH*SCALE));
    var ctx=strip.getContext("2d");
    ctx.fillStyle=bg;ctx.fillRect(0,0,strip.width,strip.height);
    ctx.drawImage(canvas,0,Math.round(y0*SCALE),canvas.width,strip.height,0,0,canvas.width,strip.height);
    if(!first)pdf.addPage();
    first=false;
    pdf.setFillColor(bg);pdf.rect(0,0,210,297,"F");
    pdf.addImage(strip.toDataURL("image/jpeg",0.85),"JPEG",0,0,210,stripH/PW*210,undefined,"FAST");
    y0=y1;
   }
  }
  return pdf.output("blob");
 }finally{
  frame.remove();
 }
}
window.__aqiqCatalogPdfDownload=function(){
 if(busy)return;
 busy=true;
 /* open the new tab synchronously inside the click so pop-up blockers allow it */
 var w=null;
 try{w=window.open("","_blank");}catch(e){}
 if(w){
  try{
   w.document.open();
   w.document.write('<!doctype html><html lang="'+((typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en")+'" dir="'+((typeof LANG!=="undefined"&&LANG==="ar")?"rtl":"ltr")+'"><head><meta charset="utf-8"><title>AQIQ Catalog PDF</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0d0c0a;color:#f2ead9;font-family:Georgia,serif;text-align:center;padding:24px}.ring{width:54px;height:54px;border-radius:50%;border:3px solid rgba(201,164,92,.3);border-top-color:#c9a45c;animation:s 1s linear infinite}@keyframes s{to{transform:rotate(360deg)}}h1{font-weight:500;margin:0}p{opacity:.8;margin:0}</style></head><body><div class="ring"></div><h1>'+m("prep")+'</h1><p>'+m("wait")+'</p></body></html>');
   w.document.close();
  }catch(e){}
 }
 var btns=[document.getElementById("catDownloadPdf"),document.getElementById("catDlPreviewPdf")].filter(Boolean);
 btns.forEach(function(b){b.disabled=true;b.setAttribute("aria-busy","true");});
 if(typeof toast==="function")toast(m("prep"));
 makePdfBlob().then(function(blob){
  var url=URL.createObjectURL(blob);
  /* 1) download the PDF file */
  var a=document.createElement("a");
  a.href=url;a.download="aqiq-catalog.pdf";
  document.body.appendChild(a);a.click();a.remove();
  /* 2) open the same PDF in the new tab */
  var opened=false;
  if(w&&!w.closed){try{w.location.href=url;opened=true;}catch(e){}}
  if(typeof toast==="function")toast(opened?m("done"):m("blocked"));
  setTimeout(function(){URL.revokeObjectURL(url);},120000);
 }).catch(function(err){
  if(window.console)console.warn("AQIQ catalog PDF failed",err);
  /* fallback: show the catalog page in the new tab with the print/Save-as-PDF dialog */
  if(w&&!w.closed){
   try{w.document.open();w.document.write(catalogHtmlDoc(true));w.document.close();}catch(e){}
  }else{
   var w2=window.open("","_blank");
   if(w2){w2.document.open();w2.document.write(catalogHtmlDoc(true));w2.document.close();}
  }
  if(typeof toast==="function")toast(m("fail"));
 }).then(function(){
  busy=false;
  btns.forEach(function(b){b.disabled=false;b.removeAttribute("aria-busy");});
 });
};
})();
