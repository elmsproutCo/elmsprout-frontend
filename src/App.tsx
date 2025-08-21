import ProviderCard from "./components/ProviderCard"

function App() {
  return (
    <>
      <div className="p-6">
        <p className="text-green-500 text-2xl font-bold mb-8">Hello, Elmsprout!</p>
        <p className="mb-3 text-xl font-bold">Tutors</p>
        <div className="flex gap-6 mb-6">
          <ProviderCard />
          <ProviderCard />
          <ProviderCard />
          <ProviderCard />
        </div>
        <p className="mb-3 text-xl font-bold">Trainers</p>
        <div className="flex gap-6">
          <ProviderCard />
          <ProviderCard />
          <ProviderCard />
          <ProviderCard />
        </div>
      </div>
    </>
  )
}

export default App;
