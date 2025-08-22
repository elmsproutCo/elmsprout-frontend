import ProviderCard from "./components/ProviderCard";
import SearchBar from "./components/SearchBar";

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
        <div className="mb-4"/>
        <div className="max-w-4xl mx-auto">
          <SearchBar 
            button1Text="where"
            button2Text="what"
            button3Text="when"
            searchEmoji="⌕"
            button1Function={() => console.log("where clicked!")}
            button2Function={() => console.log("what clicked!")}
            button3Function={() => console.log("when clicked!")}
            searchButtonFunction={() => console.log("search clicked!")}
          />
        </div>
    </>
  )
}

export default App;