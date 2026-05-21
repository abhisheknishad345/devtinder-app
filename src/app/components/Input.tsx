
type InputProps = {
  type: string;
  placeholder: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
};

const Input = ({
  type,
  placeholder,
  value,
  onChange,
}: InputProps) => {
    
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full p-3 mb-4 rounded-lg bg-gray-800"
    />
  );
};

export default Input;