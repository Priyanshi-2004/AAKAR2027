import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import "./styles/global.css";
import "./styles/animations.css";

function Root() {
  const [introDone, setIntroDone] = useState(false);
  return (
    <>
      <App start={introDone} />
      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
