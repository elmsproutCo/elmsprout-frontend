import { useState } from "react";
import SignUpCard from "./SignUpCard";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

function SignUpPage() { 
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  function registerUser() {
    setErrorMessage(""); // reset error message
    
    const newUser = {
      email: email,
      unhashedPassword: password,
      firstName: firstName,
      lastName: lastName
    }

    axios.post(`${API_URL}/api/users/createUser`, newUser)
      .then(response => {
        console.log("User created:", response.data);
      })
      .catch(error => {
        console.log("Error creating user:", error);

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
    <>
      <div className="flex flex-col items-center gap-10 py-10">
        <p className="font-bold">Sign up / Sign in buttons here! (toggle)</p>
        <div className="flex justify-center py-5">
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
    </>
  );
}

export default SignUpPage;