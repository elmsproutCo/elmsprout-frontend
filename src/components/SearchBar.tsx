import SearchBarButton from "./SearchBarButton";
import SearchBarButtonWithSearch from "./SearchBarButtonWithSearch";

interface SearchBarProps {
  button1Text: string;
  button2Text: string;
  button3Text: string;
  searchEmoji: string;
  button1Function: () => void;
  button2Function: () => void;
  button3Function: () => void;
  searchButtonFunction: () => void;
}

function SearchBar({ 
  button1Text, 
  button2Text, 
  button3Text, 
  searchEmoji, 
  button1Function, 
  button2Function, 
  button3Function, 
  searchButtonFunction 
}: SearchBarProps) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-md">
        <div className="flex">
          <SearchBarButton 
            text={button1Text} 
            onTextClick={button1Function} 
          />
          <SearchBarButton 
            text={button2Text} 
            onTextClick={button2Function} 
          />
          <SearchBarButtonWithSearch 
            text={button3Text} 
            emoji={searchEmoji} 
            onTextClick={button3Function} 
            onSearchClick={searchButtonFunction} 
          />
        </div>
      </div>
    </>
  );
}

export default SearchBar;