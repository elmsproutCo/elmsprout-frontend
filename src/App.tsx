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
    console.log('Token from localStorage:', token);
    if (token) {
      axios.post(`${API_URL}/api/auth/verify`, { token })
        .then(response => {
          console.log('Verification response:', response.data);
          if (response.data.isValid) {
            console.log('User is logged in');
            setIsLoggedIn(true);
          } else {
            console.log('User is NOT logged in - invalid token');
            setIsLoggedIn(false);
          }
        })
        .catch((error) => {
          console.log('Verification failed with error:', error.response?.status, error.response?.data);
          // Token is invalid/expired, remove it from localStorage
          localStorage.removeItem('elmsprout_token');
          console.log('Removed invalid token from localStorage');
          setIsLoggedIn(false);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      console.log('No token found - user is NOT logged in');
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
          <Route path="/" element={<LandingPage />} />
          <Route path="/signUp" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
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