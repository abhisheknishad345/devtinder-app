
"use client";

import { useState } from "react";
import Input from "../components/Input";

const LoginPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleLogin = () => {
    console.log(email);
    console.log(password);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="border border-gray-700 p-8 rounded-2xl w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

    {/* Input is reusable components  */}
        <Input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

        <button
          onClick={handleLogin}

          className="w-full bg-blue-500 p-3 rounded-lg"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginPage;