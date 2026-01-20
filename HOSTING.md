# 🌐 Hosting Options - Quick Reference

## 🎯 Recommended: GitHub Pages (FREE)

**Best for:** Demos, portfolios, open source projects

### Super Quick Deploy

```bash
cd /Users/kevinpaires/dental_receptionist/demo
./deploy-to-github.sh
```

The script will:
1. ✅ Initialize git
2. ✅ Commit your files
3. ✅ Guide you through GitHub setup
4. ✅ Push to GitHub
5. ✅ Deploy to Pages

**Result:** `https://YOUR_USERNAME.github.io/sarah-demo/`

---

## 🚀 Alternative: Vercel (EASIEST)

**Best for:** Production apps, fastest setup

```bash
# One-time install
npm i -g vercel

# Deploy (takes 60 seconds)
vercel
```

**Result:** `https://sarah-demo.vercel.app`

**Advantages:**
- ✅ Automatic HTTPS
- ✅ Global CDN (super fast)
- ✅ Custom domains easy
- ✅ Auto-deploy on git push
- ✅ Free forever for personal use

---

## 💎 Alternative: Netlify

**Best for:** Drag-and-drop simplicity

### Option 1: Drag & Drop

```bash
# Build locally
npm run build

# Drag the 'dist' folder to:
# https://app.netlify.com/drop
```

### Option 2: CLI

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

**Result:** `https://sarah-demo.netlify.app`

---

## 📊 Comparison Table

| Feature | GitHub Pages | Vercel | Netlify |
|---------|-------------|--------|---------|
| **Setup Time** | 5 min | 2 min | 3 min |
| **Cost** | Free | Free | Free |
| **Custom Domain** | Yes | Yes (easier) | Yes |
| **Auto Deploy** | Manual | Automatic | Automatic |
| **Build Time** | ~2 min | ~1 min | ~1 min |
| **Global CDN** | Yes | Yes (faster) | Yes |
| **HTTPS** | Auto | Auto | Auto |
| **Best For** | Demos | Production | Static sites |

---

## 🎬 Step-by-Step: GitHub Pages

### 1. Create GitHub Account
- Go to https://github.com/join
- Free account works perfectly

### 2. Create Repository
```bash
# Go to https://github.com/new
# Name: sarah-demo
# Visibility: Public
# Click "Create repository"
```

### 3. Deploy
```bash
cd /Users/kevinpaires/dental_receptionist/demo

# Run the deployment script
./deploy-to-github.sh

# Or manually:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sarah-demo.git
git push -u origin main
npm run deploy
```

### 4. View Live Site
```
https://YOUR_USERNAME.github.io/sarah-demo/
```

Wait 1-2 minutes for first deploy.

---

## 🎬 Step-by-Step: Vercel

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy
```bash
cd /Users/kevinpaires/dental_receptionist/demo
vercel
```

### 3. Follow Prompts
```
? Set up and deploy? Yes
? Which scope? Your account
? Link to existing project? No
? What's your project's name? sarah-demo
? In which directory is your code located? ./
? Want to override settings? No
```

### 4. Done!
```
✅ Production: https://sarah-demo.vercel.app
```

---

## 🎬 Step-by-Step: Netlify Drag & Drop

### 1. Build Your Site
```bash
cd /Users/kevinpaires/dental_receptionist/demo
npm run build
```

### 2. Drag & Drop
1. Open https://app.netlify.com/drop
2. Drag the `dist` folder onto the page
3. Wait 10 seconds
4. Get your URL!

### 3. Done!
```
✅ Live at: https://random-name-123.netlify.app
```

You can rename it in settings to `sarah-demo.netlify.app`

---

## 🔒 Environment Variables

**GitHub Pages:**
- ⚠️ Can't use environment variables
- ✅ Vapi public key is safe to expose
- ✅ Already configured in code

**Vercel/Netlify:**
- ✅ Support environment variables
- Add in dashboard: Settings → Environment Variables

```
VITE_VAPI_PUBLIC_KEY=ea76a34b-537c-4edb-90f9-84c25032c643
VITE_VAPI_ASSISTANT_ID=cc423d58-a842-4693-ac81-ae578be6e3ba
```

---

## 🌍 Custom Domain

### GitHub Pages
```bash
# 1. Buy domain (namecheap.com, godaddy.com)
# 2. In GitHub repo: Settings → Pages → Custom domain
# 3. Enter: yourdomain.com
# 4. In DNS settings, add:
#    Type: CNAME
#    Host: www
#    Value: YOUR_USERNAME.github.io
```

### Vercel
```bash
# 1. In Vercel dashboard: Settings → Domains
# 2. Click "Add"
# 3. Enter: yourdomain.com
# 4. Follow DNS instructions (automatic)
```

### Netlify
```bash
# 1. In Netlify dashboard: Domain settings
# 2. Click "Add custom domain"
# 3. Enter: yourdomain.com
# 4. Follow DNS instructions
```

---

## 📈 Analytics (Optional)

### Add Google Analytics

1. Get tracking ID from https://analytics.google.com
2. Add to `index.html`:

```html
<head>
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
</head>
```

### Add Plausible (Privacy-Friendly)

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🔄 Update Your Live Site

After making changes:

**GitHub Pages:**
```bash
git add .
git commit -m "Update design"
git push
npm run deploy
```

**Vercel/Netlify:**
```bash
git add .
git commit -m "Update design"
git push
# Auto-deploys in 1 minute
```

---

## 💡 Pro Tips

### Speed Up Builds
```bash
# Use pnpm instead of npm (3x faster)
npm i -g pnpm
pnpm install
pnpm run build
```

### Preview Before Deploy
```bash
npm run build
npm run preview
# Check http://localhost:4173
```

### Optimize Images
- Use WebP format
- Compress with https://tinypng.com
- Add to `public/` folder

---

## 🎉 You're Live!

Share your demo:
- 📧 Email to clients
- 🐦 Post on social media
- 💼 Add to portfolio
- 📱 Share QR code
- 🔗 Embed on website

**Example Share Message:**
```
Check out Sarah - our AI dental receptionist!
🎙️ Live demo: https://yourusername.github.io/sarah-demo/

Features:
✅ 24/7 call handling
✅ Appointment scheduling
✅ CRM integration
✅ Real-time transcription
```

---

**Need help?** Check DEPLOY.md for detailed instructions!
