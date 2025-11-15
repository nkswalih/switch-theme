import React, { useState } from "react";

export default function Theme(){

  const [dark,setDark] = useState(false);

  return (
    <div style={{
      backgroundColor: dark ? "black" : "white",
      color: dark ? "white" : "black",
      height: "100vh",
      display: "flex",
      jsutifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
    }}>
      <h1>{ dark ? "DarkMode" :  "WhiteMode" }</h1>
      <button onClick={ () => setDark( !dark ) }>{ dark ? "white" : "black"}</button>
    </div>

  )

}