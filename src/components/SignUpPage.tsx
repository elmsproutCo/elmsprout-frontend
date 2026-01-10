import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SignUpCard from "./SignUpCard";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function SignUpPage() { 
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  function registerUser() {
    setErrorMessage(""); // reset error message
    
    const newUser = {
      email: email,
      unhashedPassword: password,
      firstName: firstName,
      lastName: lastName
    }

    axios.post(`${API_URL}/api/users/createUser`, newUser)
      .then(() => {
        // User created successfully, now log them in
        return axios.post(`${API_URL}/api/auth/login`, {
          email: email,
          password: password
        });
      })
      .then(response => {
        // Login successful, save token and redirect
        const jwt = response.data.token;
        localStorage.setItem('elmsprout_token', jwt);
        window.location.href = '/';
      })
      .catch(error => {

        let errorMessage = "Something went wrong. Please try again.";

        if (error.response?.data?.message) {

          const backendMessage = error.response.data.message;

          if (backendMessage.includes('duplicate key') || 
              backendMessage.includes('users_email_key') ||
              backendMessage.includes('already exists')) {
                errorMessage = "An account with this email already exists. Please try signing in instead.";
          } else {
            errorMessage = error.response.data.message
          }
          
        } else if (error.message === "Network Error") {
            errorMessage = "Unable to connect to server. Please try again later.";
        }
        setErrorMessage(errorMessage);
      });
  }

  return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-10 py-10">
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
          onClick={() => navigate('/login')}
        >
          Go to Login
        </button>
        <div className="flex justify-center py-5 w-full">
          <SignUpCard 
            firstName={firstName}
            setFirstName={setFirstName}
            lastName={lastName}
            setLastName={setLastName}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            onRegister={registerUser}
            errorMessage={errorMessage}
          />
        </div>
      </div>
   );
}

export default SignUpPage;