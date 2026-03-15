import React, { useState } from "react";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

function App() {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="flex flex-col p-4 items-center w-full justify-center h-screen">
      {toggle ? (
        <Login setToggle={setToggle} toggle={toggle} />
      ) : (
        <Register setToggle={setToggle} toggle={toggle} />
      )}
    </div>
  );
}

export default App;
