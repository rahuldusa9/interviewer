# 🚀 Complete Setup Guide - AI Interview Platform

This guide will help you set up both the frontend and backend of the AI-powered interview platform.

## 📋 Prerequisites

- **Node.js** 16 or higher
- **MongoDB** (local installation or MongoDB Atlas account)
- **Google Gemini API Key** (get from https://makersuite.google.com/app/apikey)
- **Git** (optional, for version control)

## 🎯 Quick Start

### Step 1: Install MongoDB

**Option A: Local Installation**
- Download and install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service:
  ```bash
  mongod
  ```

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a cluster and get your connection string

### Step 2: Get Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### Step 3: Setup Backend

```bash
# Navigate to backend directory
cd c:\interviewee\backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env file and add your credentials:
# - MONGODB_URI (your MongoDB connection string)
# - GEMINI_API_KEY (your Gemini API key)

# Seed the database with sample data
npm run seed

# Start the backend server
npm run dev
```

Backend will run on http://localhost:5000

### Step 4: Setup Frontend

```bash
# Open a new terminal
# Navigate to root directory
cd c:\interviewee

# Install dependencies
npm install

# Start the frontend
npm run dev
```

Frontend will run on http://localhost:3000

## 🔧 Configuration Files

### Backend `.env` File
```env
MONGODB_URI=mongodb://localhost:27017/interview-platform
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Frontend `.env` File
```env
VITE_API_BASE_URL=http://localhost:5000
```

## 📦 What Gets Installed

### Backend Dependencies
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **@google/generative-ai** - Gemini AI SDK
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **helmet** - Security middleware
- **morgan** - HTTP request logger

### Frontend Dependencies
- **react** & **react-dom** - UI library
- **react-router-dom** - Routing
- **axios** - HTTP client
- **tailwindcss** - CSS framework
- **lucide-react** - Icons
- **vite** - Build tool

## 🧪 Testing the Setup

### 1. Test Backend API
```bash
# Health check
curl http://localhost:5000/api/health

# Get predefined questions
curl http://localhost:5000/api/problems/predefined

# Get dashboard stats
curl http://localhost:5000/api/analytics/dashboard
```

### 2. Test Frontend
1. Open http://localhost:3000 in your browser
2. You should see the Interviewer Dashboard
3. Click "Create New Interview" to test the functionality

### 3. Test AI Question Generation
1. In the frontend, go to "Create Interview"
2. Click on "AI Generator" tab
3. Enter:
   - Topic: "Binary Trees"
   - Difficulty: "Medium"
4. Click "Generate Question"
5. AI should generate a complete question with test cases

## 📊 Sample Data

After running `npm run seed`, you'll have:
- **5 predefined questions** (Two Sum, Valid Parentheses, etc.)
- **4 sample users** (1 interviewer, 3 interviewees)
- **3 sample sessions** (various statuses)

## 🐛 Troubleshooting

### Backend won't start
**Problem:** `Error: connect ECONNREFUSED`
**Solution:** Make sure MongoDB is running
```bash
# Check if MongoDB is running
mongo --eval "db.version()"

# If not, start MongoDB
mongod
```

### Frontend can't connect to backend
**Problem:** `Network Error` or `CORS error`
**Solution:** 
- Verify backend is running on port 5000
- Check CORS_ORIGIN in backend .env matches frontend URL
- Check VITE_API_BASE_URL in frontend .env

### Gemini AI not working
**Problem:** `Failed to generate question`
**Solution:**
- Verify API key is correct in backend .env
- Check your Google AI Studio quota
- Make sure you have internet connection
- API key should have no extra spaces

### MongoDB Atlas connection issues
**Problem:** `MongoServerError: Authentication failed`
**Solution:**
- Verify connection string format:
  ```
  mongodb+srv://username:password@cluster.mongodb.net/interview-platform
  ```
- Replace username and password with your Atlas credentials
- Whitelist your IP address in Atlas Network Access

## 🎨 Default Login (For Future Authentication)

Currently, no authentication is required. For development:
- Interviewer: interviewer@example.com
- Interviewees available in the system after seeding

## 📱 Features to Test

### ✅ Dashboard
- View statistics (total interviews, ratings)
- See recent interviews
- Quick action buttons

### ✅ Create Interview
1. **Custom Questions**
   - Add title, description
   - Add multiple test cases
   - Set difficulty and time limits

2. **Question Bank**
   - Search and filter questions
   - Preview questions
   - Select multiple questions

3. **AI Generator**
   - Generate questions with AI
   - Edit generated questions
   - Regenerate if not satisfied

### ✅ Session Management
- Add questions to session
- Assign interviewees
- Finalize and save session

## 🔗 API Endpoints

### Problems
- POST `/api/problems/custom` - Create custom question
- GET `/api/problems/predefined` - Get predefined questions
- POST `/api/problems/ai` - Generate AI question

### Sessions
- POST `/api/sessions` - Create session
- GET `/api/sessions` - Get all sessions
- POST `/api/sessions/:id/questions` - Add questions
- POST `/api/sessions/:id/assign` - Assign interviewees
- POST `/api/sessions/:id/finalize` - Finalize session

### Analytics
- GET `/api/analytics/dashboard` - Dashboard stats
- GET `/api/users/interviewees` - Get all interviewees

## 💡 Next Steps

1. **Explore the Dashboard** - See statistics and recent interviews
2. **Create Your First Interview** - Use all three question methods
3. **Test AI Generation** - Generate different types of questions
4. **Assign Interviewees** - Practice session management
5. **Check Analytics** - View performance metrics

## 📚 Project Structure

```
c:\interviewee\
├── backend/                  # Backend server
│   ├── config/              # Database config
│   ├── controllers/         # Route controllers
│   ├── models/              # MongoDB models
│   ├── routes/              # API routes
│   ├── services/            # Gemini AI service
│   ├── middleware/          # Error handling
│   ├── scripts/             # Seed script
│   └── server.js            # Entry point
│
├── src/                      # Frontend source
│   ├── components/          # React components
│   │   ├── Dashboard/       # Dashboard
│   │   ├── Interview/       # Interview creation
│   │   ├── Questions/       # Question components
│   │   └── shared/          # Shared UI components
│   ├── services/            # API services
│   ├── App.jsx              # Main app
│   └── main.jsx             # Entry point
│
├── package.json             # Frontend dependencies
└── vite.config.js           # Vite configuration
```

## 🎓 Learning Resources

- **MongoDB:** https://www.mongodb.com/docs/
- **Express:** https://expressjs.com/
- **React:** https://react.dev/
- **Gemini AI:** https://ai.google.dev/docs
- **TailwindCSS:** https://tailwindcss.com/docs

## 🤝 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set
3. Ensure all services are running
4. Check port availability (3000, 5000)

## ✨ Features Included

✅ Complete CRUD for questions
✅ AI-powered question generation
✅ Session management
✅ Interviewee assignment
✅ Analytics dashboard
✅ Responsive UI
✅ Real-time updates
✅ Error handling
✅ Sample data seeding

Enjoy building your interview platform! 🚀
