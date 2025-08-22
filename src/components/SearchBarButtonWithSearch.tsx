import SearchBarButton from "./SearchBarButton"

interface SearchBarButtonWithSearchProps {
  text: string,
  emoji: string,
  onTextClick: () => void,
  onSearchClick: () => void,
}

function SearchBarButtonWithSearch({ text, emoji, onTextClick, onSearchClick }: SearchBarButtonWithSearchProps) {
  return (
    <div className="flex-1 relative">  
      <SearchBarButton text={text} onTextClick={onTextClick} />
      <button
        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-red-500 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-red-600 z-10"
        onClick={onSearchClick}
      >
        {emoji}
      </button>
    </div>
  )
}

export default SearchBarButtonWithSearch;