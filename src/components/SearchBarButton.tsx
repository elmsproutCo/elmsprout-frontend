interface SearchBarButtonProps {
  text: string,
  onTextClick: () => void,
}

function SearchBarButton({ text, onTextClick }: SearchBarButtonProps) {
  return (
    <>
      <button
        onClick={onTextClick}
        className="w-full flex-1 px-3 py-10 text-left hover:bg-neutral-100 cursor-pointer"
      >
        {text}
      </button>
    </>
  )
}

export default SearchBarButton; 