import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/academic.scss";
import App from "./AppAcademic.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
