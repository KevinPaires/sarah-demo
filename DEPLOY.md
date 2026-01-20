# 🚀 Deploy Sarah Demo to GitHub Pages (Free!)

## Quick Deploy (3 Steps)

### 1. Create GitHub Repository

```bash
# Navigate to demo folder
cd /Users/kevinpaires/dental_receptionist/demo

# Initialize git (if not already)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Sarah AI Dental Receptionist Demo"
```

### 2. Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `sarah-demo`
3. Description: "Sarah AI Dental Receptionist Demo"
4. **Public** (required for free GitHub Pages)
5. **Don't** initialize with README (we already have files)
6. Click "Create repository"

### 3. Push and Deploy

```bash
# Add GitHub as remote (replace 'kevinpaires' with your username)
git remote add origin https://github.com/kevinpaires/sarah-demo.git

# Push to GitHub
git branch -M main
git push -u origin main

# Deploy to GitHub Pages
npm run deploy
```

**That's it!** Your demo will be live at:
```
https://kevinpaires.github.io/sarah-demo/
```

---

## Detailed Steps

### Step 1: Initialize Git Repository

```bash
cd /Users/kevinpaires/dental_receptionist/demo

# Check if git is already initialized
git status

# If not initialized, run:
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Sarah AI Dental Receptionist Demo"
```

### Step 2: Create GitHub Repository

**Option A: Via GitHub Website**

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `sarah-demo` (or any name you want)
   - **Description**: `Sarah AI Dental Receptionist Demo`
   - **Visibility**: Public (required for free Pages)
   - **Don't check** "Add a README file"
   - **Don't add** .gitignore or license
3. Click "Create repository"

**Option B: Via GitHub CLI**

```bash
# Install GitHub CLI if you haven't
brew install gh

# Login
gh auth login

# Create repo
gh repo create sarah-demo --public --source=. --remote=origin
```

### Step 3: Connect and Push

```bash
# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sarah-demo.git

# Verify remote
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Deploy to GitHub Pages

```bash
# This builds and deploys automatically
npm run deploy
```

**Wait 1-2 minutes**, then visit:
```
https://YOUR_USERNAME.github.io/sarah-demo/
```

---

## Updating Your Demo

After making changes:

```bash
# Save changes
git add .
git commit -m "Update: description of changes"
git push

# Deploy updated version
npm run deploy
```

---

## Custom Domain (Optional)

### Use Your Own Domain

1. Buy a domain (e.g., `sarahai.com` from Namecheap, GoDaddy)
2. In your GitHub repo:
   - Go to Settings → Pages
   - Under "Custom domain", enter: `sarahai.com`
   - Save
3. In your domain registrar, add DNS records:
   ```
   Type: A
   Host: @
   Value: 185.199.108.153

   Type: A
   Host: @
   Value: 185.199.109.153

   Type: A
   Host: @
   Value: 185.199.110.153

   Type: A
   Host: @
   Value: 185.199.111.153

   Type: CNAME
   Host: www
   Value: YOUR_USERNAME.github.io
   ```
4. Wait 24-48 hours for DNS to propagate

---

## Alternative: Vercel (Even Easier)

### Deploy to Vercel (Recommended for Production)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# For production
vercel --prod
```

**Advantages:**
- ✅ Automatic HTTPS
- ✅ Custom domain setup easier
- ✅ Faster global CDN
- ✅ Automatic deploys on git push
- ✅ Free for personal projects

**Your site will be:**
```
https://sarah-demo.vercel.app
```

---

## Alternative: Netlify

### Deploy to Netlify

**Option 1: Drag & Drop**

1. Build your site: `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag `dist/` folder onto the page
4. Done! Get a URL like `sarah-demo.netlify.app`

**Option 2: CLI**

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

---

## Comparison

| Platform | Free Tier | Custom Domain | Setup Time | Best For |
|----------|-----------|---------------|------------|----------|
| **GitHub Pages** | ✅ Unlimited | ✅ Yes | 5 min | Open source demos |
| **Vercel** | ✅ Unlimited | ✅ Yes (easier) | 2 min | Production apps |
| **Netlify** | ✅ 100GB/mo | ✅ Yes | 3 min | Static sites |

---

## Troubleshooting

### "gh-pages not found"
```bash
npm install --save-dev gh-pages
```

### "Permission denied"
```bash
# Set up SSH keys or use personal access token
gh auth login
```

### "Build failed"
```bash
# Check for errors
npm run build

# Fix any errors, then deploy again
npm run deploy
```

### "404 on GitHub Pages"
- Wait 2-3 minutes after first deploy
- Check Settings → Pages is enabled
- Verify branch is `gh-pages`

### "Blank page on GitHub Pages"
- Check `vite.config.js` has correct `base` path
- Should be: `base: '/sarah-demo/'` (matching repo name)

---

## Environment Variables (Important!)

GitHub Pages can't access `.env` files. Your Vapi keys are safe because:

1. The `.env` file is in `.gitignore` (never pushed to GitHub)
2. Vapi public key is safe to expose in frontend
3. Vapi assistant ID is public (used in demo URL anyway)

If you want to hide them completely, use Vercel/Netlify instead (they support env vars).

---

## Next Steps

1. ✅ Deploy to GitHub Pages
2. ✅ Share the URL with potential clients
3. ✅ Get custom domain (optional)
4. ✅ Set up analytics (Google Analytics, Plausible)
5. ✅ Add to your portfolio/website

---

## Your Live Demo URLs

After deployment, you'll have:

**GitHub Pages:**
```
https://kevinpaires.github.io/sarah-demo/
```

**GitHub Repository:**
```
https://github.com/kevinpaires/sarah-demo
```

**Embed in Website:**
```html
<iframe
  src="https://kevinpaires.github.io/sarah-demo/"
  width="100%"
  height="800px"
  frameborder="0">
</iframe>
```

---

**Questions?** Check the main README.md or open an issue on GitHub!
