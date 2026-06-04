# Trading Hub Backend

This is the backend API server for the Trading Hub application.

## Setup

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000` by default.

## Environment Variables

- `PORT` - Server port (default: 3000)
  
To set a custom port:
```bash
PORT=5000 npm start
```

## API Endpoints

### GET `/api/data`
Retrieves all data from the database.

**Response:**
```json
{
  "mt_checklist": [...],
  "mt_mistakes": [...],
  "mt_analytics": [...],
  "mt_vault": [...],
  "mt_vanalysis": [...],
  "mt_setups": [...]
}
```

### POST `/api/data`
Saves data to the database.

**Request Body:** Same structure as GET response

**Response:**
```json
{
  "success": true,
  "message": "Data successfully synced with server."
}
```

## Database

Data is stored in `database.json` as a flat JSON file.

## Deployment

### Option 1: Heroku (Recommended)

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. Your backend URL will be: `https://your-app-name.herokuapp.com`

### Option 2: Railway (Simple & Free)

1. Push code to GitHub
2. Connect repo at railway.app
3. Railway auto-deploys on push
4. Get your public URL from Railway dashboard

### Option 3: Render (Free Tier)

1. Push code to GitHub
2. Create new "Web Service" on render.com
3. Connect your GitHub repo
4. Deploy
5. Get your public URL

### Option 4: AWS, Google Cloud, DigitalOcean

Follow standard Node.js deployment guides for these platforms.

## Important Notes for Deployment

1. **Port**: The server reads `PORT` from environment variables. Cloud platforms set this automatically.
2. **Database**: Currently uses local `database.json`. For production, consider:
   - MongoDB
   - PostgreSQL
   - Environment-based file storage (e.g., AWS S3)
3. **CORS**: Already enabled for all origins. Restrict in production:
```javascript
app.use(cors({
  origin: ['https://yourdomain.com'],
  credentials: true
}));
```

## Connecting Frontend

Once deployed, update the frontend's backend URL:

1. In the app, click the **⚙️ Backend** button
2. Enter your deployed backend URL (e.g., `https://your-app-name.herokuapp.com`)
3. Click Save

Or set it in local storage before running:
```javascript
localStorage.setItem('backendUrl', 'https://your-backend-url.com');
```
