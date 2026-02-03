import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from "./components/LandingPage"
import SignUpPage from './components/SignUpPage';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import NotFoundPage from './components/NotFoundPage';
import ProviderSignUpPage from './components/ProviderSignUpPage';
import ListingDetailPage from './components/ListingDetailPage';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface ProviderStatus {
  id: string;
  isApproved: boolean;
  isSuspended: boolean;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [providerStatus, setProviderStatus] = useState<ProviderStatus | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('elmsprout_token');
    if (token) {
      axios.post(`${API_URL}/api/auth/verify`, { token })
        .then(response => {
          if (response.data.isValid) {
            setIsLoggedIn(true);
            // Fetch provider status after successful auth (404 is ok - means no provider record)
            return axios.get(`${API_URL}/api/providers/status`, {
              headers: { Authorization: `Bearer ${token}` }
            }).catch(error => {
              // 404 is expected if user is not a provider
              if (error.response?.status === 404) {
                return null;
              }
              throw error;
            });
          } else {
            setIsLoggedIn(false);
            return null;
          }
        })
        .then(response => {
          if (response?.data) {
            setProviderStatus(response.data);
          }
        })
        .catch(() => {
          localStorage.removeItem('elmsprout_token');
          setIsLoggedIn(false);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoggedIn(false);
      setIsLoading(false);
    }
  }, [])
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-lg text-neutral-600">Verifying authentication...</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<LandingPage isLoggedIn={isLoggedIn} providerStatus={providerStatus} />} />
          <Route path="/signUp" element={isLoggedIn ? <Navigate to="/dashboard" /> : <SignUpPage />} />
          <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <DashboardPage providerStatus={providerStatus} /> : <Navigate to="/login" />}
          />
          <Route path="/providerSignUp" element={isLoggedIn ? (providerStatus ? <Navigate to="/dashboard" /> : <ProviderSignUpPage />) : <Navigate to="/signUp" />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App;