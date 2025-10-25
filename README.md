# 🎯 AI-Powered Interview Platform

A comprehensive full-stack application for conducting technical interviews with AI-powered question generation, built with React, Node.js, MongoDB, and Google Gemini AI.

![Tech Stack](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6+-brightgreen)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange)

## ✨ Features

### 🎯 Dashboard / Home Page
- 📊 Display total interviews conducted with ratings and analytics
- 📋 List of created interviews with status tracking (pending, completed)
- ⚡ Quick action buttons to create or manage interviews

### 📝 Interview Creation
Add questions via **three powerful methods**:

1. **✍️ Custom Questions**
   - Manually create title, description, and multiple test cases
   - Set difficulty levels, time limits, and memory constraints
   - Add hidden test cases for comprehensive testing

2. **📚 Predefined Questions**
   - Browse and select from pre-existing question bank
   - Search and filter by difficulty, topic, and keywords
   - Preview questions before adding to session

3. **🤖 AI-Generated Questions**
   - Provide topic and difficulty level
   - Gemini AI generates complete questions with test cases
   - Review, edit, or regenerate until satisfied
   - Powered by Google's Gemini Pro model

### 👥 Session Management
- 📋 View, edit, or remove questions from interview sessions
- 🔗 Questions stored in MongoDB and linked to sessions
- 👤 Assign multiple interviewees to sessions
- ✅ Finalize sessions when ready for interviews

### 📊 Analytics Dashboard
- 📈 View interviewee performance metrics
- 🎯 Track completion rates and scores
- 📉 Analyze difficulty-wise performance breakdown

## 🏗️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icon set
- **Vite** - Lightning-fast build tool

### Backend
- **Node.js & Express** - Server framework
- **MongoDB & Mongoose** - NoSQL database with ODM
- **Google Gemini AI** - AI-powered question generation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- MongoDB installed or MongoDB Atlas account
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

#### Option 1: Automated Setup (Windows)
```bash
# Run the setup script
setup.bat

# Start both servers
start.bat
```

#### Option 2: Manual Setup

**1. Install all dependencies:**
```bash
npm run setup:all
```

**2. Configure Backend:**
```bash
cd backend
```

Create `.env` file with:
```env
MONGODB_URI=mongodb://localhost:27017/interview-platform
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**3. Seed the database:**
```bash
npm run setup:seed
```

**4. Start Backend:**
```bash
# From backend directory
npm run dev
```

Backend runs on: `http://localhost:5000`

**5. Start Frontend:**
```bash
# From root directory
npm run dev
```

Frontend runs on: `http://localhost:3000`

## 📖 Usage Guide

### Creating Your First Interview

1. **Navigate to Dashboard** - Open http://localhost:3000
2. **Click "Create New Interview"**
3. **Add Session Details** - Enter title and description
4. **Add Questions** using any method:
   
   **Method 1: Custom Question**
   - Fill in question details
   - Add test cases
   - Click "Create Question"
   
   **Method 2: Question Bank**
   - Browse predefined questions
   - Filter by difficulty/topic
   - Select and add to session
   
   **Method 3: AI Generation**
   - Enter topic (e.g., "Binary Search Trees")
   - Select difficulty (easy/medium/hard)
   - Click "Generate Question"
   - Review and save

5. **Review Questions** - Check all added questions
6. **Assign Interviewees** - Select candidates
7. **Finalize Session** - Ready for interviews!

### AI Question Generation Example

```javascript
// API Request
POST /api/problems/ai
{
  "topic": "Dynamic Programming",
  "difficulty": "medium",
  "context": "Focus on optimization problems",
  "numTestcases": 3
}

// AI generates a complete question with:
// - Clear problem statement
// - Multiple test cases
// - Edge cases
// - Time and space constraints
```

## 📁 Project Structure

```
c:\interviewee\
├── 📂 backend/                    # Backend Server
│   ├── 📂 config/
│   │   └── database.js            # MongoDB connection
│   ├── 📂 controllers/
│   │   ├── problemController.js   # Question CRUD logic
│   │   ├── sessionController.js   # Session management
│   │   └── analyticsController.js # Analytics & stats
│   ├── 📂 models/
│   │   ├── Problem.js             # Question schema
│   │   ├── Session.js             # Session schema
│   │   ├── User.js                # User schema
│   │   └── InterviewResult.js     # Result schema
│   ├── 📂 routes/
│   │   ├── problemRoutes.js       # /api/problems
│   │   ├── sessionRoutes.js       # /api/sessions
│   │   ├── analyticsRoutes.js     # /api/analytics
│   │   └── userRoutes.js          # /api/users
│   ├── 📂 services/
│   │   └── geminiService.js       # Gemini AI integration
│   ├── 📂 middleware/
│   │   └── errorMiddleware.js     # Error handling
│   ├── 📂 scripts/
│   │   └── seed.js                # Database seeding
│   ├── .env                       # Environment variables
│   ├── package.json
│   └── server.js                  # Entry point
│
├── 📂 src/                        # Frontend Source
│   ├── 📂 components/
│   │   ├── 📂 Dashboard/
│   │   │   └── Dashboard.jsx      # Main dashboard
│   │   ├── 📂 Interview/
│   │   │   ├── InterviewCreation.jsx
│   │   │   ├── SessionManagement.jsx
│   │   │   └── SessionQuestions.jsx
│   │   ├── 📂 Questions/
│   │   │   ├── CustomQuestion.jsx
│   │   │   ├── PredefinedQuestions.jsx
│   │   │   └── AIQuestionGenerator.jsx
│   │   └── 📂 shared/
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Input.jsx
│   │       ├── Modal.jsx
│   │       └── ... (more UI components)
│   ├── 📂 services/
│   │   ├── apiClient.js           # Axios configuration
│   │   ├── problemsApi.js         # Problems API calls
│   │   ├── sessionsApi.js         # Sessions API calls
│   │   └── analyticsApi.js        # Analytics API calls
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
│
├── 📄 SETUP_GUIDE.md              # Detailed setup instructions
├── 📄 README.md                   # This file
├── 📄 package.json                # Frontend dependencies
├── 📄 vite.config.js              # Vite configuration
├── 📄 tailwind.config.js          # Tailwind configuration
├── setup.bat                      # Windows setup script
└── start.bat                      # Windows start script
```

## 🔌 API Endpoints

### Problems/Questions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/problems/custom` | Create custom question |
| GET | `/api/problems/predefined` | Get predefined questions |
| POST | `/api/problems/ai` | Generate AI question |
| GET | `/api/problems/:id` | Get question by ID |
| PUT | `/api/problems/:id` | Update question |
| DELETE | `/api/problems/:id` | Delete question |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sessions` | Create new session |
| GET | `/api/sessions` | Get all sessions |
| GET | `/api/sessions/:id` | Get session details |
| PUT | `/api/sessions/:id` | Update session |
| POST | `/api/sessions/:id/questions` | Add questions |
| DELETE | `/api/sessions/:id/questions/:qId` | Remove question |
| POST | `/api/sessions/:id/assign` | Assign interviewees |
| POST | `/api/sessions/:id/finalize` | Finalize session |
| DELETE | `/api/sessions/:id` | Delete session |

### Analytics & Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/dashboard` | Dashboard statistics |
| GET | `/api/users/:id/analytics` | User analytics |
| GET | `/api/users/interviewees` | Get all interviewees |
| GET | `/api/analytics/sessions/:id` | Session metrics |

## 📊 Database Schemas

### Problem Schema
```javascript
{
  title: String,              // Question title
  description: String,        // Problem description
  difficulty: String,         // easy, medium, hard
  topic: String,             // e.g., "Arrays", "Trees"
  testcases: [{
    input: String,
    output: String,
    explanation: String,
    isHidden: Boolean
  }],
  timeLimit: Number,         // minutes
  memoryLimit: Number,       // MB
  isPredefined: Boolean,
  isAIGenerated: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Session Schema
```javascript
{
  title: String,
  description: String,
  status: String,            // pending, scheduled, completed
  questions: [ObjectId],     // References to Problem
  assignedInterviewees: [ObjectId], // References to User
  createdBy: ObjectId,       // Reference to User
  isFinalized: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### User Schema
```javascript
{
  name: String,
  email: String,
  role: String,              // interviewer, interviewee
  completedInterviews: Number,
  averageScore: Number,
  skills: [String],
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing the Application

### 1. Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### 2. Create Custom Question
```bash
curl -X POST http://localhost:5000/api/problems/custom \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Reverse String",
    "description": "Write a function to reverse a string",
    "difficulty": "easy",
    "topic": "Strings",
    "testcases": [{
      "input": "hello",
      "output": "olleh"
    }]
  }'
```

### 3. Generate AI Question
```bash
curl -X POST http://localhost:5000/api/problems/ai \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Graphs",
    "difficulty": "medium",
    "numTestcases": 3
  }'
```

## 🎨 UI Components

The application includes fully-styled, reusable components:
- **Button** - Multiple variants (primary, secondary, danger, outline, ghost)
- **Card** - Container with optional title and padding options
- **Input/Textarea/Select** - Form elements with validation
- **Modal** - Customizable overlay dialog
- **Alert** - Toast notifications (success, error, warning, info)
- **Loading** - Spinner with full-screen option
- **Badge** - Status indicators with color variants

## 🔒 Security Features

- **Helmet.js** - Security headers
- **CORS** - Configured for frontend origin
- **Input Validation** - Server-side validation
- **Error Handling** - Comprehensive error middleware
- **MongoDB Injection Protection** - Via Mongoose

## 🚀 Deployment

### Frontend (Vite)
```bash
npm run build
# Deploy 'dist' folder to Vercel, Netlify, etc.
```

### Backend (Node.js)
```bash
# Deploy to Heroku, Railway, Render, etc.
# Set environment variables in platform
```

## 🐛 Troubleshooting

### Issue: MongoDB connection failed
**Solution:** 
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- For Atlas, whitelist IP address

### Issue: Gemini AI not generating questions
**Solution:**
- Verify API key in backend `.env`
- Check API quota at Google AI Studio
- Ensure internet connection

### Issue: CORS error
**Solution:**
- Verify CORS_ORIGIN in backend `.env` matches frontend URL
- Check both servers are running

### Issue: Port already in use
**Solution:**
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in backend .env
```

## 📚 Sample Data

After running `npm run setup:seed`, you get:
- **5 Predefined Questions** (Two Sum, Valid Parentheses, etc.)
- **4 Sample Users** (1 interviewer, 3 interviewees)
- **3 Sample Sessions** (various statuses)

## 🎯 Key Features Implemented

✅ **Dashboard** - Statistics and recent interviews
✅ **Custom Questions** - Manual creation with test cases
✅ **Question Bank** - Browse and filter predefined questions  
✅ **AI Generation** - Gemini-powered question generation
✅ **Session Management** - Create and manage interview sessions
✅ **Interviewee Assignment** - Select and assign candidates
✅ **Analytics** - Performance tracking and metrics
✅ **Responsive Design** - Works on desktop and tablet
✅ **Error Handling** - Comprehensive error messages
✅ **Data Persistence** - MongoDB storage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - Feel free to use for your projects!
```
