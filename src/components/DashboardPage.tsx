import { useEffect, useState } from "react";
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

function DashboardPage() {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <div>
      <h1>Welcome, {userData?.firstName} {userData?.lastName}!</h1>
      <p>Email: {userData?.email}</p>
    </div>
  )
}

export default DashboardPage;
