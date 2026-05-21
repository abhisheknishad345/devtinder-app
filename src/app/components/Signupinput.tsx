
type Signup = {
    type:string;
    placeholder:string
}



const Signupinput = ({type,placeholder}:Signup) => {
  return (

    <input
    type={type}
    placeholder={placeholder}
    className="w-full p-3 mb-4 rounded-lg bg-gray-800"
    />
    
  )
}

export default Signupinput