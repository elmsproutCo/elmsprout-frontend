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
      <div className="flex flex-col items-center text-center gap-4">
        <p className="font-bold text-xl">Sign up for an Account</p>
        <p className="text-gray-500 text-sm pb-4">Let's get you set up so you can start using Elmsprout!</p>
        
        <div className="flex flex-row gap-2">
          <div className="flex flex-col">
            <p className="text-left">First Name</p>
            <TextInput text="Your first name" value={firstName} onChange={setFirstName}/>
          </div>
          <div className="flex flex-col">
            <p className="text-left">Last Name</p>
          <TextInput text="Your last name" value={lastName} onChange={setLastName}/>
          </div>
        </div>

        <div className="flex flex-col w-full">
          <p className="text-left">Email</p>
          <TextInput text="Enter your email address" value={email} onChange={setEmail}/>
        </div>
        
        <div className="flex flex-col w-full">
          <p className="text-left">Password</p>
          <TextInput text="Enter a strong password" value={password} onChange={setPassword}/>
        </div>
      
        <p className="text-gray-600 text-sm">I accept Elmsprout's Terms and Conditions (link)</p>

       <button
          className="bg-green-700 text-white hover:bg-green-600 rounded-md w-full py-3 font-bold cursor-pointer"
          onClick={onRegister}
        >
          Sign Up
        </button>

        <p>Or sign up using google or apple... (link)</p>

      </div>
    </>
  )
}

export default SignUpCard;