import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import { ResumeProvider } from './contexts/ResumeContext.jsx';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import InterviewInterface from './components/AIInterview/components/InterviewInterface';
import './index.css';

// Wrapper component to conditionally show navbar
const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === '/ai-interviewer';
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            theme: {
              primary: '#4ade80',
            },
          },
          error: {
            duration: 4000,
            theme: {
              primary: '#ef4444',
            },
          },
        }}
      />
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/login" element={<AuthRoute><AuthPage /></AuthRoute>} />
        <Route path="/signup" element={<AuthRoute><AuthPage /></AuthRoute>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <ResumeProvider>
                <Dashboard />
              </ResumeProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-interviewer"
          element={
            <ProtectedRoute>
              <InterviewInterface />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  );
};

// Main App component
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return isLogin ? (
    <Login onSwitchToSignup={() => setIsLogin(false)} />
  ) : (
    <Signup onSwitchToLogin={() => setIsLogin(true)} />
  );
}

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  return currentUser ? children : <Navigate to="/login" />;
}

function AuthRoute({ children }) {
  const { currentUser } = useAuth();

  return currentUser ? <Navigate to="/dashboard" /> : children;
}

export default App;
