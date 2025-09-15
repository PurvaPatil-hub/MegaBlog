import React from "react";
import { Container } from "../components";

function Login() {
  return (
     <div className="w-full min-h-screen flex items-center justify-center 
                bg-gradient-radial from-purple-100 via-pink-50 to-indigo-100 py-12">

      <Container>
        <div className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-200">
          {/* Heading */}
          <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
            Welcome Back 👋 <br /> Please Login
          </h1>

          {/* Login form section */}
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                placeholder="Enter your password"
              />
            </div>

            {/* Login button */}
 <button
  type="submit"
  className="w-full py-2 px-4 rounded-xl font-semibold text-white 
             bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500
             hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500
             transform hover:scale-105 hover:shadow-lg
             transition-all duration-300 ease-in-out"
>
  Login 🚀
</button>


          </form>

          {/* Extra links */}
          <p className="text-center text-gray-600 mt-6">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="text-purple-600 font-medium hover:underline "
            >
              Sign up
            </a>
          </p>
        </div>
      </Container>
    </div>
  );
}

export default Login;
