import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  isEmailVerified: boolean;
  createdAt: string;
}

interface ProviderStatus {
  id: string;
  isApproved: boolean;
  isSuspended: boolean;
}

function DashboardPage({ providerStatus }: { providerStatus: ProviderStatus | null }) {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("elmsprout_token");

    axios
      .get(`${API_URL}/api/users/getUserDetails`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUserData(response.data);
      })
      .catch((error) => {
        console.error('Error fetching user:', error);
        setError('Failed to load profile');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="min-h-screen p-8">
      <div className="w-full mb-6">
        <button
          className="text-primary hover:text-link-hover font-semibold cursor-pointer"
          onClick={() => navigate('/')}
        >
          ← Back to home
        </button>
      </div>
      <h1 className="text-2xl font-bold mb-4">Welcome, {userData?.firstName} {userData?.lastName}!</h1>
      <p className="text-neutral-600 mb-6">Email: {userData?.email}</p>

      {providerStatus && (
        <div className="mb-6">
          {providerStatus.isSuspended ? (
            <div className="bg-error-light border-l-4 border-error-border text-error-dark p-4 rounded">
              <p className="font-bold">Provider Account Suspended</p>
              <p className="text-sm">Your provider account has been suspended. Please contact support for more information.</p>
            </div>
          ) : providerStatus.isApproved ? (
            <div className="bg-success-light border-l-4 border-success-border text-success p-4 mb-4">
              <p className="font-bold">You're a provider!</p>
              <p className="text-sm">You can now create service listings and start accepting bookings.</p>
            </div>
          ) : (
            <div className="bg-warning-light border-l-4 border-warning-border text-warning p-4 mb-4" role="alert">
              <p className="font-bold">Provider Application Pending</p>
              <p className="text-sm">We're reviewing your application and will get back to you soon!</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DashboardPage;
