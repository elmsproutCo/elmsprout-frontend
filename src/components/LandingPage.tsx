import SignUp from "./SignUp"

function LandingPage() {
    return (
    <>
      <div className="flex flex-col bg-gray-100">
        <div className="flex flex-row justify-between">
          <div className="h-10 w-10 bg-black rounded-full mx-3 mt-3">
            <p className="text-white">Logo</p>
          </div>
          <div className="flex flex-row gap-5 mt-3">
            <p className="mt-2 font-bold">Become a provider (not working)</p>
            <SignUp />
          </div>
        </div>
        <div>
        </div>
      </div> 
    </>
    )
}

export default LandingPage; 