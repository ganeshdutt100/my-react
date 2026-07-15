import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UseState from "./pages/UseState";
import UseEffect from "./pages/UseEffect";
import TodoList from "./components/useState1/TodoList";
import Timer from "./components/useEffect1/Timer";
import { UseRef } from "./pages/UseRef";
import { FormComponent } from "./pages/FormComponent";
import { FormComponentWithRef } from "./pages/FormComponentWithRef";
import { CustomVideoPlayer } from "./pages/CustomVideoPlayer";
import { SpeedTypingTest } from "./pages/SpeedTypingTest";
import { Notepad } from "./pages/Notepad";
import PropsDrilling from "./pages/PropsDrilling";
import ContextData from "./pages/ContextData";
// import { Todo } from "./components/level2/Todo";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/router/Navbar";
import Home from "./components/router/Home";
import About from "./components/router/About";
import Contact from "./components/router/Contact";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        {/* Ab aapka Navbar har page par automatically dikhega */}
        <Navbar />

        {/* URL badalne par sirf niche ka content badlega */}
        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* 404 Page (Optional) */}
            <Route path="*" element={<h2>404 - Page Not Found 😢</h2>} />
          </Routes>
        </div>
      </BrowserRouter>
      {/* <UseState /> */}
      {/* <UseEffect /> */}
      {/* <TodoList /> */}
      {/* <Todo /> */}
      {/* <Timer /> */}
      {/* <UseRef /> */}
      {/* <FormComponent /> */}
      {/* <FormComponentWithRef /> */}
      {/* <CustomVideoPlayer /> */}
      {/* <SpeedTypingTest /> */}
      {/* <Notepad /> */}
      {/* <PropsDrilling /> */}
      {/* <ContextData /> */}
    </>
  );
}

export default App;
