# 🚀 Quick Reference - AI Interview Platform

## 📦 Installation Commands

```bash
# Full setup (both frontend & backend)
npm run setup:all

# Setup backend only
npm run setup:backend

# Seed database with sample data
npm run setup:seed

# Start frontend (from root)
npm run dev

# Start backend (from backend/)
npm run backend
```

## 🔧 Environment Variables

### Backend (backend/.env)
```env
MONGODB_URI=mongodb://localhost:27017/interview-platform
GEMINI_API_KEY=your_key_here
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000
```

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## 📡 Common API Calls

### Create AI Question
```bash
POST /api/problems/ai
{
  "topic": "Binary Trees",
  "difficulty": "medium",
  "numTestcases": 3
}
```

### Create Session
```bash
POST /api/sessions
{
  "title": "Interview Session",
  "description": "Technical round"
}
```

### Add Questions to Session
```bash
POST /api/sessions/:sessionId/questions
{
  "questionIds": ["questionId1", "questionId2"]
}
```

### Assign Interviewees
```bash
POST /api/sessions/:sessionId/assign
{
  "intervieweeIds": ["userId1", "userId2"]
}
```

## 🎯 Key Features Checklist

- ✅ Dashboard with statistics
- ✅ Custom question creation
- ✅ Predefined question bank
- ✅ AI question generation (Gemini)
- ✅ Session management
- ✅ Interviewee assignment
- ✅ Analytics tracking
- ✅ MongoDB storage
- ✅ Responsive UI

## 🛠️ Troubleshooting

### Backend won't start
```bash
# Check MongoDB
mongod --version
mongod

# Check .env file
cat backend/.env
```

### Frontend can't connect
```bash
# Verify backend is running
curl http://localhost:5000/api/health

# Check .env
cat .env
```

### AI generation fails
- Verify Gemini API key
- Check quota at https://makersuite.google.com
- Test internet connection

## 📚 Sample Data (after seeding)

**Users:**
- interviewer@example.com (Interviewer)
- alice@example.com (Interviewee)
- bob@example.com (Interviewee)
- carol@example.com (Interviewee)

**Questions:**
- Two Sum (Easy)
- Valid Parentheses (Easy)
- Longest Substring (Medium)
- Merge K Lists (Hard)
- Binary Tree Traversal (Medium)

## 🎨 UI Component Examples

```jsx
// Button
<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>

// Input
<Input
  label="Title"
  value={title}
  onChange={handleChange}
  error={errors.title}
  required
/>

// Alert
<Alert
  type="success"
  message="Question created!"
  onClose={() => setSuccess('')}
/>
```

## 📁 File Locations

- Models: `backend/models/`
- Routes: `backend/routes/`
- Controllers: `backend/controllers/`
- Frontend Components: `src/components/`
- API Services: `src/services/`
- Shared UI: `src/components/shared/`

## 🔑 Important Scripts

```bash
# Seed database
npm run setup:seed

# Start both servers (Windows)
start.bat

# Build for production
npm run build

# Preview production build
npm run preview
```

## 💡 Pro Tips

1. Always run `npm run setup:seed` after first install
2. Keep backend .env secure (never commit)
3. Use the AI generator for quick prototyping
4. Check browser console for errors
5. MongoDB must be running before backend starts

## 📞 Support

- Check SETUP_GUIDE.md for detailed instructions
- Review backend/README.md for API details
- See main README.md for comprehensive documentation

---
Made with ❤️ using React, Node.js, MongoDB, and Gemini AI
