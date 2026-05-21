
"use client";
import { useState } from "react";
import Signupinput from "../components/Signupinput";


const SignupPage = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);


  return (
    <div className="flex justify-center items-center h-screen">
      <div className="border border-gray-700 p-8 rounded-2xl w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Signup
        </h1>

        <Signupinput
        type="text"
        placeholder="Enter first name"
        />

         <Signupinput
        type="text"
        placeholder="Enter last name"
        />

        <Signupinput
          type="email"
          placeholder="Enter email"
          
        />

        <Signupinput
          type={showPassword?"text":"password"}
          placeholder="Enter password"
          
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword(!showPassword)
          }
          className="absolute right-3 top-3 border border-white px-2 cursor-pointer"
        >
          {showPassword ? "Hide" : "Show"}
        </button>

        <button className="w-full bg-green-500 p-3 rounded-lg">
          Signup
        </button>
      </div>
    </div>
  );
};

export default SignupPage;