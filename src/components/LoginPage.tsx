import { useState } from 'react';
import LoginCard from "./LoginCard";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <>
      <LoginCard 
        email={email} 
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />
    </>
  )
}

export default LoginPage;