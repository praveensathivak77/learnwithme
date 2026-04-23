# LearnWithMe – Complete Setup Guide
## 🌿 GFG-inspired Learning Portal with Stories, Voice & Multi-language

---

## 📁 FULL FOLDER STRUCTURE

```
learnwithme/
├── index.html                      ← Homepage
├── css/
│   ├── style.css                   ← Main styles (GFG UI)
│   └── animations.css              ← All animations
├── js/
│   ├── i18n.js                     ← EN / Kannada / Telugu
│   ├── voice.js                    ← Web Speech API TTS
│   ├── quickstories.js             ← Header story modal
│   └── main.js                     ← Search, nav, scroll reveal
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── tutorials/
│   │   ├── dsa.html                ← DSA Tutorial (real GFG content)
│   │   ├── python.html             ← Python Tutorial (real GFG content)
│   │   └── java.html
│   └── stories/
│       ├── index.html              ← All Stories Gallery
│       ├── mahabharata.html        ← 15-page story with images
│       ├── ramayana.html           ← 12-page story
│       ├── shivaji.html            ← 10-page story
│       └── krishna.html            ← 8-page story
└── assets/
    └── icons/
```

---

## 🖥️ CREATE FOLDER STRUCTURE

### CMD (Command Prompt):
```cmd
mkdir learnwithme
cd learnwithme
mkdir css
mkdir js
mkdir pages
mkdir pages\tutorials
mkdir pages\stories
mkdir assets
mkdir assets\icons
echo "Folders created!"
```

### PowerShell:
```powershell
$dirs = @(
  "learnwithme",
  "learnwithme\css",
  "learnwithme\js",
  "learnwithme\pages",
  "learnwithme\pages\tutorials",
  "learnwithme\pages\stories",
  "learnwithme\assets",
  "learnwithme\assets\icons"
)
$dirs | ForEach-Object { New-Item -ItemType Directory -Force -Path $_ }
Write-Host "✅ All folders created!" -ForegroundColor Green
```

---

## 🚀 RUN THE WEBSITE

### Option 1 – Open directly (Windows):
```cmd
cd learnwithme
start index.html
```

### Option 2 – Python server (recommended for voice/images):
```cmd
cd learnwithme
python -m http.server 8080
```
Open browser: **http://localhost:8080**

### Option 3 – Node.js:
```cmd
npx serve learnwithme -p 8080
```

### Option 4 – VS Code Live Server:
Right-click `index.html` → **Open with Live Server**

---

## ✅ FEATURES

| Feature | Details |
|---|---|
| **LM Logo** | Custom SVG logo in every page header & footer |
| **GFG UI Clone** | Same layout: header, navbar, hero, topics grid, articles, courses, footer |
| **Real GFG Content** | DSA & Python tutorials extracted from geeksforgeeks.org with code examples |
| **📖 Stories Button** | Orange gradient pill button → Opens quick-tip modal (keyboard nav, auto-advance) |
| **Historical Stories** | Mahabharata (15 pages), Ramayana (12 pages), Shivaji (10 pages), Krishna (8 pages) |
| **Story Pages** | Page-by-page reader with Wikipedia images, progress dots, Prev/Next navigation |
| **🌐 Language** | English / ಕನ್ನಡ (Kannada) / తెలుగు (Telugu) — all labels/headings switch instantly |
| **🔊 Voice** | Global page reader + per-article buttons + per-story-page buttons |
| **Search** | Live dropdown with highlighted matches |
| **Animations** | Staggered cards, scroll reveal, hover lifts, ripple effects |
| **Responsive** | Works on mobile, tablet, desktop |

---

## 📖 HOW STORIES WORK

### Quick Stories (Header Button)
- Click orange **Stories** button in header
- Auto-advances every 5.8 seconds  
- Use ← → arrow keys to navigate
- Click 🔊 to hear it read aloud
- Press Escape to close

### Historical Story Pages
- Go to `/pages/stories/` for the gallery
- Click any story to open the page-by-page reader
- Use **Next →** / **← Previous** buttons or click page dots
- Each page has an image + detailed text (1-3 paragraphs)
- Click 🔊 on any page to read that page aloud
- Language of speech follows the selected UI language

---

## 🎨 CUSTOMISE

| What to change | Where |
|---|---|
| Brand colors | `css/style.css` → `:root` variables |
| Add articles | `index.html` → `.articles-grid` |
| Add topics | `index.html` → `.topics-grid` |
| Add quick story tips | `js/quickstories.js` → `QS` array |
| Add story pages | Copy `mahabharata.html`, edit content |
| Add translations | `js/i18n.js` → language objects |

---

## 🌐 DEPLOY TO GITHUB PAGES

```powershell
cd learnwithme
git init
git add .
git commit -m "Initial commit - LearnWithMe"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/learnwithme.git
git push -u origin main
```
Enable GitHub Pages in repo → Settings → Pages → Branch: main

---

## 📋 TECH STACK

| Layer | Tech |
|---|---|
| Markup | HTML5 (semantic) |
| Styles | CSS3 (Grid, Flexbox, Variables, Animations) |
| Scripts | Vanilla JavaScript (ES6+, no frameworks) |
| Fonts | Google Fonts (Source Sans 3 + JetBrains Mono) |
| TTS | Web Speech API (browser built-in, free) |
| Images | Wikipedia Commons (public domain / CC) |
| Storage | localStorage (language preference) |

**Zero dependencies. No npm. No build tools. Just open and run.**

---

© 2026 LearnWithMe
