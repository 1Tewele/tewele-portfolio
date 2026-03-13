# Tewele Brhane — Structural Engineer Portfolio
## Setup, Running & Deployment Guide

---

## 📁 Project File Structure

```
portfolio/
│
├── index.html          ← Main HTML file (all sections)
├── style.css           ← Full stylesheet (dark blueprint theme)
├── script.js           ← JavaScript (animations, form, filtering)
│
└── assets/             ← Create this folder for your own files
    ├── Tewele_Brhane_CV.pdf       ← Your CV/Resume PDF
    └── images/                    ← Project photos/drawings
        ├── project-1.jpg
        ├── project-2.jpg
        └── ...
```

---

## 🚀 How to Run Locally

### Option A — Double-click (simplest)
1. Download all three files into the same folder
2. Double-click `index.html` — it opens in your browser
3. Done! ✅

### Option B — Live Server (recommended for development)
If you have **VS Code** installed:
1. Install the **Live Server** extension (search "Live Server" in Extensions tab)
2. Right-click `index.html` → **"Open with Live Server"**
3. Your browser will auto-refresh on every save

### Option C — Python HTTP Server
Open a terminal in your project folder and run:
```bash
# Python 3
python -m http.server 8080

# Then open browser at:
# http://localhost:8080
```

---

## 🌐 How to Deploy on GitHub Pages (Free Hosting)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up (free).

### Step 2 — Create a new repository
1. Click the **"+"** button → **"New repository"**
2. Name it: `tewele-brhane-portfolio` (or any name you like)
3. Set it to **Public**
4. Click **"Create repository"**

### Step 3 — Upload your files
**Option A — GitHub Web Upload (easiest):**
1. In your new repository, click **"Add file"** → **"Upload files"**
2. Drag and drop: `index.html`, `style.css`, `script.js`, and the `assets/` folder
3. Click **"Commit changes"**

**Option B — Git Command Line:**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/tewele-brhane-portfolio.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repository → **"Settings"** tab
2. Click **"Pages"** in the left sidebar
3. Under **"Source"**, select: **"Deploy from a branch"**
4. Branch: **"main"** / Folder: **"/ (root)"**
5. Click **"Save"**

### Step 5 — Access your live website
After 1–2 minutes, your site will be live at:
```
https://YOUR-USERNAME.github.io/tewele-brhane-portfolio/
```

---

## ✏️ How to Customize

### Update Personal Information
Open `index.html` and search for:
- `tewele.brhane@email.com` → replace with your real email
- `linkedin.com/in/tewelebrhane` → replace with your LinkedIn URL
- `github.com/tewelebrhane` → replace with your GitHub URL
- Placeholder bio text → replace with your real biography

### Add Your CV/Resume
1. Create a folder called `assets/` in the same folder as `index.html`
2. Put your CV PDF inside it, named: `Tewele_Brhane_CV.pdf`
3. The download button will work automatically

### Add Project Images
Replace the SVG blueprint placeholders with real project photos:
```html
<!-- Find this in each project card: -->
<div class="project-img-placeholder concrete">
  <svg>...</svg>
</div>

<!-- Replace with: -->
<img src="assets/images/project-1.jpg" alt="8-Storey Office Complex" loading="lazy"/>
```

### Add a New Project
Copy and paste this template inside `.projects-grid`:
```html
<article class="project-card" data-category="concrete" data-animate="fade-up">
  <div class="project-img">
    <img src="assets/images/your-project.jpg" alt="Project description"/>
    <div class="project-overlay">
      <span class="project-overlay-text">View Details</span>
    </div>
  </div>
  <div class="project-info">
    <div class="project-meta">
      <span class="project-tag">Reinforced Concrete</span>
      <span class="project-year">2024</span>
    </div>
    <h3 class="project-title">Your Project Title</h3>
    <p class="project-desc">Project description goes here...</p>
    <div class="project-methods">
      <span class="method-chip"><i class="fas fa-cog"></i> ETABS</span>
    </div>
  </div>
</article>
```
**Filter categories:** `data-category` can be: `concrete`, `steel`, `bridge`, `residential`

### Connect the Contact Form
For a real working contact form, use **Formspree** (free):
1. Go to https://formspree.io and create an account
2. Create a new form — you'll get a URL like: `https://formspree.io/f/XXXXXXX`
3. In `script.js`, find the "Simulate async send" comment and replace with:
```javascript
const formData = new FormData(contactForm);
const response = await fetch('https://formspree.io/f/XXXXXXX', {
  method: 'POST',
  body: formData,
  headers: { 'Accept': 'application/json' }
});
if (!response.ok) throw new Error('Form submission failed');
```

---

## 🎨 Color Customization

To change the accent color from blue to another color, open `style.css` and edit:
```css
:root {
  --accent:       #3B82F6;   /* Change this hex color */
  --accent-light: #60A5FA;   /* Lighter version */
}
```

---

## 📞 Need Help?
If you need to add more sections, change fonts, or update the layout,
the code is fully commented — each section is clearly labeled with
`/* ── SECTION NAME ── */` comments for easy navigation.
