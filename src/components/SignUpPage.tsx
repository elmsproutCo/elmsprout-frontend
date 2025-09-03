import { useState } from "react";
import SignUpCard from "./SignUpCard";
import axios from "axios";

function SignUpPage() { 
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function registerUser() {
    const newUser = {
      email: email,
      passwordHash: password,
      firstName: firstName,
      lastName: lastName
    }

    axios.post("http://localhost:8080/api/users/createUser", newUser)
      .then(response => {
        console.log("User created:", response.data);
      })
      .catch(error => {
        console.log("Error creating user:", error);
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
          />
        </div>
      </div>
    </>
  );
}

export default SignUpPage;