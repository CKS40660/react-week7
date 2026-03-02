import "./App.css";
import { RouterProvider } from "react-router";
import { router } from "./router";
import MessageToast from "./components/messageToast";

// 定義參數
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function App() {
  return (
    <>
      <MessageToast />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
