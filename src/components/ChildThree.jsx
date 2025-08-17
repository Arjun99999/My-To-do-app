import React from "react";
import { useContext } from "react";
import { NameContext } from "../App";
import { ThemeContext } from "../context/ThemeContext";

export default function ChildThree() {
  const name = useContext(NameContext);
  const {theme} = useContext(ThemeContext);

  return (
    <div className={`${theme=="dark"?"bg-black text-white":"bg-white text-black"}`}>Children Three, I am getting the name from context
      
    </div>
  );
}