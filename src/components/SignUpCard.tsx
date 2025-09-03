import TextInput from "./TextInput";

interface SignUpCardProps {
  firstName: string;
  setFirstName: (value: string) => void;
  lastName: string;
  setLastName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  onRegister: () => void;
}

function SignUpCard({ 
  firstName, setFirstName,
  lastName, setLastName,
  email, setEmail,
  password, setPassword,
  onRegister
}: SignUpCardProps) {
  return (
    <>
      <div className="flex flex-col items-center text-center gap-2">
        <p className="font-bold text-xl">Sign up for an Account</p>
        <p className="text-gray-500 text-sm">Let's get you set up so you can start using Elmsprout!</p>
        <div className="flex flex-row gap-2">
          <TextInput text="first name" value={firstName} onChange={setFirstName}/>
          <TextInput text="last name" value={lastName} onChange={setLastName}/>
        </div>
        <TextInput text="email" value={email} onChange={setEmail}/>
        <TextInput text="password" value={password} onChange={setPassword}/>
      
       <button
          className="bg-green-700 hover:bg-green-600 rounded-md w-full py-3 font-bold cursor-pointer"
          onClick={onRegister}
        >
          Sign Up
        </button>
      
      </div>
    </>
  )
}

export default SignUpCard;