import React, { useState } from "react";

const Login = () => {
  const [loginValue, setLoginValue] = useState("");
  console.log(loginValue);

  return (
    <div className="w-full h-screen bg-blue-400 flex flex-col justify-center items-center gap-[20px]">
      <div className="w-[40%] h-[55%] bg-white flex flex-col items-center justify-around rounded-[8px] shadow-lg p-8">
        <h2 className="text-[30px] font-medium text-blue-800">Login</h2>
        <form className="w-[90%] flex flex-col items-center gap-6">
          <div className="w-full">
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 sr-only"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              value={loginValue}
              onChange={(e) => setLoginValue(e.target.value)}
              placeholder="Username"
              className="w-full h-[50px] border-2 border-gray-300 rounded-[8px] px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="w-full">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 sr-only"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              className="w-full h-[50px] border-2 border-gray-300 rounded-[8px] px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className=" text-end">
              <a href="#" className="text-sm text-blue-600 cursor-pointer">
                Forgot Password?
              </a>
            </div>
          </div>
          <button
            type="submit"
            className="w-full h-[50px] bg-blue-400 text-white font-semibold rounded-[8px] transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Sign In
          </button>
          <h4>
            Don't have an account?{" "}
            <span className="text-blue-400 font-bold cursor-pointer">
              Signup
            </span>
          </h4>
        </form>
      </div>
    </div>
  );
};

export default Login;
