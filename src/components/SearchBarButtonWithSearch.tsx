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
        className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-primary text-white rounded-full w-13 h-13 flex items-center justify-center hover:bg-primary-hover z-10 cursor-pointer"
        onClick={onSearchClick}
      >
        {emoji}
      </button>
    </div>
  )
}

export default SearchBarButtonWithSearch;