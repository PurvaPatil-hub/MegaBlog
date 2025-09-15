import React from "react";
import { Container } from "../components";

function Home() {
  return (
    <div className="w-full   py-16 mt-16 bg-gradient-to-r">
      <Container>
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Welcome to <span className="text-purple-700">Spiritual Blog</span> 🚀
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-lg md:text-xl ">
            Login to read inspiring posts and connect with spirituality ✨
          </h2>
          
          
        </div>
      </Container>
    </div>
  );
}

export default Home;
