import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./index.css";

// cache-bust v2
console.debug("Sirli Archa MiniApp v2");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
