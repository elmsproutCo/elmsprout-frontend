import TextInput from "./TextInput";

interface LoginCardProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  onLogin: () => void;
  errorMessage?: string;
}

function LoginCard({
  email,
  setEmail,
  password,
  setPassword,
  onLogin,
  errorMessage,
}: Readonly<LoginCardProps>) {
  return (
    <div className="flex flex-col items-center text-center gap-4 max-w-sm w-full self-start">
      <p className="font-bold text-xl">Log in to your Account</p>
      <p className="text-neutral-500 text-sm pb-4">
        Welcome back! Please enter your details.
      </p>

      <div className="flex flex-col w-full">
        <p className="text-left">Email</p>
        <TextInput text="Enter your email address" value={email} onChange={setEmail} />
      </div>

      <div className="flex flex-col w-full">
        <p className="text-left">Password</p>
        <TextInput text="Enter your password" value={password} onChange={setPassword} type="password" />
      </div>

      <button
        className="bg-primary text-white hover:bg-primary-hover rounded-md w-full py-3 font-bold cursor-pointer"
        onClick={onLogin}
      >
        Login
      </button>

      {errorMessage && (
        <p className="text-error text-sm max-w-full break-words">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default LoginCard;