import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';import LandingPage from "./components/LandingPage"
import SignUpPage from './components/SignUpPage';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('elmsprout_token');
    if (token) {
      console.log('Verifying token:', token.substring(0, 20) + '...');
      axios.post(`${API_URL}/api/auth/verify`, { token })
        .then(response => {
          console.log('Verification succeeded:', response.data);
          if (response.data.isValid) {
            setIsLoggedIn(true);
          } else {
            setIsLoggedIn(false);
          }
        })
        .catch((error) => {
          console.error('Verification failed:', error.response?.status, error.response?.data);
          console.log('Removing invalid token');
          localStorage.removeItem('elmsprout_token');
          setIsLoggedIn(false);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      console.log('No token found');
      setIsLoggedIn(false);
      setIsLoading(false);
    }
  }, [])
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-gray-600">Verifying authentication...</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<LandingPage isLoggedIn={isLoggedIn} />} />
          <Route path="/signUp" element={isLoggedIn ? <Navigate to="/dashboard" /> : <SignUpPage />} />
          <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <DashboardPage /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App;