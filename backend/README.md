# Interview Platform Backend

Backend server for AI-powered interview platform with MongoDB and Gemini AI integration.

## Features

- 🤖 **AI Question Generation** - Generate coding questions using Google's Gemini AI
- 📦 **MongoDB Database** - Store questions, sessions, and user data
- 🔄 **RESTful API** - Complete CRUD operations for all resources
- 📊 **Analytics** - Track interview performance and statistics
- 🎯 **Session Management** - Create and manage interview sessions
- 👥 **User Management** - Handle interviewers and interviewees

## Tech Stack

- Node.js & Express
- MongoDB & Mongoose
- Google Gemini AI
- CORS, Helmet, Morgan

## Getting Started

### Prerequisites

- Node.js 16+ installed
- MongoDB installed locally or MongoDB Atlas account
- Google Gemini API key

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**

Create a `.env` file in the backend directory:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/interview-platform

# Gemini AI API Key
# Get your key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Origin
CORS_ORIGIN=http://localhost:3000
```

4. **Start MongoDB (if running locally):**
```bash
mongod
```

5. **Seed the database with sample data:**
```bash
npm run seed
```

6. **Start the development server:**
```bash
npm run dev
```

The API will be available at `http://localhost:5000/api`

## API Endpoints

### Problems/Questions

- `GET /api/problems` - Get all problems (with filters)
- `POST /api/problems/custom` - Create custom problem
- `GET /api/problems/predefined` - Get predefined problems
- `POST /api/problems/ai` - Generate AI problem
- `GET /api/problems/:id` - Get problem by ID
- `PUT /api/problems/:id` - Update problem
- `DELETE /api/problems/:id` - Delete problem

### Sessions

- `GET /api/sessions` - Get all sessions
- `POST /api/sessions` - Create new session
- `GET /api/sessions/:id` - Get session by ID
- `PUT /api/sessions/:id` - Update session
- `DELETE /api/sessions/:id` - Delete session
- `POST /api/sessions/:id/questions` - Add questions to session
- `DELETE /api/sessions/:id/questions/:questionId` - Remove question
- `POST /api/sessions/:id/assign` - Assign interviewees
- `POST /api/sessions/:id/finalize` - Finalize session

### Analytics

- `GET /api/analytics/dashboard` - Get dashboard statistics
- `GET /api/analytics/sessions/:id` - Get session metrics

### Users

- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `GET /api/users/:id/analytics` - Get user analytics
- `GET /api/users/interviewees` - Get all interviewees

## AI Question Generation

The backend uses Google's Gemini AI to generate coding questions. To use this feature:

1. Get an API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add the key to your `.env` file as `GEMINI_API_KEY`
3. Make a POST request to `/api/problems/ai` with:

```json
{
  "topic": "Binary Trees",
  "difficulty": "medium",
  "context": "Focus on tree traversal algorithms",
  "numTestcases": 3
}
```

## Database Schema

### Problem Model
```javascript
{
  title: String,
  description: String,
  difficulty: enum['easy', 'medium', 'hard'],
  topic: String,
  testcases: [{
    input: String,
    output: String,
    explanation: String,
    isHidden: Boolean
  }],
  timeLimit: Number,
  memoryLimit: Number,
  isPredefined: Boolean,
  isAIGenerated: Boolean
}
```

### Session Model
```javascript
{
  title: String,
  description: String,
  status: enum['pending', 'scheduled', 'in_progress', 'completed'],
  questions: [ObjectId],
  assignedInterviewees: [ObjectId],
  createdBy: ObjectId,
  isFinalized: Boolean
}
```

### User Model
```javascript
{
  name: String,
  email: String,
  role: enum['interviewer', 'interviewee', 'admin'],
  completedInterviews: Number,
  averageScore: Number,
  skills: [String]
}
```

## Sample Requests

### Create Custom Question
```bash
curl -X POST http://localhost:5000/api/problems/custom \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Reverse a String",
    "description": "Write a function to reverse a string",
    "difficulty": "easy",
    "topic": "Strings",
    "testcases": [
      {
        "input": "hello",
        "output": "olleh",
        "explanation": "Reverse of hello is olleh"
      }
    ]
  }'
```

### Generate AI Question
```bash
curl -X POST http://localhost:5000/api/problems/ai \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Dynamic Programming",
    "difficulty": "hard",
    "numTestcases": 3
  }'
```

### Create Session
```bash
curl -X POST http://localhost:5000/api/sessions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Developer Interview",
    "description": "Technical assessment for senior position"
  }'
```

## Development

### Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

### Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── problemController.js  # Problem logic
│   ├── sessionController.js  # Session logic
│   └── analyticsController.js # Analytics logic
├── middleware/
│   └── errorMiddleware.js    # Error handling
├── models/
│   ├── Problem.js            # Problem schema
│   ├── Session.js            # Session schema
│   ├── User.js               # User schema
│   └── InterviewResult.js    # Result schema
├── routes/
│   ├── problemRoutes.js      # Problem routes
│   ├── sessionRoutes.js      # Session routes
│   ├── analyticsRoutes.js    # Analytics routes
│   └── userRoutes.js         # User routes
├── scripts/
│   └── seed.js               # Database seeding
├── services/
│   └── geminiService.js      # Gemini AI integration
├── .env                      # Environment variables
├── .gitignore
├── package.json
└── server.js                 # Entry point
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For MongoDB Atlas, whitelist your IP address

### Gemini AI Issues
- Verify API key is correct
- Check API quota limits
- Ensure internet connection is stable

### CORS Issues
- Update CORS_ORIGIN in .env to match frontend URL
- Check if frontend is running on the correct port

## License

MIT
