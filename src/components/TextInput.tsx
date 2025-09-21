interface TextInputProp {
  text: string,
  value: string,
  onChange: (value: string) => void;
  type?: string; 
}

function TextInput({ text, value, onChange, type = "text" } : TextInputProp) {
  return (
    <>
      <input
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500"
        type={type} 
        placeholder={text}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>  
  );
}

export default TextInput;