import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Scroll reveals are only hidden once JS is running, so content is never invisible without it.
document.documentElement.classList.add("js-reveal");

createRoot(document.getElementById("root")!).render(<App />);
