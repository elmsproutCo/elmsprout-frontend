import TextInput from "./TextInput";

interface LoginCardProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
}

function LoginCard({ 
  email, setEmail,
  password, setPassword,
}: LoginCardProps) {
  return (
    <>
      <TextInput text="Your email" value={email} onChange={setEmail}/>
      <TextInput text="Your password" value={password} onChange={setPassword}/>
    </>
  )
}

export default LoginCard; 