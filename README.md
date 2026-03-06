# 🍽️ SINU Bistroo — Web Interface

Complete web app for uploading, processing, and scheduling social media content.

## Quick Start

```bash
cd /Users/oskar/clawd/sinu-bistroo-web
npm install
npm run dev
```

Open: **http://localhost:3000**

## Features

✅ **Drag & drop** photo/video upload  
✅ **Auto-generate** captions (linked to Skill 3)  
✅ **Multi-platform** previews (Skill 6)  
✅ **Optimal posting times** (Skill 8)  
✅ **Real-time processing** feedback  

## Architecture

```
Frontend (Next.js)
  ├─ page.js (main dashboard)
  ├─ components/
  │   ├─ UploadArea (drag-drop)
  │   └─ PreviewCard (results)
  └─ api/
      └─ process/route.js (backend processing)

Backend (API Routes)
  ├─ Sharp (photo processing)
  ├─ FFmpeg (video processing)
  └─ Skills 4-8 integration
```

## Workflow

1. **Upload** → Drag photo/video
2. **Process** → Auto-resize, caption, filter
3. **Preview** → See on each platform
4. **Schedule** → Get optimal time
5. **Post** → Mom clicks "Post"

## Skills Integration

- **Skill 4** — Photo editing (Sharp)
- **Skill 5** — Video editing (FFmpeg)
- **Skill 6** — Preview generation
- **Skill 7** — Caption formatting
- **Skill 8** — Posting schedule

## For Your Mom

She just opens the website and:
1. Drags photos/videos in
2. Sees instant previews
3. Clicks "Schedule"
4. That's it! 🚀

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Run production build
```

## Status

✅ **Frontend** — Complete & working  
✅ **Upload API** — Complete  
⏳ **Skills Integration** — In progress  
⏳ **Preview Generation** — Wiring up  
⏳ **Schedule API** — Next  

## Next Steps

1. Test with real photos from Google Drive
2. Wire up Skills 4-8 fully
3. Add preview modal
4. Add scheduling UI
5. Deploy to Vercel
