# 🎙️ Live Mode - Talk to Sarah

The demo now has **two modes**:

## 🎬 Demo Mode (Default)
- **What it does**: Plays a pre-recorded conversation automatically
- **Use for**: Sales demos, screenshots, showing features without setup
- **No mic needed**: Just watch the conversation unfold

## 🎙️ Live Mode ⭐ NEW
- **What it does**: Connect to the real Sarah AI via Vapi.ai
- **Use for**: Actually talking to Sarah, testing conversation flows
- **Mic required**: You speak, Sarah responds in real-time

---

## How to Use Live Mode

### 1. **Toggle to Live Mode**

In the top-right corner, click the mode button to switch from:
- 🎬 **Demo** (blue) → 🎙️ **Live** (green)

### 2. **Click the Microphone**

Click the large teal microphone button in the center.

### 3. **Allow Microphone Access**

Your browser will ask for microphone permission - click **Allow**.

### 4. **Talk to Sarah**

- Say "Hi Sarah" to start
- She'll greet you professionally
- Ask to schedule an appointment
- Provide your name and phone when asked
- Choose a date and time

### 5. **End the Call**

Click the microphone button again (it turns red during calls).

---

## What You'll See

### During Live Call:
- ✅ Real-time transcript as you speak
- ✅ Sarah's responses appear immediately
- ✅ Call duration counter
- ✅ Mute/unmute button (actually works!)
- ✅ Caller info updates with extracted data

### After Call Ends:
- ✅ Data syncs to Google Sheets
- ✅ Contact syncs to HubSpot CRM
- ✅ Call appears in "Recent Calls" panel
- ✅ Metrics update

---

## Troubleshooting

### "Sarah Online" Shows Yellow Dot
**Issue**: Vapi not connected

**Fix**: Check your `.env` file has:
```env
VITE_VAPI_PUBLIC_KEY=ea76a34b-537c-4edb-90f9-84c25032c643
VITE_VAPI_ASSISTANT_ID=cc423d58-a842-4693-ac81-ae578be6e3ba
```

### Microphone Not Working
**Issue**: Browser blocked mic access

**Fix**:
1. Check browser address bar for 🔒 icon
2. Click it → Site settings → Microphone → Allow
3. Refresh page

### No Sound from Sarah
**Issue**: Computer volume or browser audio

**Fix**:
1. Check system volume is up
2. Check browser tab isn't muted
3. Try headphones

### Sarah Not Responding
**Issue**: Vapi service or internet

**Fix**:
1. Check internet connection
2. Open browser console (F12) for errors
3. Verify Vapi assistant ID is correct
4. Try demo mode to confirm UI works

---

## Demo Mode vs Live Mode Comparison

| Feature | Demo Mode 🎬 | Live Mode 🎙️ |
|---------|-------------|--------------|
| **Setup** | None needed | Vapi credentials required |
| **Internet** | Optional | Required |
| **Microphone** | Not used | Required |
| **Conversation** | Pre-scripted | Real AI responses |
| **Duration** | ~30 seconds | Varies (your pace) |
| **Data sync** | Simulated | Real webhook calls |
| **Use case** | Sales demos, screenshots | Testing, real calls |

---

## When to Use Each Mode

### Use Demo Mode When:
- 🎥 Recording a video demo
- 📊 Presenting to stakeholders
- 📸 Taking screenshots
- 🚫 No internet available
- ⚡ Want consistent, fast playback

### Use Live Mode When:
- 🧪 Testing conversation flows
- 🎤 Actually calling Sarah
- 🔍 Debugging AI responses
- 📋 Training staff on how calls work
- ✅ Demonstrating real capabilities

---

## Technical Details

### Demo Mode
```javascript
// Uses pre-defined array
const DEMO_CONVERSATION = [
  { speaker: 'sarah', text: '...', delay: 1000 },
  { speaker: 'caller', text: '...', delay: 1500 },
  // ...
];
```

### Live Mode
```javascript
// Uses Vapi Web SDK
import Vapi from '@vapi-ai/web';

const vapi = new Vapi(publicKey);
vapi.start(assistantId);

vapi.on('message', (msg) => {
  // Real-time transcription
});
```

---

## Privacy & Security

### Demo Mode
- ✅ No data leaves your computer
- ✅ No microphone access needed
- ✅ No API calls made

### Live Mode
- 🔒 Audio sent to Vapi.ai for processing
- 🔒 Transcript data logged to your systems
- 🔒 Requires microphone permission
- 🔒 HIPAA compliant (Vapi.ai)

---

## Quick Start

```bash
# 1. Ensure .env file exists
cd demo
cat .env

# Should show:
# VITE_VAPI_PUBLIC_KEY=ea76a34b-537c-4edb-90f9-84c25032c643
# VITE_VAPI_ASSISTANT_ID=cc423d58-a842-4693-ac81-ae578be6e3ba

# 2. Start dev server
npm run dev

# 3. Toggle to Live Mode (green button)
# 4. Click microphone
# 5. Allow microphone access
# 6. Start talking!
```

---

## Example Conversation

**You**: "Hi Sarah"

**Sarah**: "Thank you for calling Dental Partners! This is Sarah, your AI assistant. How may I help you today?"

**You**: "I'd like to schedule a cleaning"

**Sarah**: "Of course! I'd be happy to help you schedule a cleaning. May I have your name please?"

**You**: "John Smith"

**Sarah**: "Thank you, John. And what's the best phone number to reach you?"

**You**: "555-123-4567"

**Sarah**: "Perfect, I have 555-123-4567. What dates work best for you?"

**You**: "How about next Monday at 10 AM?"

**Sarah**: "Let me check... Yes, I have Monday at 10:00 AM available. Would you like me to book that for you?"

**You**: "Yes please"

**Sarah**: "Wonderful! I've scheduled your cleaning appointment. You'll receive a confirmation text shortly. Is there anything else I can help you with?"

**You**: "No, that's all. Thanks!"

**Sarah**: "You're welcome, John! We look forward to seeing you. Have a great day!"

---

## Need Help?

- **Browser console**: Press F12 to see technical errors
- **Check logs**: Look for Vapi connection messages
- **Test demo mode**: Verify UI works before troubleshooting Live mode
- **Vapi status**: Check https://status.vapi.ai

---

**Enjoy talking to Sarah! 🦷✨**
