# Dave Gravis Counselling (Home of Two of Us Coaching) — Website & Admin Dashboard

Next.js 15 (App Router) · TypeScript · Tailwind CSS · MongoDB/Mongoose · Framer Motion · Vercel-ready.

Public pages: `/`, `/about`, `/services`, `/pricing`, `/faq`, `/contact`, plus the consultation form at `/get-a-quote`
Admin: `/admin` (login at `/admin/login`)

---

## 1. Local installation

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run seed                 # load the real business content
npm run create-admin         # create the first admin account
npm run dev                  # http://localhost:3000
```

Useful checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## 2. Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `AUTH_SECRET` | Yes | 32+ random characters. Used to hash session tokens and rate-limit keys |
| `ADMIN_EMAIL` / `ADMIN_INITIAL_PASSWORD` | Setup only | Used by `npm run create-admin`. Remove the password afterwards |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Optional | Email notifications for new inquiries |
| `FROM_EMAIL` | Optional | Sender address (defaults to `SMTP_USER`) |
| `CONTACT_EMAIL` | Optional | Where notifications are sent (`davegraviscounselling@gmail.com`) |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | e.g. `https://twoofuscoaching.ca`. Used for canonical URLs, the sitemap and Open Graph tags |

Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

## 3. MongoDB setup

1. Create a free MongoDB Atlas cluster.
2. Create a database user and copy the connection string into `MONGODB_URI`.
3. Under Network Access, allow `0.0.0.0/0`. Vercel uses dynamic IPs.

The connection is cached per serverless instance (`src/lib/mongodb.ts`). If the database cannot be reached, the public site falls back to the built-in content in `src/config/defaults.ts` so pages never break.

## 4. Seeding

```bash
npm run seed            # inserts anything missing and never duplicates records
npm run seed -- --force # resets all content back to the defaults
```

Records are upserted by slug/key. A normal run keeps any edits made in the admin.

## 5. Admin account

```bash
npm run create-admin             # creates the admin from ADMIN_EMAIL / ADMIN_INITIAL_PASSWORD
npm run create-admin -- --reset  # resets the password and signs out all sessions
```

Password rules: at least 12 characters, including letters and numbers. Admin credentials are never hardcoded.

**Security model:**
- Passwords are hashed with bcrypt (cost 12).
- Sessions are stored in MongoDB (hashed tokens) and sent in an 8-hour HTTP-only cookie (`Secure` in production, `SameSite=Lax`).
- Every admin page and admin API checks the session on the server.
- Every mutating request is checked for a matching Origin header (CSRF protection).
- Logins are limited to 5 attempts per 15 minutes per IP.

## 6. SMTP setup

Any SMTP provider works (Google Workspace, Microsoft 365, Brevo, Postmark, etc.).

- For Gmail, create an **App Password** and use `smtp.gmail.com`, port `587`.
- Inquiries are **saved to the database first**. If email fails, nothing is lost: the dashboard shows "Not sent" on that inquiry and a warning banner while SMTP is not configured.
- Replies go straight to the visitor through `Reply-To`.

## 7. Production deployment (Vercel)

1. Push the project to a Git repository and import it in Vercel.
2. Add all the environment variables in Vercel → Settings → Environment Variables.
3. Deploy. Run `npm run seed` and `npm run create-admin` once from your machine, pointing at the production `MONGODB_URI`.
4. Add the domain `twoofuscoaching.ca`. Optionally redirect `2ofuscoaching.ca` to it.
5. After seeding, save any item in the admin (or redeploy) so the cached pages pick up the database content.

## 8. Using the admin dashboard

| Section | What you can do |
|---|---|
| Dashboard | Live inquiry counts and recent inquiries. These are real figures, not estimates |
| Inquiries | Search, filter by type or status, mark as new/contacted/resolved, call or email, delete |
| Page Content | Edit the text and images on all five pages. For lists, put one item per line; where shown, use `Title \| Description` |
| Services / Packages / Coaches / FAQs | Add, edit, delete, reorder (arrows), and show or hide items |
| Media | See all uploaded images, copy URLs, and delete unused images. Images still in use are protected |
| Settings | Business details, phone/email, logo, footer, SEO, privacy text and the non-emergency notice |

Changes go live immediately when you save, because the site's cache is cleared by tag.

### Images

- Uploads are stored **in MongoDB** (`StoredUpload`) and served from `/api/uploads/{folder}/{file}` with immutable caching. They survive redeployments.
- **Upload limit: 4 MB.** Vercel rejects request bodies over 4.5 MB, so the 8 MB target is not deployable there; the 4 MB limit is enforced and shown in the admin. Compress large photos (e.g. squoosh.app) before uploading.
- File types are checked by their actual file signature, not just the extension.
- When you replace or remove an image and save, the old file is deleted automatically, unless something else still uses it.
- Recommended sizes: hero 2400×1200 (mobile 1080×1600), coach portraits 800×1000, service images 1200×900, social image 1200×630.

## 9. Items awaiting the client

- **Coach photos** for Dave and Marni. Placeholders are shown until these are uploaded under Coaches.
- **Certification links.** Add them under Coaches → Certification link.
- **Coach biographies.** None were invented; add them under Coaches → Biography.
- **Privacy text.** This is a draft marked for client approval (Settings).
- **Scheduling/Zoom.** The site takes consultation *requests* only. No appointments are confirmed and no Zoom links are generated automatically.

All stock photos come from Unsplash and are illustrative only. None of them show the coaches.
