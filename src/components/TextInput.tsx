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
        className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-1 focus:ring-primary-ring focus:border-primary-ring"
        type={type} 
        placeholder={text}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>  
  );
}

export default TextInput;