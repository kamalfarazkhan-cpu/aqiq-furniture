/* AQIQ shared preferences: dark/light theme + English/Arabic (RTL).
   Loaded in <head> so theme/language apply before first paint.
   Buttons are injected into any [data-prefs-slot] element. */
(function () {
  "use strict";
  var THEME_KEY = "aqiq-theme", LANG_KEY = "aqiq-lang";
  function stored(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  var theme = stored(THEME_KEY);
  if (theme !== "dark" && theme !== "light") {
    theme = "dark"; /* luxury dark/gold is the default; toggle for light */
  }
  var lang = stored(LANG_KEY) === "ar" ? "ar" : "en";

  /* ---------- Translation dictionary (dynamic / keyed strings) ---------- */
  var DICT = {
    // chrome / toggles
    lightMode: ["Light", "فاتح"], darkMode: ["Dark", "داكن"],
    switchToLight: ["Switch to light mode", "التبديل إلى الوضع الفاتح"],
    switchToDark: ["Switch to dark mode", "التبديل إلى الوضع الداكن"],
    language: ["Language", "اللغة"],
    // categories & types (values in DB stay English)
    "cat_All": ["All pieces", "كل القطع"],
    "cat_Living": ["Living", "المعيشة"], "cat_Bedroom": ["Bedroom", "غرفة النوم"],
    "cat_Dining": ["Dining", "الطعام"], "cat_Kitchen": ["Kitchen", "المطبخ"],
    "cat_Office": ["Office", "المكتب"],
    "cat_Living Room": ["Living Room", "غرفة المعيشة"],
    "cat_Living Room Design": ["Living Room Design", "تصميم غرفة المعيشة"],
    "cat_Bedroom Design": ["Bedroom Design", "تصميم غرفة النوم"],
    "cat_Kitchen Design": ["Kitchen Design", "تصميم المطبخ"],
    "cat_Office Design": ["Office Design", "تصميم المكتب"],
    "cat_Full Home Design": ["Full Home Design", "تصميم المنزل بالكامل"],
    "cat_Custom Furniture": ["Custom Furniture", "أثاث مخصص"],
    "cat_Full Home": ["Full Home", "المنزل بالكامل"],
    "cat_Other": ["Other", "أخرى"],
    "cat_Residential": ["Residential", "سكني"], "cat_Commercial": ["Commercial", "تجاري"],
    room_living: ["Living room", "غرفة المعيشة"], room_bedroom: ["Bedroom", "غرفة النوم"],
    room_kitchen: ["Kitchen", "المطبخ"], room_office: ["Office", "المكتب"],
    roomCaption_living: ["A LIVING ROOM · MAKE YOURSELF AT HOME", "غرفة معيشة · اجعل نفسك في بيتك"],
    roomCaption_bedroom: ["A QUIET BEDROOM · ROOM TO REST", "غرفة نوم هادئة · مساحة للراحة"],
    roomCaption_kitchen: ["A WARM KITCHEN · GATHER HERE", "مطبخ دافئ · اجتمعوا هنا"],
    roomCaption_office: ["A CALM OFFICE · SPACE TO FOCUS", "مكتب هادئ · مساحة للتركيز"],
    heroCaption: ["Nº 01 · The Living Room", "رقم ٠١ · غرفة المعيشة"],
    slideCaption1: ["Nº 01 · The Living Room", "رقم ٠١ · غرفة المعيشة"],
    slideTitle1: ["Gather in the Living Room", "اجتمعوا في غرفة المعيشة"],
    slideSub1: ["Gather, unwind, and stay a little longer.", "اجتمعوا واسترخوا وامكثوا قليلًا بعد."],
    slideCaption2: ["Nº 02 · The Bedroom", "رقم ٠٢ · غرفة النوم"],
    slideTitle2: ["Rest in the Quiet Bedroom", "استريحوا في غرفة النوم الهادئة"],
    slideSub2: ["Soft linens, warm wood, quiet mornings.", "بياضات ناعمة وخشب دافئ وصباحات هادئة."],
    slideCaption3: ["Nº 03 · The Dining Room", "رقم ٠٣ · غرفة الطعام"],
    slideTitle3: ["Come Together & Dine", "اجتمعوا وتناولوا الطعام"],
    slideSub3: ["Made for long lunches and longer evenings.", "صُنعت لغداء طويل وأمسيات أطول."],
    slideCaption4: ["Nº 04 · The Showroom", "رقم ٠٤ · صالة العرض"],
    slideTitle4: ["Inside the AQIQ Showroom", "داخل صالة عرض عقيق"],
    slideSub4: ["Sit, linger, and see the finishes in real light.", "اجلسوا وتمهّلوا وشاهدوا التشطيبات في ضوء حقيقي."],
    heroSlideshow: ["Hero slideshow", "عرض الصور الرئيسي"],
    slidePrev: ["Previous slide", "الشريحة السابقة"],
    slideNext: ["Next slide", "الشريحة التالية"],
    slidePause: ["Pause slideshow", "إيقاف العرض مؤقتًا"],
    slidePlay: ["Play slideshow", "تشغيل العرض"],
    slideGoTo: ["Go to slide {n}", "الانتقال إلى الشريحة {n}"],
    // storefront dynamic
    viewInRoom: ["View in a room ↗", "شاهدها في غرفة ↗"],
    roomPreview: ["Room preview", "معاينة في الغرفة"],
    addToBag: ["Add to bag +", "أضف إلى الحقيبة +"],
    previewInRoom: ["Preview {name} in a room", "معاينة {name} في غرفة"],
    noPieces: ["No pieces found just yet. Try another search or category.", "لا توجد قطع بعد. جرّب بحثًا أو فئة أخرى."],
    noPiecesSearch: ["No pieces found just yet. Try another search.", "لا توجد قطع بعد. جرّب بحثًا آخر."],
    designsSoon: ["New designs and 3D renders are coming soon.", "تصاميم ورندرات ثلاثية الأبعاد جديدة قادمة قريبًا."],
    previewDesign: ["Preview {name} renders", "معاينة رندرات {name}"],
    viewRenders: ["View renders ↗", "عرض الرندرات ↗"],
    rendersCount: ["{n} renders", "{n} رندر"],
    noRenderYet: ["No render yet", "لا يوجد رندر بعد"],
    renderNumber: ["Render {n}", "الرندر {n}"],
    designPreviewLabel: ["DESIGN & 3D RENDER PREVIEW", "معاينة التصميم والرندر ثلاثي الأبعاد"],
    designHint: ["Use the arrows or thumbnails to see every render. Tap the image to zoom.", "استخدم الأسهم أو الصور المصغرة لرؤية كل رندر. اضغط على الصورة للتكبير."],
    studioPhotoCopy: ["Upload a photo of any furniture piece and place it inside a living room, bedroom, kitchen or office. Drag it, resize it, tilt it — see how it feels before you decide.", "ارفع صورة لأي قطعة أثاث وضعها داخل غرفة معيشة أو غرفة نوم أو مطبخ أو مكتب. اسحبها وغيّر حجمها وأملها — لترى كيف تبدو قبل أن تقرر."],
    studioPhotoNote: ["A room-placement preview from your photo, right in your browser.", "معاينة لوضع صورتك داخل غرفة، مباشرة في متصفحك."],
    studioRendersCopy: ["Browse our interior designs and 3D renders below — open any design to preview every render up close. New designs and renders are added from the studio dashboard.", "تصفح تصاميمنا الداخلية ورندراتنا ثلاثية الأبعاد بالأسفل — افتح أي تصميم لمعاينة كل رندر عن قرب. تُضاف التصاميم والرندرات الجديدة من لوحة تحكم الاستوديو."],
    studioRendersNote: ["Pieces and designs with a 3D file added in the dashboard can be opened in the true 3D viewer — look for the gold “3D” badge and tap View in 3D.", "القطع والتصاميم ذات الملف ثلاثي الأبعاد المضاف من لوحة التحكم يمكن فتحها في العارض ثلاثي الأبعاد الحقيقي — ابحث عن شارة «3D» الذهبية واضغط عرض ثلاثي الأبعاد."],
    helpFurniture: ["<strong style=\"color:var(--ink)\">Furniture:</strong> add, edit, publish/hide or delete pieces. Each piece can have a photo and an optional 3D file for the true 3D viewer. Designs can have render images plus their own 3D file too.", "<strong style=\"color:var(--ink)\">الأثاث:</strong> أضف القطع وعدّلها وانشرها أو أخفها أو احذفها. يمكن أن يكون لكل قطعة صورة وملف ثلاثي أبعاد اختياري للعارض ثلاثي الأبعاد الحقيقي. ويمكن للتصاميم أيضًا أن تحتوي على صور رندر وملفها ثلاثي الأبعاد الخاص."],
    helpDesigns: ["<strong style=\"color:var(--ink)\">Designs &amp; 3D renders:</strong> upload a new design with its cover image and as many 3D render images as you like (select several at once). Published designs appear in the “Designs &amp; 3D renders” gallery on the homepage, where visitors preview every render in a lightbox. You can reorder renders, remove them, or set any render as the cover.", "<strong style=\"color:var(--ink)\">التصاميم والرندرات ثلاثية الأبعاد:</strong> ارفع تصميمًا جديدًا مع صورة الغلاف وعدد ما تريد من صور الرندر ثلاثية الأبعاد (اختر عدة صور دفعة واحدة). تظهر التصاميم المنشورة في معرض «التصاميم والرندرات ثلاثية الأبعاد» في الصفحة الرئيسية، حيث يعاين الزوار كل رندر في عارض مكبّر. يمكنك إعادة ترتيب الرندرات أو إزالتها أو تعيين أي رندر كغلاف."],
    helpPhoto: ["<strong style=\"color:var(--ink)\">3D preview:</strong> upload a 3D file (GLB works best) for a product or design. Customers tap “View in 3D” and see the product on a plain background — drag to rotate, pinch or scroll to zoom.", "<strong style=\"color:var(--ink)\">معاينة الصورة:</strong> يمكن للعملاء رفع صورة أثاث في المتجر ووضعها في مشاهد غرف. الصورة وحدها معاينة لوضعها في غرفة — العرض ثلاثي الأبعاد الحقيقي يحتاج إلى ملف ثلاثي أبعاد مرفوع."],
    helpFormats: ["<strong style=\"color:var(--ink)\">3D files:</strong> the viewer opens <code>GLB, glTF, OBJ (+MTL/textures), STL, PLY, FBX, DAE, 3DS, USDZ</code> and <code>ZIP</code> packages containing them (max 50 MB per file). Select the model together with its .mtl and texture files, or upload one ZIP. CAD/native formats such as STEP, IGES, SKP, MAX, BLEND or RVT cannot open in a browser — convert them first, ideally to GLB. Photos and renders: JPG/PNG/WebP, max 8 MB each.", "<strong style=\"color:var(--ink)\">الملفات ثلاثية الأبعاد:</strong> يفتح العارض <code>GLB, glTF, OBJ (+MTL/الخامات), STL, PLY, FBX, DAE, 3DS, USDZ</code> وحزم <code>ZIP</code> التي تحتويها (حتى 50 ميغابايت لكل ملف). اختر النموذج مع ملف .mtl والخامات معًا، أو ارفع ملف ZIP واحدًا. صيغ CAD الأصلية مثل STEP أو IGES أو SKP أو MAX أو BLEND أو RVT لا تفتح في المتصفح — حوّلها أولًا، ويفضل إلى GLB. الصور والرندرات: JPG/PNG/WebP، حتى 8 ميغابايت لكل منها."],
    removeOne: ["Remove one", "إزالة واحد"], addOne: ["Add one", "إضافة واحد"],
    bagNotSaved: ["Your bag could not be saved in this browser.", "تعذّر حفظ حقيبتك في هذا المتصفح."],
    pieceGone: ["That piece is no longer available.", "هذه القطعة لم تعد متاحة."],
    addedToBag: ["{name} added to your bag.", "تمت إضافة {name} إلى حقيبتك."],
    dragPiece: ["Drag the piece to move it", "اسحب القطعة لتحريكها"],
    dragRotate: ["Drag to rotate 360° · Scroll to zoom", "اسحب للتدوير 360° · مرّر للتكبير"],
    dragPlace: ["Drag to place the piece", "اسحب لوضع القطعة"],
    orbitZoom: ["Orbit controls · pinch to zoom", "تحكم بالدوران · قرّب بإصبعين للتكبير"],
    trueModel: ["True 360° model — drag to rotate it from every side.", "نموذج 360° حقيقي — اسحبه لتدويره من كل الجهات."],
    noModel: ["No 3D file added for this piece yet. Add one in the dashboard (GLB, OBJ, FBX, STL and more) for true 3D preview.", "لم يُضف ملف ثلاثي أبعاد لهذه القطعة بعد. أضف واحدًا من لوحة التحكم (GLB أو OBJ أو FBX أو STL وغيرها) لمعاينة ثلاثية أبعاد حقيقية."],
    chooseImage: ["Choose an image file for the photo preview.", "اختر ملف صورة لمعاينة الصورة."],
    photoTooBig: ["Choose a photo under 10 MB.", "اختر صورة أقل من 10 ميغابايت."],
    photoInRoom: ["Your photo is in the room — drag it into place.", "صورتك الآن في الغرفة — اسحبها إلى مكانها."],
    roomModelFail: ["The 3D room could not be opened; showing the standard room.", "تعذّر فتح الغرفة ثلاثية الأبعاد؛ نعرض الغرفة القياسية."],
    modelFail: ["This 3D file could not be opened. Supported: GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ, ZIP. If it needs textures, upload the ZIP package or select the .mtl/texture files together.", "تعذّر فتح هذا الملف ثلاثي الأبعاد. الصيغ المدعومة: GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ, ZIP. إذا كان يحتاج إلى خامات، ارفع حزمة ZIP أو اختر ملفات .mtl والخامات معًا."],
    webglFail: ["3D preview could not start. Try a browser with WebGL enabled.", "تعذّر بدء المعاينة ثلاثية الأبعاد. جرّب متصفحًا يدعم WebGL."],
    checkoutSoon: ["Checkout is not connected yet. Your bag is ready for a storefront integration.", "الدفع غير مرتبط بعد. حقيبتك جاهزة للربط مع متجر إلكتروني."],
    newsletterSoon: ["Thanks for stopping by. Our notes aren't connected just yet.", "شكرًا لزيارتك. رسائلنا غير مرتبطة بعد."],
    // headings with markup (data-i18n)
    heroTitle: ["Make room<br />for <em>living.</em>", "اصنع مساحة<br />من أجل <em>الحياة.</em>"],
    collectionTitle: ["Find your <em>somewhere.</em>", "اعثر على <em>مكانك.</em>"],
    piecesTitle: ["Everyday, <em>elevated.</em>", "كل يوم، <em>بمستوى أرقى.</em>"],
    studioTitle: ["See it in <em>your</em> room.", "شاهدها في <em>غرفتك.</em>"],
    showroomTitle: ["See it in<br />a <em>room.</em>", "شاهدها داخل<br /><em>غرفة.</em>"],
    projectsTitle: ["Designs &amp; <em>3D renders.</em>", "التصاميم و<em>الرندرات ثلاثية الأبعاد.</em>"],
    storyTitle: ["Home is a feeling.<br />Let's help you <em>find it.</em>", "البيت شعور.<br />دعنا نساعدك في <em>العثور عليه.</em>"],
    newsletterTitle: ["A little more <em>lovely.</em>", "قليل من <em>الجمال الإضافي.</em>"],
    heroStamp: ["Made for<br /><em>your</em> moment", "صُنعت من أجل<br /><em>لحظتك</em>"],
    heroNote: ["Good design.<br />Better days.", "تصميم جميل.<br />أيام أجمل."],
    footerTagline: ["Furniture for<br />the moments that matter.", "أثاث من أجل<br />اللحظات المهمة."],
    showroomProof: ["Pick a room. Take a closer look.<br />Move things around to make it yours.", "اختر غرفة. انظر عن قرب.<br />حرّك الأشياء لتصبح على ذوقك."],
    servicesTitle: ["We design <em>your</em> space.", "نصمم <em>مساحتك.</em>"],
    inquiryTitle: ["Request a <em>design.</em>", "اطلب <em>تصميمًا.</em>"],
    inquiryNameRequired: ["Please add your name.", "يرجى إضافة اسمك."],
    inquiryPhoneRequired: ["Please add a valid phone / WhatsApp number.", "يرجى إضافة رقم هاتف / واتساب صحيح."],
    inquiryEmailInvalid: ["Please check the email address, or leave it empty.", "يرجى التحقق من البريد الإلكتروني أو تركه فارغًا."],
    inquiryServiceRequired: ["Please choose the service you need.", "يرجى اختيار الخدمة التي تحتاجها."],
    inquiryPhotoTooBig: ["Choose a reference photo under 8 MB.", "اختر صورة مرجعية أقل من 8 ميغابايت."],
    inquirySending: ["Sending your request…", "جارٍ إرسال طلبك…"],
    inquirySuccess: ["Thank you! Your design request was sent. The AQIQ studio will contact you soon.", "شكرًا لك! تم إرسال طلب التصميم. سيتواصل معك استوديو عقيق قريبًا."],
    inquiryStaticUnavailable: ["The online form is not available on this preview page, so your request was not sent. Please contact AQIQ directly using the options below or the contact section.", "النموذج الإلكتروني غير متاح في صفحة المعاينة هذه، لذلك لم يتم إرسال طلبك. يرجى التواصل مع عقيق مباشرة عبر الخيارات أدناه أو قسم التواصل."],
    inquiryStaticWhatsApp: ["Send via WhatsApp", "الإرسال عبر واتساب"],
    inquiryStaticEmail: ["Send via email", "الإرسال عبر البريد الإلكتروني"],
    inquiryStaticCall: ["Call AQIQ", "اتصل بعقيق"],
    inquiryStaticSubject: ["AQIQ design inquiry", "طلب تصميم من عقيق"],
    // dashboard dynamic
    statPieces: ["Furniture pieces", "قطع الأثاث"], statPublished: ["Published", "منشورة"],
    statModels: ["With optional 3D", "مع ثلاثي أبعاد اختياري"], statProjects: ["Designs & renders", "التصاميم والرندرات"],
    statNewInquiries: ["New inquiries", "طلبات جديدة"],
    inquiries: ["Inquiries", "الطلبات"], clientRequests: ["Client requests", "طلبات العملاء"],
    filterByStatus: ["Filter by status", "التصفية حسب الحالة"],
    inquiryStatus_new: ["New", "جديد"], inquiryStatus_contacted: ["Contacted", "تم التواصل"],
    inquiryStatus_quoted: ["Quoted", "تم إرسال عرض سعر"], inquiryStatus_done: ["Done", "مكتمل"],
    inquiryStatusLabel: ["Status", "الحالة"], internalNotes: ["Internal notes", "ملاحظات داخلية"],
    notesPlaceholder: ["Notes for the studio only…", "ملاحظات للاستوديو فقط…"],
    preferredContact: ["Preferred contact", "طريقة التواصل المفضلة"],
    "contact_WhatsApp": ["WhatsApp", "واتساب"], "contact_Call": ["Call", "مكالمة"], "contact_Email": ["Email", "بريد إلكتروني"],
    save: ["Save", "حفظ"], noInquiries: ["No inquiries yet. New design requests from the website will appear here.", "لا توجد طلبات بعد. ستظهر طلبات التصميم الجديدة من الموقع هنا."],
    inquiryUpdated: ["Inquiry updated.", "تم تحديث الطلب."],
    confirmDeleteInquiry: ["Delete this inquiry?", "حذف هذا الطلب؟"],
    inquiryDeleted: ["Inquiry deleted.", "تم حذف الطلب."],
    helpInquiries: ["<strong style=\"color:var(--ink)\">Inquiries:</strong> design requests from the website form arrive in the Inquiries tab. Call or WhatsApp the client, update the status (new → contacted → quoted → done), and keep internal notes. Inquiries are private — only signed-in dashboard users can see them.", "<strong style=\"color:var(--ink)\">الطلبات:</strong> تصل طلبات التصميم من نموذج الموقع إلى تبويب الطلبات. اتصل بالعميل أو راسله عبر واتساب، وحدّث الحالة (جديد ← تم التواصل ← تم إرسال عرض سعر ← مكتمل)، واحتفظ بملاحظات داخلية. الطلبات خاصة — لا يراها إلا مستخدمو لوحة التحكم المسجلون."],
    published: ["Published", "منشورة"], hidden: ["Hidden", "مخفية"],
    edit: ["Edit", "تعديل"], hide: ["Hide", "إخفاء"], publish: ["Publish", "نشر"], delete: ["Delete", "حذف"],
    roomBadge: ["3D room", "غرفة ثلاثية الأبعاد"],
    noFurnitureMatch: ["No furniture matches. Add your first piece.", "لا يوجد أثاث مطابق. أضف أول قطعة."],
    noDesignsMatch: ["No designs match. Add a new design with its 3D renders.", "لا توجد تصاميم مطابقة. أضف تصميمًا جديدًا مع رندراته ثلاثية الأبعاد."],
    current: ["Current:", "الحالي:"], removeCurrentFile: ["Remove current file", "إزالة الملف الحالي"],
    pieceName: ["Piece name", "اسم القطعة"], category: ["Category", "الفئة"],
    priceSar: ["Price (SAR)", "السعر (ريال)"], shortDetail: ["Short detail", "وصف قصير"],
    description: ["Description", "الوصف"], visibility: ["Visibility", "الظهور"],
    publishedOnSite: ["Published on website", "منشورة على الموقع"],
    hiddenDraft: ["Hidden (draft)", "مخفية (مسودة)"],
    productPhoto: ["Product photo (JPG/PNG/WebP, max 8 MB)", "صورة المنتج (JPG/PNG/WebP، حتى 8 ميغابايت)"],
    orPhotoUrl: ["…or photo URL", "…أو رابط الصورة"],
    modelField: ["3D file for true 3D preview — GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ or ZIP (max 50 MB). For OBJ/glTF select the .mtl/texture files together too.", "ملف ثلاثي أبعاد للمعاينة الحقيقية — GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ أو ZIP (حتى 50 ميغابايت). لصيغ OBJ/glTF اختر ملفات .mtl والخامات معًا أيضًا."],
    roomModelField: ["3D room model (optional, same formats)", "نموذج غرفة ثلاثي الأبعاد (اختياري، نفس الصيغ)"],
    designTitle: ["Design title", "عنوان التصميم"], roomType: ["Room type", "نوع الغرفة"],
    location: ["Location", "الموقع"], summary: ["Summary", "الملخص"],
    coverPhoto: ["Cover image (JPG/PNG/WebP, max 8 MB)", "صورة الغلاف (JPG/PNG/WebP، حتى 8 ميغابايت)"],
    orCoverUrl: ["…or cover image URL", "…أو رابط صورة الغلاف"],
    rendersEditorTitle: ["3D render images", "صور الرندر ثلاثية الأبعاد"],
    uploadRenders: ["Upload new 3D renders (select several, JPG/PNG/WebP, max 8 MB each)", "ارفع رندرات ثلاثية الأبعاد جديدة (اختر عدة صور، JPG/PNG/WebP، حتى 8 ميغابايت لكل منها)"],
    noRendersYet: ["No renders yet — upload render images below.", "لا توجد رندرات بعد — ارفع صور الرندر بالأسفل."],
    rendersSelected: ["{n} render image(s) selected — they will be added when you save.", "تم اختيار {n} صورة رندر — ستُضاف عند الحفظ."],
    coverImage: ["Cover", "الغلاف"], setAsCover: ["Set as cover", "تعيين كغلاف"],
    remove: ["Remove", "إزالة"],
    moveRenderLeft: ["Move render earlier", "نقل الرندر إلى الأمام"],
    moveRenderRight: ["Move render later", "نقل الرندر إلى الخلف"],
    saveChanges: ["Save changes", "حفظ التغييرات"], addFurniture: ["Add furniture", "إضافة أثاث"],
    addDesign: ["Add design", "إضافة تصميم"], editFurniture: ["Edit furniture", "تعديل الأثاث"],
    editDesign: ["Edit design", "تعديل التصميم"],
    collection: ["Collection", "المجموعة"], portfolio: ["Portfolio", "الأعمال"], site: ["Site", "الموقع"],
    furniture: ["Furniture", "الأثاث"], designsRenders: ["Designs & 3D renders", "التصاميم والرندرات ثلاثية الأبعاد"],
    settingsHelp: ["Settings & help", "الإعدادات والمساعدة"],
    addFurnitureArrow: ["Add furniture ↗", "إضافة أثاث ↗"], addDesignArrow: ["Add design ↗", "إضافة تصميم ↗"],
    savedUpdated: ["Saved. The website is updated.", "تم الحفظ. تم تحديث الموقع."],
    hiddenFromSite: ["Hidden from the website.", "تم الإخفاء من الموقع."],
    publishedOnWebsite: ["Published on the website.", "تم النشر على الموقع."],
    confirmDeleteFurniture: ["Delete this furniture piece?", "حذف قطعة الأثاث هذه؟"],
    confirmDeleteDesign: ["Delete this design and its renders?", "حذف هذا التصميم ورندراته؟"],
    furnitureDeleted: ["Furniture deleted.", "تم حذف الأثاث."], designDeleted: ["Design deleted.", "تم حذف التصميم."],
    requestFailed: ["The request could not be completed.", "تعذّر إكمال الطلب."],
    detailPlaceholder: ["A favorite place to land", "مكانك المفضل للاسترخاء"],
    welcomeUser: ["Signed in as {name}", "مسجل الدخول باسم {name}"],
    passwordChanged: ["Password changed.", "تم تغيير كلمة المرور."],
    accountCreated: ["Dashboard account created. Welcome!", "تم إنشاء حساب لوحة التحكم. مرحبًا بك!"],
    website: ["Website", "الموقع"], editWebsiteText: ["Edit Website Text", "تعديل نصوص الموقع"],
    contactLocation: ["Contact & Location", "التواصل والموقع"], callUs: ["Call us", "اتصل بنا"],
    contactTitle: ["Visit the <em>studio.</em>", "زر <em>الاستوديو.</em>"],
    settingsSaved: ["Settings saved. Reload the website to see your changes.", "تم حفظ الإعدادات. أعد تحميل الموقع لرؤية التغييرات."],
    settingsReset: ["Reset to defaults. Reload the website to see them.", "تمت الإعادة إلى الافتراضي. أعد تحميل الموقع لرؤيتها."],
    confirmResetSettings: ["Reset website text AND contact settings to defaults?", "إعادة نصوص الموقع وإعدادات التواصل إلى الافتراضي؟"],
    "group_Announcement & hero": ["Announcement & hero", "الشريط العلوي والواجهة"],
    "group_Slideshow captions": ["Slideshow captions", "تعليقات عرض الصور"],
    "group_Collection & pieces": ["Collection & pieces", "المجموعة والقطع"],
    "group_Services": ["Services", "الخدمات"],
    "group_Designs & 3D renders": ["Designs & 3D renders", "التصاميم والرندرات"],
    "group_Virtual studio & showroom": ["Virtual studio & showroom", "الاستوديو الافتراضي وصالة العرض"],
    "group_Story, newsletter & footer": ["Story, newsletter & footer", "قصتنا والنشرة والتذييل"],
    field_announcement: ["Announcement bar", "الشريط العلوي"], field_heroEyebrow: ["Hero eyebrow", "سطر الواجهة الصغير"],
    field_heroHeadline: ["Hero headline", "عنوان الواجهة"], field_heroDescription: ["Hero description", "وصف الواجهة"],
    field_heroCtaExplore: ["Hero button 1", "زر الواجهة ١"], field_heroCtaDesigns: ["Hero button 2", "زر الواجهة ٢"],
    field_heroCtaPhoto: ["Hero link", "رابط الواجهة"],
    field_slideCaption1: ["Slide 1 caption", "تعليق الشريحة ١"], field_slideCaption2: ["Slide 2 caption", "تعليق الشريحة ٢"],
    field_slideCaption3: ["Slide 3 caption", "تعليق الشريحة ٣"], field_slideCaption4: ["Slide 4 caption", "تعليق الشريحة ٤"],
    field_collectionEyebrow: ["Collection eyebrow", "سطر المجموعة الصغير"], field_collectionTitle: ["Collection heading", "عنوان المجموعة"],
    field_piecesEyebrow: ["Pieces eyebrow", "سطر القطع الصغير"], field_piecesTitle: ["Pieces heading", "عنوان القطع"],
    field_servicesEyebrow: ["Services eyebrow", "سطر الخدمات الصغير"], field_servicesTitle: ["Services heading", "عنوان الخدمات"],
    field_servicesIntro: ["Services intro", "مقدمة الخدمات"],
    field_designsEyebrow: ["Designs eyebrow", "سطر التصاميم الصغير"], field_designsTitle: ["Designs heading", "عنوان التصاميم"],
    field_designsIntro: ["Designs intro", "مقدمة التصاميم"],
    field_studioEyebrow: ["Studio eyebrow", "سطر الاستوديو الصغير"], field_studioTitle: ["Studio heading", "عنوان الاستوديو"],
    field_showroomEyebrow: ["Showroom eyebrow", "سطر صالة العرض الصغير"], field_showroomTitle: ["Showroom heading", "عنوان صالة العرض"],
    field_showroomText: ["Showroom text", "نص صالة العرض"],
    field_storyEyebrow: ["Story eyebrow", "سطر قصتنا الصغير"], field_storyTitle: ["Story heading", "عنوان قصتنا"],
    field_newsletterEyebrow: ["Newsletter eyebrow", "سطر النشرة الصغير"], field_newsletterTitle: ["Newsletter heading", "عنوان النشرة"],
    field_newsletterText: ["Newsletter text", "نص النشرة"],
    field_footerTagline: ["Footer tagline", "شعار التذييل"], field_footerCopyright: ["Footer copyright", "حقوق التذييل"],
    contactField_businessName: ["Business name", "اسم النشاط"], contactField_phone: ["Phone", "الهاتف"],
    contactField_whatsapp: ["WhatsApp number", "رقم واتساب"], contactField_email: ["Email", "البريد الإلكتروني"],
    contactField_address: ["Address", "العنوان"], contactField_city: ["City", "المدينة"],
    contactField_workingHours: ["Working hours", "ساعات العمل"],
    contactField_mapsUrl: ["Google Maps / directions URL", "رابط خرائط جوجل / الاتجاهات"],
    contactField_instagramUrl: ["Instagram URL", "رابط إنستغرام"], contactField_tiktokUrl: ["TikTok URL", "رابط تيك توك"],
    contactField_xUrl: ["X (Twitter) URL", "رابط X (تويتر)"], contactField_facebookUrl: ["Facebook URL", "رابط فيسبوك"],
    viewIn3d: ["View in 3D", "عرض ثلاثي الأبعاد"],
    viewIn3dArrow: ["View in 3D ↗", "عرض ثلاثي الأبعاد ↗"],
    preview3d: ["Preview 3D", "معاينة ثلاثية الأبعاد"],
    loading3d: ["Loading 3D… {n}%", "جارٍ تحميل ثلاثي الأبعاد… {n}%"],
    loading3dPlain: ["Loading 3D…", "جارٍ تحميل ثلاثي الأبعاد…"],
    modelReady: ["{format} model — drag to rotate, scroll or pinch to zoom, right-drag to pan.", "نموذج {format} — اسحب للتدوير، ومرّر أو قرّب بإصبعين للتكبير، واسحب بالزر الأيمن للإزاحة."],
    autoRotate: ["Auto-rotate", "تدوير تلقائي"],
    resetView: ["Reset view", "إعادة العرض"],
    wireframe: ["Wireframe", "إطار سلكي"],
    fullscreen: ["Fullscreen", "ملء الشاشة"],
    chooseModelFirst: ["Choose a 3D file first, then preview it here.", "اختر ملفًا ثلاثي الأبعاد أولًا، ثم عاينه هنا."],
    modelFilesSelected: ["{n} file(s) selected for the 3D preview.", "تم اختيار {n} ملف للمعاينة ثلاثية الأبعاد."],
    designModelField: ["3D file for this design — GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ or ZIP (max 50 MB). Select .mtl/textures together for OBJ/glTF.", "ملف ثلاثي أبعاد لهذا التصميم — GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ أو ZIP (حتى 50 ميغابايت). اختر ملفات .mtl والخامات معًا لصيغ OBJ/glTF."],
    modelBadge: ["3D {format}", "3D {format}"],
    close3dPreview: ["Close 3D preview", "إغلاق المعاينة ثلاثية الأبعاد"],
    modelPreviewLabel: ["AQIQ 3D PREVIEW", "معاينة عقيق ثلاثية الأبعاد"],
    quickAddFurniture: ["+ Furniture", "+ أثاث"], quickAddDesign: ["+ Design & renders", "+ تصميم ورندرات"],
    quickInquiries: ["Inquiries", "الطلبات"], quickEditText: ["Edit website text", "تعديل نصوص الموقع"],
    quickContact: ["Contact & location", "التواصل والموقع"], quickViewSite: ["View website ↗", "عرض الموقع ↗"],
    statDesignsPublished: ["Published designs", "تصاميم منشورة"], statTotalInquiries: ["Total inquiries", "إجمالي الطلبات"],
    imageUnavailable: ["Image unavailable", "الصورة غير متاحة"]
  };

  /* Exact English UI text -> Arabic, for static page copy. */
  var TEXT = {
    "Furniture made for the feeling of home": "أثاث صُنع ليشعرك بدفء البيت",
    "Find your new favorite ↗": "اعثر على قطعتك المفضلة الجديدة ↗",
    "Collection": "المجموعة", "Pieces": "القطع", "Interiors": "التصاميم الداخلية",
    "Virtual studio": "الاستوديو الافتراضي", "Our story": "قصتنا", "Designs & renders": "التصاميم والرندرات", "Services": "الخدمات", "Request a design": "اطلب تصميمًا",
    "A softer place to land": "مكان ألطف للاسترخاء",
    "Pieces that make slowing down feel natural. Thoughtfully designed to turn the everyday into something lovely.":
      "قطع تجعل التمهّل يبدو طبيعيًا. مصممة بعناية لتحويل كل يوم إلى شيء جميل.",
    "Explore the collection ↗": "استكشف المجموعة ↗",
    "Designs & 3D renders": "التصاميم والرندرات ثلاثية الأبعاد",
    "Try your photo →": "جرّب صورتك ←",
    "Curated pieces": "قطع مختارة", "Room previews": "معاينات الغرف", "3D viewing": "مشاهدة ثلاثية الأبعاد",
    "Scroll to discover": "مرّر للاكتشاف",
    "Made with intention": "صُنع بقصد وعناية", "Designed for real life": "مصمم للحياة الحقيقية",
    "At home with you": "في بيتك معك", "Preview in 360°": "معاينة 360°", "Fullscreen": "ملء الشاشة", "Wireframe": "إطار سلكي", "View in 3D": "عرض ثلاثي الأبعاد", "Prices in SAR": "الأسعار بالريال السعودي",
    "Consider this your invitation": "اعتبر هذه دعوتك",
    "Shop all furniture →": "تسوق كل الأثاث ←",
    "01 — Gather": "01 — اجتمعوا", "02 — Unwind": "02 — استرخوا", "03 — Come together": "03 — التقوا معًا",
    "Living ↗": "المعيشة ↗", "Bedroom ↗": "غرفة النوم ↗", "Dining ↗": "الطعام ↗",
    "Living": "المعيشة", "Bedroom": "غرفة النوم", "Dining": "الطعام", "Kitchen": "المطبخ", "Office": "المكتب",
    "A few things we love": "بعض الأشياء التي نحبها",
    "All pieces": "كل القطع",
    "AQIQ virtual studio": "استوديو عقيق الافتراضي",
    "Photo room preview": "معاينة الصورة في غرفة",
    "Upload a photo ↗": "ارفع صورة ↗",
    "View designs & renders ↗": "عرض التصاميم والرندرات ↗",
    "A room of your own, a little more you.": "غرفة خاصة بك، تشبهك أكثر.",
    "Try before you fall in love": "جرّب قبل أن تقع في الحب",
    "Some things you just have to see at home. Step into our virtual room, find your favorite piece, and make yourself comfortable.":
      "بعض الأشياء يجب أن تراها في بيتك. ادخل غرفتنا الافتراضية، واعثر على قطعتك المفضلة، واجعل نفسك مرتاحًا.",
    "Enter the virtual room ↗": "ادخل الغرفة الافتراضية ↗",
    "Interior design services": "خدمات التصميم الداخلي",
    "Tell us about your room and our studio will shape it around how you live — layout, furniture, colours and finishing touches.": "أخبرنا عن غرفتك وسيشكّلها استوديونا حول أسلوب حياتك — التوزيع والأثاث والألوان واللمسات الأخيرة.",
    "Living Room Design": "تصميم غرفة المعيشة",
    "A warm, gathered living space with seating, lighting and pieces that invite people to stay.": "مساحة معيشة دافئة تجمع الأحبة، بمقاعد وإضاءة وقطع تدعو للبقاء.",
    "Bedroom Design": "تصميم غرفة النوم",
    "A calm retreat with soft layers, natural wood and quiet light, made for real rest.": "ملاذ هادئ بطبقات ناعمة وخشب طبيعي وضوء هادئ، صُنع لراحة حقيقية.",
    "Kitchen Design": "تصميم المطبخ",
    "An honest, generous kitchen where cooking, gathering and everyday life meet.": "مطبخ صادق وواسع يلتقي فيه الطبخ والتجمع والحياة اليومية.",
    "Office Design": "تصميم المكتب",
    "A focused workspace with a considered desk, deep chair and a calm backdrop.": "مساحة عمل مركزة بمكتب مدروس وكرسي عميق وخلفية هادئة.",
    "Full Home Design": "تصميم المنزل بالكامل",
    "One connected feeling through the whole home — every room designed together.": "شعور واحد مترابط في المنزل كله — كل غرفة مصممة معًا.",
    "Custom Furniture": "أثاث مخصص",
    "A piece made for your space and your life, designed with the studio from first sketch to finish.": "قطعة صُنعت لمساحتك وحياتك، مصممة مع الاستوديو من أول رسم حتى اللمسة الأخيرة.",
    "Request a design →": "اطلب تصميمًا ←",
    "Not sure where to start? Tell us a little about your space.": "لست متأكدًا من أين تبدأ؟ أخبرنا قليلًا عن مساحتك.",
    "Contact": "تواصل معنا",
    "Contact & location": "التواصل والموقع",
    "Come and see the pieces in person, or reach us the way that suits you.": "تعال وشاهد القطع بنفسك، أو تواصل معنا بالطريقة التي تناسبك.",
    "Get Directions ↗": "احصل على الاتجاهات ↗",
    "Call us": "اتصل بنا", "WhatsApp ↗": "واتساب ↗", "Email us": "راسلنا بالبريد",
    "Planning a room?": "هل تخطط لغرفة؟",
    "Send a design request and the studio will contact you — or message us directly and tell us about your space.": "أرسل طلب تصميم وسيتواصل معك الاستوديو — أو راسلنا مباشرة وأخبرنا عن مساحتك.",
    "Edit Website Text": "تعديل نصوص الموقع", "Contact & Location": "التواصل والموقع",
    "Website text": "نصوص الموقع",
    "Save website text": "حفظ نصوص الموقع", "Reset to defaults": "إعادة إلى الافتراضي",
    "Save contact settings": "حفظ إعدادات التواصل",
    "Edit the words on the homepage in English and Arabic. Use *word* for gold italic in headlines and press Enter for a new line. Save, then reload the website to see your changes.": "عدّل كلمات الصفحة الرئيسية بالعربية والإنجليزية. استخدم *كلمة* للخط الذهبي المائل في العناوين واضغط Enter لسطر جديد. احفظ ثم أعد تحميل الموقع لرؤية التغييرات.",
    "These details appear in the Contact section and footer. Add your address or a Google Maps link and visitors get a prominent “Get Directions” button.": "تظهر هذه البيانات في قسم التواصل والتذييل. أضف عنوانك أو رابط خرائط جوجل وسيظهر للزوار زر بارز «احصل على الاتجاهات».",
    "Request a design ↗": "اطلب تصميمًا ↗",
    "Start your design": "ابدأ تصميمك",
    "Tell us what you are dreaming of. Share a few details — and a photo of your room if you have one — and the AQIQ studio will contact you to talk through ideas, timing and budget.": "أخبرنا بما تحلم به. شارك بعض التفاصيل — وصورة لغرفتك إن وجدت — وسيتواصل معك استوديو عقيق للحديث عن الأفكار والتوقيت والميزانية.",
    "We reply on WhatsApp, by call or email — your choice.": "نرد عبر واتساب أو مكالمة أو بريد إلكتروني — حسب اختيارك.",
    "Your details go only to the AQIQ studio dashboard.": "تفاصيلك تصل فقط إلى لوحة تحكم استوديو عقيق.",
    "No obligation — the first conversation is just to understand your space.": "بدون أي التزام — المحادثة الأولى فقط لفهم مساحتك.",
    "Your name *": "اسمك *", "Phone / WhatsApp *": "الهاتف / واتساب *",
    "Email (optional)": "البريد الإلكتروني (اختياري)", "City": "المدينة",
    "Service needed *": "الخدمة المطلوبة *", "Choose a service": "اختر خدمة",
    "Room type": "نوع الغرفة", "Choose a room": "اختر غرفة",
    "Full Home": "المنزل بالكامل", "Other": "أخرى",
    "Budget range (SAR)": "نطاق الميزانية (ريال)", "Choose a budget": "اختر ميزانية",
    "Under SAR 10,000": "أقل من 10,000 ريال", "SAR 10,000 – 25,000": "10,000 – 25,000 ريال",
    "SAR 25,000 – 50,000": "25,000 – 50,000 ريال", "SAR 50,000 – 100,000": "50,000 – 100,000 ريال",
    "Over SAR 100,000": "أكثر من 100,000 ريال", "Not sure yet": "لست متأكدًا بعد",
    "Room size": "حجم الغرفة",
    "Tell us about your space": "أخبرنا عن مساحتك",
    "Preferred contact": "طريقة التواصل المفضلة",
    "WhatsApp": "واتساب", "Call": "مكالمة", "Email": "بريد إلكتروني",
    "Reference photo (optional)": "صورة مرجعية (اختياري)",
    "Send my request ↗": "أرسل طلبي ↗",
    "New designs from the studio": "تصاميم جديدة من الاستوديو",
    "Tap any design to preview its renders up close.": "اضغط على أي تصميم لمعاينة رندراته عن قرب.",
    "A little more about us": "نبذة عنا",
    "A note from AQIQ →": "رسالة من عقيق ←",
    "The beauty is in the little things.": "الجمال في التفاصيل الصغيرة.",
    "Letters from home": "رسائل من البيت",
    "New arrivals, thoughtful finds, and small ways to make home feel like you.":
      "وصل حديثًا، واكتشافات جميلة، وطرق صغيرة لجعل البيت يشبهك.",
    "Sign me up →": "اشترك ←",
    "Shop the collection": "تسوق المجموعة", "Studio dashboard ↗": "لوحة تحكم الاستوديو ↗", "Dashboard": "لوحة التحكم", "Bag": "الحقيبة",
    "Signature pieces": "قطع مميزة", "Rooms, composed": "غرف متناسقة", "Craft warranty": "ضمان الحرفية",
    "Designs": "التصاميم", "Studio": "الاستوديو", "Story": "قصتنا", "Shop the collection ↗": "تسوق المجموعة ↗",
    "© 2026 AQIQ Furniture & Designs": "© 2026 عقيق للأثاث والتصاميم",
    "Made for living, wherever you call home.": "صُنع للحياة، أينما كان بيتك.",
    "Back to top ↑": "العودة إلى الأعلى ↑",
    "AQIQ ROOM VIEW": "عرض غرفة عقيق",
    "Drag the piece to move it": "اسحب القطعة لتحريكها",
    "In a room": "داخل غرفة", "360° 3D": "360° ثلاثي الأبعاد",
    "Living room": "غرفة المعيشة",
    "Add a photo to place it in this room.": "أضف صورة لوضعها في هذه الغرفة.",
    "Setting the scene…": "جارٍ تجهيز المشهد…",
    "Size": "الحجم", "Rotate": "التدوير", "Tilt": "الإمالة", "Flip": "قلب", "Reset": "إعادة تعيين",
    "Your photo": "صورتك",
    "Auto-rotate": "تدوير تلقائي", "Reset view": "إعادة تعيين العرض", "Zoom": "تكبير",
    "Take a closer look": "انظر عن قرب",
    "Thoughtful details": "تفاصيل مدروسة",
    "Natural textures · Made for living": "خامات طبيعية · صُنعت للحياة",
    "Add to bag ↗": "أضف إلى الحقيبة ↗",
    "Your room, a fresh perspective. Switch rooms, move the piece, or open the 360° view when a 3D model is available.":
      "غرفتك من منظور جديد. بدّل الغرف، وحرّك القطعة، أو افتح عرض 360° عند توفر نموذج ثلاثي الأبعاد.",
    "A lovely choice": "اختيار جميل", "Your bag": "حقيبتك",
    "Nothing here just yet.": "لا شيء هنا بعد.",
    "There's something lovely waiting for you.": "هناك شيء جميل بانتظارك.",
    "Explore the collection": "استكشف المجموعة",
    "Subtotal": "المجموع الفرعي",
    "Shipping and any applicable taxes are calculated at checkout.": "يُحسب الشحن وأي ضرائب عند إتمام الشراء.",
    "Continue to checkout ↗": "المتابعة إلى الدفع ↗",
    "Keep looking around →": "تابع التصفح ←",
    "Search": "بحث",
    "Skip to content": "تخطَّ إلى المحتوى", "Skip to dashboard": "تخطَّ إلى لوحة التحكم",
    "Why AQIQ": "لماذا عقيق", "Design consultation": "استشارة تصميم",
    "Talk through your room, style and budget with the studio before you commit.": "ناقش غرفتك وأسلوبك وميزانيتك مع الاستوديو قبل أن تلتزم.",
    "Delivery & placement": "التوصيل والوضع في المكان",
    "Careful delivery and in-room placement arranged around your schedule.": "توصيل بعناية ووضع داخل الغرفة بترتيب يناسب جدولك.",
    "Quality promise": "وعد الجودة",
    "Thoughtful materials and finishes, checked piece by piece before handover.": "خامات وتشطيبات مدروسة، تُفحص قطعة قطعة قبل التسليم.",
    "Preview before you decide": "عاين قبل أن تقرر",
    "See pieces in a room, browse 3D renders, and open true 3D models when available.": "شاهد القطع داخل غرفة، وتصفح الرندرات ثلاثية الأبعاد، وافتح النماذج ثلاثية الأبعاد الحقيقية عند توفرها.",
    "Quick links": "روابط سريعة", "Furniture pieces": "قطع الأثاث", "Interior design": "التصميم الداخلي",
    "Add your phone, address and hours in Dashboard → Contact & Location.": "أضف هاتفك وعنوانك وساعات العمل من لوحة التحكم ← التواصل والموقع.",
    "Privacy": "الخصوصية", "Terms": "الشروط",
    // dashboard static
    "AQIQ design studio": "استوديو عقيق للتصميم",
    "Welcome back.": "مرحبًا بعودتك.",
    "Create your dashboard account": "أنشئ حساب لوحة التحكم",
    "First time here? Choose a username and password for your dashboard. You will use them to sign in next time.":
      "أول مرة هنا؟ اختر اسم مستخدم وكلمة مرور للوحة التحكم. ستستخدمهما لتسجيل الدخول في المرة القادمة.",
    "Username": "اسم المستخدم", "Password": "كلمة المرور",
    "Confirm password": "تأكيد كلمة المرور",
    "Enter dashboard →": "دخول لوحة التحكم ←",
    "Create account & enter →": "إنشاء الحساب والدخول ←",
    "Furniture": "الأثاث", "Designs & 3D renders": "التصاميم والرندرات ثلاثية الأبعاد", "Inquiries": "الطلبات", "Settings & help": "الإعدادات والمساعدة",
    "Sign out": "تسجيل الخروج", "View website ↗": "عرض الموقع ↗",
    "Collection": "المجموعة", "Add furniture ↗": "إضافة أثاث ↗",
    "How this dashboard works": "كيف تعمل لوحة التحكم هذه",
    "Change password": "تغيير كلمة المرور",
    "Current password": "كلمة المرور الحالية", "New password": "كلمة المرور الجديدة",
    "Confirm new password": "تأكيد كلمة المرور الجديدة",
    "Update password": "تحديث كلمة المرور",
    "This dashboard password is managed by the server environment variables (ADMIN_PASSWORD). Change it there and restart the server.":
      "كلمة مرور لوحة التحكم هذه تُدار من متغيرات بيئة الخادم (ADMIN_PASSWORD). غيّرها هناك وأعد تشغيل الخادم.",
    // server errors shown in dashboard
    "Incorrect username or password.": "اسم المستخدم أو كلمة المرور غير صحيحة.",
    "A dashboard account already exists. Sign in instead.": "يوجد حساب لوحة تحكم بالفعل. سجّل الدخول بدلًا من ذلك.",
    "Too many attempts. Wait 15 minutes and try again.": "محاولات كثيرة جدًا. انتظر 15 دقيقة وحاول مجددًا.",
    "Choose a username of 3–40 letters, numbers, dots, dashes or underscores.": "اختر اسم مستخدم من 3 إلى 40 حرفًا أو رقمًا أو نقطة أو شرطة.",
    "Choose a password of at least 8 characters.": "اختر كلمة مرور من 8 أحرف على الأقل.",
    "The two passwords do not match.": "كلمتا المرور غير متطابقتين.",
    "No dashboard account yet. Create your username and password first.": "لا يوجد حساب لوحة تحكم بعد. أنشئ اسم المستخدم وكلمة المرور أولًا.",
    "Current password is incorrect.": "كلمة المرور الحالية غير صحيحة.",
    "Please add your name.": "يرجى إضافة اسمك.",
    "Please add a valid phone / WhatsApp number.": "يرجى إضافة رقم هاتف / واتساب صحيح.",
    "Please check the email address, or leave it empty.": "يرجى التحقق من البريد الإلكتروني أو تركه فارغًا.",
    "Please choose the service you need.": "يرجى اختيار الخدمة التي تحتاجها.",
    "Please choose a room type.": "يرجى اختيار نوع الغرفة.",
    "Please choose a budget range.": "يرجى اختيار نطاق الميزانية.",
    "Please choose how we should contact you.": "يرجى اختيار طريقة التواصل معك.",
    "Too many requests. Please wait a little and try again, or contact us on WhatsApp.": "طلبات كثيرة جدًا. انتظر قليلًا وحاول مجددًا، أو تواصل معنا عبر واتساب.",
    "All inquiries": "كل الطلبات", "New": "جديد", "Contacted": "تم التواصل",
    "Quoted": "تم إرسال عرض سعر", "Done": "مكتمل",
    "Choose a new password of at least 8 characters.": "اختر كلمة مرور جديدة من 8 أحرف على الأقل."
  };
  var TEXT_REVERSE = {};
  Object.keys(TEXT).forEach(function (en) { TEXT_REVERSE[TEXT[en]] = en; });
  var ATTRS = {
    "Search furniture": "ابحث عن أثاث", "What are you looking for?": "عمّ تبحث؟",
    "Open menu": "فتح القائمة", "Open shopping bag": "فتح حقيبة التسوق",
    "AQIQ home": "الصفحة الرئيسية لعقيق", "Main navigation": "التنقل الرئيسي",
    "Our promise": "وعدنا", "Filter by category": "التصفية حسب الفئة",
    "AQIQ at a glance": "عقيق في لمحة", "Close preview": "إغلاق المعاينة",
    "Preview mode": "وضع المعاينة", "Room setting": "إعداد الغرفة",
    "Furniture piece placed in the room": "قطعة أثاث موضوعة في الغرفة",
    "Close shopping bag": "إغلاق حقيبة التسوق", "Email address": "البريد الإلكتروني",
    "Your email address": "بريدك الإلكتروني", "Your full name": "اسمك الكامل", "e.g. Riyadh": "مثال: الرياض", "e.g. 4 × 5 m": "مثال: 4 × 5 م", "Style you love, pieces you need, timing…": "الأسلوب الذي تحبه، القطع التي تحتاجها، التوقيت…", "Search dashboard…": "ابحث في لوحة التحكم…",
    "Search dashboard": "البحث في لوحة التحكم", "Dashboard sections": "أقسام لوحة التحكم",
    "Close": "إغلاق",
    "Hero slideshow": "عرض الصور الرئيسي",
    "Previous slide": "الشريحة السابقة", "Next slide": "الشريحة التالية",
    "Pause slideshow": "إيقاف العرض مؤقتًا", "Play slideshow": "تشغيل العرض",
    "Close design preview": "إغلاق معاينة التصميم",
    "Previous render": "الرندر السابق", "Next render": "الرندر التالي",
    "Design renders": "رندرات التصميم"
  };
  var ATTRS_REVERSE = {};
  Object.keys(ATTRS).forEach(function (en) { ATTRS_REVERSE[ATTRS[en]] = en; });

  function t(key, vars) {
    var entry = DICT[key];
    var text = entry ? entry[lang === "ar" ? 1 : 0] : key;
    if (vars) Object.keys(vars).forEach(function (k) { text = text.split("{" + k + "}").join(vars[k]); });
    return text;
  }
  function catLabel(value) { return DICT["cat_" + value] ? t("cat_" + value) : value; }
  function translateText(text) {
    if (lang === "ar") return TEXT[text] || text;
    return TEXT_REVERSE[text] || text;
  }

  function applyStaticTranslations(root) {
    root = root || document.body;
    if (!root) return;
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (DICT[key]) el.innerHTML = t(key);
    });
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var parent = node.parentElement;
        if (!parent || parent.closest("script,style,[data-i18n],[data-no-i18n]")) return NodeFilter.FILTER_REJECT;
        return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var raw = node.nodeValue, trimmed = raw.trim();
      var translated = translateText(trimmed);
      if (translated !== trimmed) node.nodeValue = raw.replace(trimmed, translated);
    });
    root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(function (el) {
      ["placeholder", "aria-label", "title"].forEach(function (attr) {
        var value = el.getAttribute(attr);
        if (!value) return;
        var next = lang === "ar" ? (ATTRS[value] || value) : (ATTRS_REVERSE[value] || value);
        if (next !== value) el.setAttribute(attr, next);
      });
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6efe1" : "#100e0b");
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.innerHTML = theme === "dark"
        ? '<span aria-hidden="true">☀</span><span class="prefs-label">' + t("lightMode") + "</span>"
        : '<span aria-hidden="true">☾</span><span class="prefs-label">' + t("darkMode") + "</span>";
      btn.setAttribute("aria-label", theme === "dark" ? t("switchToLight") : t("switchToDark"));
      btn.setAttribute("aria-pressed", String(theme === "light"));
    });
  }
  function applyLang() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      btn.innerHTML = '<span class="' + (lang === "en" ? "is-current" : "") + '">EN</span><span aria-hidden="true">|</span><span class="' + (lang === "ar" ? "is-current" : "") + '">عربي</span>';
      btn.setAttribute("aria-label", t("language") + ": " + (lang === "ar" ? "العربية" : "English"));
    });
    applyStaticTranslations(document.body);
    applyTheme(); // refresh toggle labels in the new language
  }
  function setTheme(next) { theme = next; store(THEME_KEY, theme); applyTheme(); }
  function setLang(next) {
    lang = next; store(LANG_KEY, lang); applyLang();
    document.dispatchEvent(new CustomEvent("aqiq:langchange", { detail: { lang: lang } }));
  }

  function injectControls() {
    document.querySelectorAll("[data-prefs-slot]").forEach(function (slot) {
      if (slot.querySelector(".prefs-controls")) return;
      var wrap = document.createElement("span");
      wrap.className = "prefs-controls";
      wrap.innerHTML =
        '<button type="button" class="prefs-button theme-toggle"></button>' +
        '<button type="button" class="prefs-button lang-toggle"></button>';
      wrap.querySelector(".theme-toggle").addEventListener("click", function () {
        setTheme(theme === "dark" ? "light" : "dark");
      });
      wrap.querySelector(".lang-toggle").addEventListener("click", function () {
        setLang(lang === "en" ? "ar" : "en");
      });
      slot.appendChild(wrap);
    });
  }

  // Apply before paint (script is in <head>), then wire controls when DOM is ready.
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.addEventListener("DOMContentLoaded", function () {
    injectControls(); applyLang();
  });

  window.AQIQ = {
    t: t, catLabel: catLabel, translateText: translateText,
    get lang() { return lang; }, get theme() { return theme; },
    setLang: setLang, setTheme: setTheme, applyStaticTranslations: applyStaticTranslations
  };
})();
