import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginCard from "./LoginCard";
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  function handleLogin() {
    setErrorMessage("");

    axios.post(`${API_URL}/api/auth/login`, {
      email: email,
      password: password
    })
      .then(response => {
        const jwt = response.data.token;
        console.log("JWT:", jwt);
        
        // Save to local storage
        localStorage.setItem('elmsprout_token', jwt);
        
        // Redirect to dashboard or home
        navigate('/LandingPage');
      })
      .catch(error => {
        console.log("Error logging in:", error);
        let errorMsg = "Something went wrong. Please try again.";

        if (error.response?.data?.message) {
          errorMsg = error.response.data.message;
        } else if (error.message === "Network Error") {
          errorMsg = "Unable to connect to server. Please try again later.";
        }
        setErrorMessage(errorMsg);
      });
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start gap-10 pt-20 pb-10">
      <div className="w-full px-4 flex justify-start">
        <button
          className="text-green-700 hover:text-blue-500 font-semibold cursor-pointer"
          onClick={() => navigate('/')}
        >
          ← Back to home
        </button>
      </div>
      <button
        className="font-bold text-green-700 hover:text-blue-500 cursor-pointer"
        onClick={() => navigate('/signUp')}
      >
        Go to Sign Up 
      </button>
      <div className="flex justify-center py-5 w-full">
        <LoginCard 
          email={email} 
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          onLogin={handleLogin}
          errorMessage={errorMessage}
        />
      </div>
    </div>
  );
}

export default LoginPage;