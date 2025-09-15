import React from "react";
import logo from "/blog.png"; 

function Logo({ width = "100px" }) {
  return <img src={logo} alt="App Logo" style={{ width }} />;
}

export default Logo;
