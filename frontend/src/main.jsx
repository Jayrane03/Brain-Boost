import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import "./Styles/shadcn.css";
import "./Styles/layout.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#13181f",
          color: "#f8fafc",
          border: "1px solid rgba(126, 236, 109, 0.35)",
          fontSize: "0.85rem",
        },
      }}
    />
  </>
);
