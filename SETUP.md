# Sarah Demo - Setup Guide

Complete guide to get the Sarah AI Dental Receptionist demo running locally and deploying to production.

## Prerequisites

Before you begin, ensure you have:

- **Node.js** version 16 or higher ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- **Git** (optional, for version control)
- A code editor (VS Code recommended)

## Installation Steps

### 1. Navigate to Demo Directory

```bash
cd dental_receptionist/demo
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- React 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.3.6
- Lucide React icons
- All required dev dependencies

### 3. Start Development Server

```bash
npm run dev
```

The demo will automatically open in your browser at `http://localhost:3000`

### 4. Test the Demo

1. Click the large teal microphone button in the center
2. Watch Sarah's conversation unfold in real-time
3. Observe the transcript panel fill with dialogue
4. See data sync indicators for Google Sheets and HubSpot
5. Check the call duration counter
6. Try the mute/unmute button

## Development

### File Structure

```
demo/
├── src/
│   ├── App.jsx          ← Main component (edit this for changes)
│   ├── main.jsx         ← Entry point
│   └── index.css        ← Tailwind imports & custom styles
├── public/              ← Static assets
├── index.html           ← HTML template
├── package.json         ← Dependencies & scripts
├── vite.config.js       ← Vite settings
└── tailwind.config.js   ← Tailwind theme customization
```

### Available Scripts

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Making Changes

#### Customize Practice Name
Edit `src/App.jsx` line ~111:
```jsx
<h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">
  Your Practice Name Here
</h1>
```

#### Change Color Scheme
Edit `tailwind.config.js`:
```js
colors: {
  primary: {
    500: '#14b8a6', // Change this to your brand color
    // Full palette auto-generated
  }
}
```

#### Modify Demo Conversation
Edit `src/App.jsx` lines ~17-30:
```js
const DEMO_CONVERSATION = [
  { speaker: 'sarah', text: 'Your custom message', delay: 1000 },
  { speaker: 'caller', text: 'Caller response', delay: 1500 },
  // Add more exchanges...
];
```

#### Update Stats
Edit `src/App.jsx` lines ~46-51:
```js
const stats = [
  { label: 'Your Metric', value: '42', icon: Phone, trend: '+10%' },
  // Customize as needed
];
```

## Production Build

### Build Optimized Version

```bash
npm run build
```

This creates a `dist/` folder with:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Production-ready HTML

### Test Production Build Locally

```bash
npm run preview
```

Opens production build at `http://localhost:4173`

## Deployment Options

### Option 1: Vercel (Easiest)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow prompts:
   - Link to Vercel project? → Yes
   - Which scope? → Your account
   - Link to existing project? → No
   - Project name? → sarah-dental-demo
   - Directory? → `./` (current)
   - Build command? → `npm run build`
   - Output directory? → `dist`

4. Get live URL instantly (e.g., `sarah-dental-demo.vercel.app`)

### Option 2: Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

4. Follow authentication prompts

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install -D gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/sarah-demo"
}
```

3. Deploy:
```bash
npm run deploy
```

### Option 4: Cloudflare Pages

1. Build:
```bash
npm run build
```

2. Go to Cloudflare Pages dashboard
3. Create new project
4. Upload `dist/` folder
5. Configure:
   - Build command: `npm run build`
   - Output directory: `dist`

## Connecting to Real Vapi.ai

To make this a live production app with actual Vapi.ai calls:

### 1. Install Vapi SDK

```bash
npm install @vapi-ai/web
```

### 2. Update App.jsx

Add import:
```jsx
import Vapi from '@vapi-ai/web';
```

Initialize Vapi:
```jsx
const vapi = new Vapi('YOUR_VAPI_PUBLIC_KEY');
```

Replace `startDemoCall` function:
```jsx
const startDemoCall = async () => {
  setIsCallActive(true);

  // Start real Vapi call
  vapi.start('YOUR_ASSISTANT_ID');

  // Listen for messages
  vapi.on('message', (message) => {
    if (message.type === 'transcript') {
      setTranscript(prev => [...prev, {
        speaker: message.role === 'assistant' ? 'sarah' : 'caller',
        text: message.transcript
      }]);
    }
  });

  // Listen for call end
  vapi.on('call-end', () => {
    setIsCallActive(false);
  });
};
```

### 3. Get Vapi Credentials

1. Go to [Vapi Dashboard](https://dashboard.vapi.ai)
2. Copy your Public Key
3. Copy your Assistant ID (for Sarah)
4. Replace in code above

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
npm run dev -- --port 3001
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Styling Issues

```bash
# Rebuild Tailwind
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

### Performance Issues

Check browser console for errors:
- Press F12 → Console tab
- Look for red error messages

## Customization Examples

### Add Your Logo

1. Save logo as `public/logo.svg`
2. Update header in `App.jsx`:
```jsx
<img src="/logo.svg" alt="Logo" className="w-10 h-10" />
```

### Change Accent Color to Blue

`tailwind.config.js`:
```js
primary: {
  500: '#3b82f6', // Blue instead of teal
}
```

### Add Email Collection

Update conversation:
```js
{ speaker: 'sarah', text: 'What email should I send the confirmation to?', delay: 1500 },
{ speaker: 'caller', text: 'john@example.com', delay: 1500 },
```

Update caller info display:
```jsx
<div>
  <div className="text-xs text-gray-400 mb-1">Email</div>
  <div className="text-sm font-medium text-white">john@example.com</div>
</div>
```

## Environment Variables

For production secrets (API keys, etc.), create `.env`:

```env
VITE_VAPI_PUBLIC_KEY=your_key_here
VITE_ASSISTANT_ID=your_assistant_id
```

Access in code:
```jsx
const publicKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
```

**Important**: Never commit `.env` files to Git!

## Best Practices

### Performance
- Keep components modular
- Use React.memo for expensive components
- Lazy load heavy dependencies
- Optimize images (use WebP format)

### Security
- Never expose private API keys in frontend
- Use environment variables
- Validate all user inputs
- Implement rate limiting for production

### SEO
- Add meta tags in `index.html`
- Use semantic HTML
- Add Open Graph tags for social sharing

## Support & Resources

- **Vapi Docs**: https://docs.vapi.ai
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com
- **Vite Docs**: https://vitejs.dev

## Next Steps

1. ✅ Get demo running locally
2. ✅ Customize branding
3. ✅ Deploy to Vercel/Netlify
4. 🔄 Connect to real Vapi.ai assistant
5. 🔄 Add analytics (Google Analytics, Plausible)
6. 🔄 Implement user authentication
7. 🔄 Add admin dashboard

---

**Need help?** Open an issue on GitHub or check the main README.md
