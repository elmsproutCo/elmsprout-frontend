import TextInput from "./TextInput";
import { useState } from "react";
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
      <div className="flex flex-col gap-4">
        <p className="font-bold">Sign Up Page</p>
        <div className="mb-6" />
        <TextInput text="first name" value={firstName} onChange={setFirstName} />
        <TextInput text="last name" value={lastName} onChange={setLastName} />
        <TextInput text="email" value={email} onChange={setEmail} />
        <TextInput text="password" value={password} onChange={setPassword} />
        <button
          className="bg-green-700 hover:bg-green-600 rounded-full px-3 py-3 font-bold"
          onClick={() => registerUser()}
        >
          Register
        </button>
      </div>
    </>
  );
}

export default SignUpPage;