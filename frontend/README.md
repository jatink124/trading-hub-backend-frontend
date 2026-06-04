# Trading Hub Frontend

This is the frontend application for the Trading Hub - a master trader's tracking and analysis tool.

## Setup

### Option 1: Simple Static File (Recommended)

Just open `index.html` in your browser:
- No server needed
- Works locally
- Can point to any backend URL

### Option 2: With Local Server

To serve with a simple HTTP server:

**Using Python (built-in):**
```bash
python -m http.server 8000
```

**Using Node.js:**
```bash
npx http-server
```

Then navigate to `http://localhost:8000`

## Configuration

### Connecting to Backend

**Automatic (Recommended):**
- App defaults to `http://localhost:3000`
- When you're ready for production, click **⚙️ Backend** button
- Enter your deployed backend URL
- URL is saved in browser's localStorage

**Manual:**
Edit this line in `index.html` before opening:
```javascript
const BACKEND_URL = localStorage.getItem('backendUrl') || 'http://localhost:3000';
```

Change the default from `'http://localhost:3000'` to your deployed URL.

## Features

- **Pre-Market Checklist**: Daily trading checklist with sync from backend
- **Mistake Tracking**: Log trading mistakes with emotions and discipline scores
- **Analytics Ledger**: Track daily, weekly, monthly trading analytics
- **Visual Gallery**: Store and organize trading setup screenshots
- **Admin Panel**: Manage all data with password protection (default: `admin123`)

## Workflow

1. Open the app → Pre-market checklist modal appears
2. Complete checklist items
3. Click "Ready" to access dashboard
4. Use different sections to track trades and mistakes
5. Click "Admin Login" to manage data
6. Use "💾 Backup" to download data as JSON

## Keyboard Shortcuts

- `Enter` in modal inputs confirms action
- Tab navigation works throughout app

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses localStorage for backend URL configuration

## File Size

- Single HTML file (~54KB)
- All CSS/JS embedded (Tailwind CDN used)
- Fast loading, works offline for UI (except data sync)

## Development

To customize styling:
- Tailwind classes are used throughout
- Modify CSS in the `<style>` section
- Edit colors in class names (e.g., `bg-gray-900`, `text-blue-400`)

## Deployment

To run frontend online:

**Option 1: GitHub Pages**
```bash
# Push this folder to GitHub
# Enable GitHub Pages in repo settings
# Access at https://yourusername.github.io/trading-hub
```

**Option 2: Netlify**
```bash
# Connect GitHub repo to netlify.com
# Auto-deploys on push
```

**Option 3: Vercel**
```bash
# Connect GitHub repo to vercel.com
# Auto-deploys on push
```

**Option 4: Any Static Host**
- Firebase Hosting
- AWS S3 + CloudFront
- Azure Static Web Apps
- Cloudflare Pages

## Troubleshooting

**"Cannot connect to server"**
- Check backend URL in ⚙️ Backend settings
- Verify backend is running
- Check CORS is enabled on backend

**Data not saving**
- Open browser console (F12)
- Check for error messages
- Verify POST request to `/api/data` succeeds

**Modal stuck**
- Refresh page
- Clear localStorage: `localStorage.clear()`
