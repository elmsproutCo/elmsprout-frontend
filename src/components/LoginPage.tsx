import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginCard from "./LoginCard";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage] = useState('');
  const navigate = useNavigate();

  function handleLogin() {
    // TODO: implement login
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