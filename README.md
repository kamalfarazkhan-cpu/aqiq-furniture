# AQIQ Furniture & Designs — Luxury Website

Luxury storefront (dark charcoal + gold, with a light ivory theme) and a
private dashboard, **Interior Design Services** with a client inquiry form,
a **Designs & 3D renders** gallery, photo room preview,
and a true 3D preview for furniture and designs that have an uploaded 3D file
(GLB, glTF, OBJ, STL, PLY, FBX, DAE, 3DS, USDZ or ZIP packages). The site and dashboard are available in
**English and Arabic (RTL)**.
No npm dependencies — just Node.js (22 or newer, for the built-in SQLite).

**Currency: Saudi Riyal (SAR).** Every price on the storefront, in the bag,
in previews and in the dashboard is in SAR, shown like `SAR 7,088`. Enter
prices in SAR in the dashboard.

## Run it locally

1. Install Node.js 22+ from https://nodejs.org
2. Open a terminal in this folder.
3. Start the server:

   ```bash
   npm start
   ```

4. Open:
   - Website: http://localhost:8765
   - Dashboard: http://localhost:8765/admin.html

5. **First dashboard visit:** you will see **"Create your dashboard
   account"** — choose your own **username** and **password** (at least 8
   characters), confirm the password, and you are signed in. Next time, sign
   in with that username and password. There is **no default password**; the
   password is stored only as a salted scrypt hash in the database. You can
   change it later in **Dashboard → Settings & help → Change password**.

   Hosting alternative: set `ADMIN_USERNAME` and `ADMIN_PASSWORD`
   environment variables (password at least 8 characters) in your host's
   settings before starting. When they are set, they take over the login and
   the first-run setup form is disabled; change the password by updating the
   environment variable and restarting.

On first start the database (`data/aqiq.sqlite`) is created and seeded with the
8 default furniture pieces and 4 sample interior designs, each with a small
gallery of render images so the **Designs & 3D renders** section previews
beautifully right away. Edit, hide or delete the samples in the dashboard and
replace them with your own designs. (Upgrading an older database automatically
removes the old bundled 360 demo sofa; your own products are untouched.)
If no account exists yet and no environment password is set, the website
still runs and `/admin.html` offers the first-run account creation above.

Optional environment variables: `PORT` (default `8765`), `HOST`
(default `127.0.0.1`; set `0.0.0.0` on most hosts). Legacy names
`AQIQ_ADMIN_USER` / `AQIQ_ADMIN_PASSWORD` are also accepted.

## Theme and language

Use the buttons in the header (storefront and dashboard):

- **☀ Light / ☾ Dark** — switch between the dark charcoal + gold theme and
  an elegant warm ivory light theme. Your choice is remembered in the
  browser; the first visit follows your device's light/dark setting.
- **EN | عربي** — switch the whole interface between English and Arabic.
  Arabic uses a right-to-left layout. Your choice is remembered. Product and
  project names/descriptions you enter in the dashboard are shown as entered
  (they are not auto-translated), while categories and all interface text
  translate. Prices stay in SAR with Western digits, e.g. `SAR 7,088`.

## Using the dashboard

Sign in at `/admin.html` with the username and password you created, then:

- **Furniture** — add / edit / publish / hide / delete pieces. Fields: name,
  category (Living, Bedroom, Dining, Kitchen, Office), price (**in SAR**),
  short detail,
  description, visibility, photo upload (JPG/PNG/WebP/GIF/AVIF, max 8 MB) or
  photo URL, an **optional 3D file** for the true 3D viewer (see formats
  below, max 50 MB per file), and an optional **3D room model**. Use
  **Preview 3D** in the form to test the selected file before saving.
  Existing files can be replaced or removed.
- **Designs & 3D renders** — upload new designs and preview them on the
  website. Add / edit / publish / hide / delete a design with title, room
  type (Living Room, Bedroom, Kitchen, Office, Dining), location, summary,
  a cover image, and **multiple 3D render images** (select several at once;
  JPG/PNG/WebP/GIF/AVIF, max 8 MB each, up to 12 per upload). In the edit
  form you can reorder renders with the arrow buttons, remove individual
  renders, or set any render as the cover. A design can also have its own
  **3D file** (same formats as furniture) with a **Preview 3D** test in the
  form. Published designs appear in the
  "Designs & 3D renders" gallery on the homepage; visitors click a design
  to preview every render in a lightbox with thumbnails, prev/next and zoom.
- **Inquiries** — design requests sent from the website's "Request a
  design" form (name, phone/WhatsApp, optional email, service, room type,
  city, budget range in SAR, room size, message, preferred contact method,
  and an optional reference photo). The tab badge and dashboard stat show how
  many are **new**. Open an inquiry to call or WhatsApp the client
  (tap-to-call / wa.me links), set its status (**new → contacted → quoted →
  done**), add internal notes only the studio can see, save, or delete it.
  Filter by status or search by name/phone/city. Inquiries are stored in the
  database and are **never shown publicly** — only signed-in dashboard users
  can read them. The public form validates input, includes a honeypot field,
  and rate-limits submissions per visitor.
- Changes are live on the storefront immediately (it loads published content
  from `/api/content`).

## Edit website text & contact settings (dashboard)

- **Edit Website Text**: change the homepage words in English and Arabic
  (announcement, hero headline/description/buttons, slideshow captions,
  collection/pieces/services/designs/studio/showroom/story/newsletter/footer
  headings and text). Use `*word*` for gold italic in headlines and Enter for
  a new line. Save, then reload the website. **Reset to defaults** restores
  the original wording.
- **Contact & Location**: business name, phone, WhatsApp, email, address,
  city, working hours, Google Maps/directions URL and Instagram/TikTok/X/
  Facebook links. These appear in the storefront Contact section and footer
  with Call, WhatsApp and a prominent **Get Directions** button (your Maps
  link if provided, otherwise directions are built from your address).
  Fill these in before launch — they start empty.
- Text is stored as plain text and escaped on the site, so HTML cannot be
  injected through these fields.

## Resetting the dashboard login

If you forget the password for the account created in the dashboard, stop
the server, back up `data/aqiq.sqlite`, then delete the `admin_username` and
`admin_password_hash` rows from the `settings` table (for example with a
SQLite browser). Start the server again and `/admin.html` will offer
first-run account creation again. If you use environment variables instead,
just update `ADMIN_PASSWORD` and restart. Anyone who can edit the database
or environment can reset the login, so protect both.

## Currency migration (USD → SAR)

The original catalogue prices were in USD. They were converted to SAR at
**1 USD = 3.75 SAR**, rounded to whole riyals (for example The Sunday Sofa
$1,890 → SAR 7,088, and the Stillwater Lounge Chair $840 → SAR 3,150).
Fresh installs seed the SAR prices directly.

If you upgrade an existing database from the USD version, the server converts
all existing product prices once on first start and records
`currency = SAR` in a `settings` table, so restarting never converts them
again and prices you later edit in the dashboard (already in SAR) are left
alone. The migration assumes prices already in the old database were USD —
after upgrading, glance through the dashboard and adjust any price you had
already entered in riyals by hand.

## Designs, renders & virtual preview features

- **Designs & 3D renders gallery** — published designs from the dashboard
  appear on the homepage with a render-count badge. Clicking a design opens a
  lightbox preview: large render, thumbnails, prev/next arrows, keyboard
  arrows, and click-to-zoom, with the design title, room type, location and
  summary. Upload designs and renders in **Dashboard → Designs & 3D renders**
  (see above).
- **Photo room preview** — on any piece (or "Virtual studio → Upload a photo"),
  upload/select a furniture photo and place it inside a living room, bedroom,
  kitchen or office scene. Drag to move, sliders for size / rotate / tilt,
  flip and reset. This is a room-placement preview from a photo — a single
  photo cannot by itself become a true 3D model.
- **True 3D preview** — add a 3D file to a furniture piece or a design in
  the dashboard and it gets a gold "3D" badge plus a **View in 3D** button.
  The Three.js viewer supports drag to rotate a full 360°, scroll/pinch to
  zoom, right-drag to pan, auto-rotate, reset view, wireframe, fullscreen,
  loading progress, and a living/bedroom/kitchen/office backdrop switcher.
  The model is auto-framed and lit; untextured models (e.g. STL) get a
  neutral gold material. If a piece also has a 3D room model, that room is
  loaded as the setting.
- **Supported 3D formats** (max 50 MB per file): `GLB`, `glTF`, `OBJ`
  (select its `.mtl` and texture files together with it), `STL`, `PLY`,
  `FBX`, `DAE` (Collada), `3DS`, `USDZ`, and `ZIP` packages containing a
  model plus its textures/materials — ZIP is the easiest way to upload
  glTF/OBJ with textures. In the dashboard form, choose the file(s) and tap
  **Preview 3D** to check it before saving.
- **Not browser formats:** CAD/native files such as `STEP/STP`, `IGES`,
  `SKP` (SketchUp), `MAX` (3ds Max), `BLEND` (Blender) or `RVT` (Revit)
  cannot be opened directly in a web browser. Convert/export them first —
  **GLB is recommended** (Blender: File → Export → glTF 2.0, format
  "glTF Binary (.glb)"; SketchUp/3ds Max/Revit: export FBX or OBJ, or use a
  GLB exporter plugin).

## Animation & motion

The storefront hero ("Make room for living.") is a 4-slide luxury slideshow
(living room, showroom, bedroom, dining) with crossfades, slow Ken Burns zoom,
gold progress bars, captions, prev/next + pause controls, pause on hover/touch,
and mobile swipe — captions and controls translate in Arabic/RTL and stay
readable in light mode. Around it, modern dependency-light motion (CSS/JS
only): scroll-reveal
sections and cards, parallax imagery, a scrolling promise marquee, animated
counters, gold hover/shine effects, and smooth cart/modal transitions. The dashboard has matching tasteful motion and
animated stats. All animation respects the visitor's
`prefers-reduced-motion` setting.

## Employees & internal mail (free)

Dashboard → **Employees** (admins only): create employee accounts with name,
username, role (admin/employee) and a temporary password (hashed; they must
change it after first sign-in). Employees sign in/out with their own account
and can use **Mail** + **Inquiries**; admins manage everything. Deactivated
employees cannot sign in. The existing first-run admin becomes the owner.

Dashboard → **Mail** is a Gmail-style internal inbox (Inbox/Sent/Starred/
Archive, search, reply/forward, unread badges, attachments up to 10 MB,
send to one/many/**all employees**). It is free and stored in this site's
database — it is *internal* company mail, not an external mailbox. New
website inquiries also arrive as mail for admins. Sending to outside
addresses works when free SMTP env vars are set (`SMTP_HOST/PORT/USER/PASS/
FROM`, e.g. Brevo/Resend free tier); receiving outside email needs a provider
— see **FREE-GO-LIVE.md** for free hosting (Oracle Always Free VPS), free
domain/email options and their honest limits.

## GitHub Pages (free static preview)

Live preview: **https://kamalfarazkhan-cpu.github.io/aqiq-furniture/**

To enable: make the repository **public** (GitHub Pages is free only for
public repositories on the free plan), then in the repo go to
**Settings → Pages → Build and deployment → Deploy from a branch**, choose
branch `main` and folder `/ (root)`, and save. The included `.nojekyll`
file makes Pages serve the files as-is.

Static limits — Pages serves files only, there is no server or database:

- The storefront works: slideshow, collection with SAR prices, designs &
  3D renders, 3D viewer, dark/light, English/Arabic. It shows the built-in
  catalogue; dashboard edits/uploads do not appear here.
- The inquiry form cannot save on Pages. It says so honestly and offers
  WhatsApp/email/call links when contact details are available to the page;
  with none set (the current state) it shows the message and points to the
  contact section. On the server version the form saves inquiries normally.
- `admin.html` on Pages shows a notice instead of a login: dashboard,
  employee accounts/mail and inquiries need the Node server version —
  see **FREE-GO-LIVE.md** for free hosting.
- Canonical/Open Graph/sitemap URLs in the static files point at the Pages
  URL above. The Node server rewrites them to `SITE_URL` (or the request
  origin) when serving, so a custom domain stays correct there.

## Hosting notes

- Any host that runs a long-lived Node 22+ process works (a small VPS,
  Render, Railway, Fly.io, etc.). Start command: `npm start`.
- Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `PORT` (often provided by the host)
  and `HOST=0.0.0.0` as environment variables in the host's dashboard.
  Never put the real password in code or commit it to git.
- **Persistence matters:** the SQLite database and uploaded files live in
  `data/`. Use a host/volume with a persistent disk, or back up `data/`
  regularly — on ephemeral filesystems, dashboard changes and uploads are
  lost on redeploy.
- Put HTTPS in front (the host usually provides it, or use a reverse proxy
  such as Caddy/Nginx). The login cookie is HttpOnly + SameSite=Strict and is
  marked Secure automatically behind HTTPS.
- Back up `data/aqiq.sqlite` and `data/uploads/` together.

## Notes / limitations

- Checkout is not connected (the bag is ready for a payment integration).
- Newsletter signup is a front-end form only.
- Room scene photos, default product photos and the seeded design renders
  load from Unsplash; replace them any time from the dashboard with your own
  uploads.
- Inquiry notifications are not emailed automatically — check the dashboard
  Inquiries tab (the badge shows new requests), or ask for an email/WhatsApp
  notification integration when hosting.

## Professional production polish

- SEO/sharing: page title/meta description, Open Graph + Twitter cards,
  canonical URL (from `SITE_URL`, falling back to the request host), SVG
  favicon, `robots.txt`, `sitemap.xml`, and FurnitureStore JSON-LD structured
  data populated from Dashboard → Contact & Location.
- Trust & legal: delivery/consultation/quality/preview trust strip,
  professional footer (quick links, services, contact, socials, legal links),
  and `privacy.html` / `terms.html` starter pages. **Review and complete the
  legal pages before launch** — they contain bracketed items to fill.
- Accessibility/UX: skip link, visible focus states, focus-trapped modals,
  keyboard lightbox/viewer shortcuts (arrows, Esc, R reset, F fullscreen),
  image lazy loading with dimensions, loading skeletons, graceful image
  fallbacks, friendly 404 page, and polished form validation/toasts.
- Hardening: Content-Security-Policy (compatible with Google Fonts, Unsplash
  and the Three.js CDN), frame/content-type/referrer/permissions headers,
  gzip for text assets, cache headers (HTML revalidates, CSS/JS 1 hour,
  uploads 1 day immutable), ETag/304 support, `/healthz` health endpoint,
  and graceful shutdown on SIGTERM/SIGINT.
- Dashboard: quick actions (add furniture/design, inquiries with new count,
  edit text, contact, view website), expanded stats, and consistent
  success/error toasts.

## Production launch checklist

1. **Domain + HTTPS:** point your domain at the host, enable HTTPS, and set
   `SITE_URL=https://your-domain` (no trailing slash) so canonical, Open
   Graph, robots and sitemap URLs are correct. Submit the sitemap in Google
   Search Console.
2. **Environment:** set `HOST=0.0.0.0`, the host-provided `PORT`, and either
   create the dashboard account on first `/admin.html` visit or set
   `ADMIN_USERNAME` / `ADMIN_PASSWORD` (8+ characters) in host secrets.
   Never commit real secrets.
3. **Contact details:** Dashboard → Contact & Location — fill phone,
   WhatsApp, email, address, city, working hours, Google Maps link and
   socials, then test Call / WhatsApp / Get Directions on a phone.
4. **Content:** replace sample/Unsplash product, design and room images with
   your own uploads; confirm every price is correct in SAR; publish only
   real designs/renders; edit website text in English and Arabic.
5. **Legal review:** complete `privacy.html` and `terms.html` (ordering,
   payment, delivery, installation, warranty, cancellation/returns, dates,
   contact details) and have them checked for Saudi requirements.
6. **Persistence & backups:** use a persistent disk for `data/`; back up
   `data/aqiq.sqlite` and `data/uploads/` together on a schedule and test a
   restore. Protect both — anyone with them can reset the dashboard login.
7. **Final checks:** open `/healthz` (should return `{"ok":true,...}`),
   test inquiry submission end-to-end, dashboard login, a 3D upload preview,
   Arabic RTL + light theme, and mobile layout. Decide on checkout/payment
   and inquiry email/WhatsApp notifications before taking real orders.
