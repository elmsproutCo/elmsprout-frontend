import ProviderCard from "./components/ProviderCard"

function App() {
  return (
    <>
      <p className="text-green-500 text-2xl font-bold mb-8">Hello, Elmsprout!</p>
        <ProviderCard 
          name="Reece Hutchison" 
          rate="30" 
          service="Tutor"
          title="Computer Science"
          imageUrl="./../public/headshot.png"
        />
    </>
  )
}

export default App;
