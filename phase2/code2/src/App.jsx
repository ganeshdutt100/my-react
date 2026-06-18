import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UseState from "./pages/UseState";
import UseEffect from "./pages/UseEffect";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <UseState /> */}
      <UseEffect />
    </>
  );
}

export default App;
