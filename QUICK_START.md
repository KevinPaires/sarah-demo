# 🚀 Quick Start Guide

## Run Demo in 30 Seconds

```bash
cd demo
./start.sh
```

That's it! Opens at `http://localhost:3000`

---

## Or Step-by-Step

### 1. Install Dependencies (first time only)
```bash
cd demo
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Go to `http://localhost:3000`

---

## Try the Demo

1. **Click** the big teal microphone button
2. **Watch** Sarah handle the appointment call
3. **See** data sync to Google Sheets and HubSpot

---

## Deploy to Production

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

---

## Customize

### Change Practice Name
Edit `src/App.jsx` line 111:
```jsx
<h1>Your Practice Name</h1>
```

### Change Colors
Edit `tailwind.config.js`:
```js
primary: {
  500: '#14b8a6', // Your brand color
}
```

### Change Conversation
Edit `src/App.jsx` line 17:
```js
const DEMO_CONVERSATION = [
  { speaker: 'sarah', text: 'Your message', delay: 1000 },
  // ...
];
```

---

## Need More Help?

- **Full docs**: [README.md](README.md)
- **Setup guide**: [SETUP.md](SETUP.md)
- **Presentation tips**: [DEMO_GUIDE.md](DEMO_GUIDE.md)
- **Project overview**: [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## Troubleshooting

**Port already in use?**
```bash
npx kill-port 3000
```

**Not installing?**
```bash
rm -rf node_modules
npm install
```

**Build failed?**
```bash
npm run build -- --debug
```

---

## What's Included

✅ Modern dark UI with teal accents
✅ Animated microphone button
✅ Live transcript display
✅ Call metrics dashboard
✅ Data integration indicators
✅ Recent calls panel
✅ Fully responsive design

---

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Lucide React icons
- Modern ES6+ JavaScript

---

**Questions?** Check the detailed docs in this folder or open an issue on GitHub.

**Ready to launch?** Just run `./start.sh` 🚀
