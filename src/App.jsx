import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext.jsx';
import Dashboard from './components/Dashboard/Dashboard';
import InterviewCreation from './components/Interview/InterviewCreation';
import SessionManagement from './components/Interview/SessionManagement';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';

/**
 * PrivateRoute Component
 * Protects routes that require authentication
 */
function PrivateRoute({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" replace />;
}

/**
 * Main App Component
 * Sets up routing for the interviewer panel application
 */
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Default route - redirect to dashboard */}
            <Route path="/" element={<PrivateRoute><Navigate to="/dashboard" replace /></PrivateRoute>} />
            
            {/* Dashboard - Main landing page */}
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            
            {/* Create new interview session */}
            <Route path="/interview/create" element={<PrivateRoute><InterviewCreation /></PrivateRoute>} />
            
            {/* Assign interviewees to session */}
            <Route path="/interview/:sessionId/assign" element={<PrivateRoute><SessionManagement /></PrivateRoute>} />
            
            {/* View session details */}
            <Route path="/interview/:sessionId" element={<PrivateRoute><SessionManagement /></PrivateRoute>} />
            
            {/* Edit existing session */}
            <Route path="/interview/:sessionId/edit" element={<PrivateRoute><InterviewCreation /></PrivateRoute>} />
            
            {/* Catch all - redirect to dashboard */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
