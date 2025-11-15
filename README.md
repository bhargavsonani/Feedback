# Feedback Management Dashboard

A full-stack Feedback Management Dashboard built with React (Frontend), Express.js (Backend), and SQLite (Database).

## Features

- ✅ Submit feedback with Name, Email, Message, and Rating (1-5)
- ✅ View all feedbacks in a table format
- ✅ Analytics dashboard showing:
  - Total feedbacks
  - Average rating
  - Positive feedbacks (rating 4+)
  - Negative feedbacks (rating <3)
- ✅ Form validation
- ✅ Responsive design
- ✅ Modern UI with gradient styling

## Project Structure

```
FeedbackSystem_1/
├── backend/
│   ├── server.js          # Express.js API server
│   ├── package.json       # Backend dependencies
│   └── feedback.db        # SQLite database (created automatically)
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main app component
│   │   ├── components/    # React components
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```
REACT_APP_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### POST /api/feedback
Submit a new feedback.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Great service!",
  "rating": 5,
  "createdAt": "2024-01-01T12:00:00.000Z"
}
```

### GET /api/feedback
Fetch all feedbacks.

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Great service!",
    "rating": 5,
    "createdAt": "2024-01-01T12:00:00.000Z"
  }
]
```

### GET /api/stats
Get analytics data.

**Response:**
```json
{
  "totalFeedbacks": 10,
  "averageRating": 4.2,
  "positiveCount": 7,
  "negativeCount": 2
}
```

## Database Schema

The SQLite database automatically creates a `feedbacks` table with the following schema:

- `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
- `name` (TEXT NOT NULL)
- `email` (TEXT NOT NULL)
- `message` (TEXT NOT NULL)
- `rating` (INTEGER NOT NULL, CHECK: 1-5)
- `createdAt` (DATETIME DEFAULT CURRENT_TIMESTAMP)

## Deployment

### Quick Deploy to Vercel (Recommended)

Both frontend and backend are configured for Vercel deployment. See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed instructions.

**Quick Start:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy Backend
cd backend
vercel

# Deploy Frontend
cd ../frontend
vercel
```

### Alternative: Deploy Separately

#### Backend Deployment (Render/Railway/Vercel)

1. Push your code to GitHub
2. Connect your repository to your hosting platform
3. Set build command: `npm install`
4. Set start command: `npm start` (for Render/Railway)
5. Set environment variable: `PORT` (usually auto-set by platform)

#### Frontend Deployment (Vercel/Netlify)

1. Push your code to GitHub
2. Connect your repository to Vercel/Netlify
3. Set build command: `cd frontend && npm install && npm run build`
4. Set publish directory: `frontend/build`
5. Add environment variable: `REACT_APP_API_URL` = your backend URL

### Environment Variables

**Frontend (.env or Vercel Dashboard):**
```
REACT_APP_API_URL=https://your-backend-url.vercel.app
```

**Backend:**
- `PORT` - Server port (auto-set by hosting platform)
- `NODE_ENV` - Set to `production` automatically on Vercel

### ⚠️ Database Note for Vercel

SQLite may not persist on Vercel's serverless functions. Consider using:
- MongoDB Atlas (free tier)
- PostgreSQL on Railway/Render
- Supabase (free tier)

## Technologies Used

- **Frontend:** React 18, CSS3
- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **HTTP Client:** Fetch API

## License

ISC


