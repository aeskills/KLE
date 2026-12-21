# KLE X Adobe Express for Education

A responsive, zero-build single-page web portal (vanilla HTML, CSS, and ES Modules) tailored for **Karnatak Lingayat Education Society (KLE)** students and educators using **Adobe Express for Education**. Styled in KLE's heritage **Royal Maroon (`#7C192E`)**, **Vibrant Saffron (`#E85D22`)**, **Karnataka Gold (`#F4B400`)**, **Emerald-Teal (`#0F6353`)**, and **Warm Alabaster (`#FAF5EE`)** palette with `Fraunces` + `Outfit` typography. Ready for static hosting on GitHub Pages with offline PWA app-shell support.

## Folder Structure

```text
kle-adobe-express/
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── config/
│   └── site.config.js          # Single source of truth for all copy, links, videos & activities
├── css/
│   ├── theme.css               # Design tokens & brand colour custom properties
│   ├── components.css          # Reusable UI component styles
│   └── app.css                 # Layout, section spacing & responsive breakpoints
├── js/
│   ├── main.js                 # Bootstrap, theme overrides, GA4 loader, SW registration
│   ├── router.js               # Hash router (#/student, #/educator, 404 fallback)
│   ├── views/
│   │   ├── student.js
│   │   ├── educator.js
│   │   └── notFound.js
│   ├── components/             # Modular UI components
│   └── services/
│       ├── submissionService.js
│       └── adapters/
│           ├── mockAdapter.js
│           └── appsScriptAdapter.js
└── assets/
    └── img/                    # Emblem, hero art, demos, CPD previews, QR codes, OG & PWA icons
```

---

## 1. How to Change Branding and Colours

### Brand Text & Identity
Open [`config/site.config.js`](./config/site.config.js) and edit the `brand` and `routes` objects:
- `brand.appName`, `brand.brandPrefix`, `brand.brandConnector`, `brand.brandSuffix`, `brand.shortName`, `brand.communityName`
- `header.youtubeChannelUrl` (replace the placeholder with the official KLE YouTube channel or playlist URL)
- `links.educatorSignupDoc` and `links.cpdPortalUrl` (confirm the final KLE links)

### Retuning the Colour Palette
You have two ways to update the palette without touching any component code:
1. **CSS Custom Properties (Recommended for full theme tuning):** Edit `:root` variables in [`css/theme.css`](./css/theme.css) (`--color-navy-900` for primary Royal Maroon `#7C192E`, `--color-gold-500` for Saffron `#E85D22`, `--color-gold-400` for Karnataka Gold `#F4B400`, `--color-cream-100` for Alabaster `#FAF5EE`, `--color-green-600` for Emerald-Teal `#0F6353`, and `--tricolour-gradient` for the heritage accent ribbon). Also update `<meta name="theme-color" content="#7C192E">` in `index.html` and `theme_color` in `manifest.webmanifest`.
2. **Quick Config Override:** Fill any value inside `SITE_CONFIG.brand.colors` in [`config/site.config.js`](./config/site.config.js); non-empty values are applied to `:root` automatically at startup.

---

## 2. Replacing Logo, Hero, Demo, CPD Thumbnails & QR Images

Replace the files inside `assets/img/` using the exact same filenames (or update paths in `config/site.config.js`):

| File | Purpose | Recommended Size |
| --- | --- | --- |
| `assets/img/emblem.svg` | Official KLE emblem (header, loader, footer, favicon) | Square SVG (`128x128` viewBox) |
| `assets/img/favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Browser favicons & PWA home-screen icons | `16`, `32`, `180`, `192`, `512` px square PNG |
| `assets/img/hero-campus.jpg` | Desktop hero campus banner | `1600x900` (16:9) JPG |
| `assets/img/hero-campus-mobile.jpg` | Mobile hero crop | `800x960` JPG |
| `assets/img/og-image.jpg` | Open Graph / WhatsApp / Twitter social share preview | `1200x630` JPG |
| `assets/img/demo-comic-strip.jpg` | Activity 1 demo artwork | `1280x800` (16:10) JPG |
| `assets/img/demo-generated-image.jpg` | Activity 2 demo gallery | `1280x800` (16:10) JPG |
| `assets/img/demo-animate-character.jpg` | Activity 3 demo thumbnail | `1280x800` (16:10) JPG |
| `assets/img/cpd-portal-thumb.png` | Teacher Training / CPD portal screenshot thumbnail | `1280x800` (16:10) PNG |
| `assets/img/cpd-certificate-thumb.png` | CPD Quick Certificate portal screenshot thumbnail | `1280x800` (16:10) PNG |
| `assets/img/qr-android.png` | Adobe Express Google Play QR code | `1024x1024` PNG (Error Correction Q, 4-module quiet zone) |
| `assets/img/qr-ios.png` | Adobe Express App Store QR code | `1024x1024` PNG (Error Correction Q, 4-module quiet zone) |

---

## 3. Adding Tutorial Videos

Open `SITE_CONFIG.videos` in [`config/site.config.js`](./config/site.config.js):

```js
videos: {
  studentLogin: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID',
  activity1: 'https://youtu.be/YOUR_VIDEO_ID',
  activity2: 'https://drive.google.com/file/d/YOUR_FILE_ID/view',
  activity3: 'https://cdn.example.com/animate-guide.mp4',
  educatorSignup: ''
}
```

- Leaving any key as `''` automatically renders the `"Tutorial video coming soon"` card.
- Pasting a **YouTube**, **Google Drive**, or direct **MP4/WebM** URL automatically converts the slot into a lazy-loaded responsive 16:9 video player with zero code edits.

---

## 4. Editing Activities, Classes, and Story/Prompt/Script Ideas

In [`config/site.config.js`](./config/site.config.js):
- Edit `SITE_CONFIG.classes` to change the Class dropdown options (`Class 1` through `Class 12`).
- Edit `SITE_CONFIG.activities` to update each activity's `title`, `skills` chips, `description`, `ideas` list, `demoImage`, `ctaUrl`, or `linkRegex`.

---

## 5. Connecting the Google Apps Script Backend

By default, `SITE_CONFIG.submission.SUBMISSION_SOURCE` is set to `"mock"`, which persists student details and activity progress in `localStorage` so the portal works completely offline.

### Step A: Create the Tracking Google Sheet
Create a Google Sheet with Row 1 column headers in this exact 10-column order (automatically created by `apps-script/Code.gs` if the sheet is blank):

| Column | Header |
| --- | --- |
| A | `Timestamp` |
| B | `Name of the Student` |
| C | `Name of the School` |
| D | `Grade / Class` |
| E | `Section` |
| F | `Activity 1: Comic Strip Link` |
| G | `Activity 2: Generated Image Link` |
| H | `Activity 3: Animated Character Link` |
| I | `Agreed for Certificate` |
| J | `Certificate Downloaded` |

### Step B: Deploy the Apps Script Web App
1. Open **Extensions → Apps Script** in your Google Sheet.
2. Paste the ready-made script from [`apps-script/Code.gs`](./apps-script/Code.gs) into `Code.gs` and save.
   - Each student is tracked on a single row (`Name + School + Grade / Class + Section` upsert) as they submit Activity 1, Activity 2, Activity 3, and click **Get Certificate** (which updates Column J `Certificate Downloaded` to `Yes`).
   - Validates all submitted links server-side against the required prefixes (`https://express.adobe.com/`, `https://new.express.adobe.com/`, `https://go.adobe.com/`).
3. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` URL.

Example POST payload sent as `text/plain;charset=utf-8`:

```json
{
  "action": "submit_activity",
  "submissionId": "KLE-M1A2B3C4",
  "timestamp": "2026-12-21T08:00:00.000Z",
  "studentName": "Ananya Kulkarni",
  "schoolName": "KLE School, Belagavi",
  "gradeClass": "Class 8",
  "section": "A",
  "activityId": "activity-1",
  "link": "https://new.express.adobe.com/published/urn:aaid:sc:example",
  "activity1Link": "https://new.express.adobe.com/published/urn:aaid:sc:example",
  "activity2Link": "",
  "activity3Link": "",
  "agreedForCertificate": "Yes",
  "certificateDownloaded": "No"
}
```

### Step C: Enable in Config
In [`config/site.config.js`](./config/site.config.js):
```js
submission: {
  SUBMISSION_SOURCE: 'appsscript',
  appsScriptEndpoint: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
  certificateEndpoint: 'https://script.google.com/macros/s/YOUR_CERT_ID/exec'
}
```

To wire the final Participation Certificate PDF generator, update `generateCertificate()` inside [`js/services/submissionService.js`](./js/services/submissionService.js).

---

## 6. Enabling Optional Google Analytics (GA4)

Set `SITE_CONFIG.analytics.ga4MeasurementId` to your `G-XXXXXXXXXX` ID in [`config/site.config.js`](./config/site.config.js). When left empty, no analytics script is loaded.

---

## 7. Running Locally & Deploying to GitHub Pages

### Local Preview
Because the app uses native ES modules (`<script type="module">`), serve the folder over HTTP rather than opening `index.html` via `file://`:

```bash
npx serve .
# or with Python:
python -m http.server 8080
```

Open `http://localhost:8080/#/student` or `http://localhost:8080/#/educator`.

### Deploy to GitHub Pages
1. Push the contents of `kle-adobe-express/` to a GitHub repository (for example, `main` branch root).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. All asset links use relative paths (`./assets/...`) and hash routing (`#/student`, `#/educator`), so the portal works seamlessly under any GitHub Pages subpath (`https://<org>.github.io/<repo>/`).
