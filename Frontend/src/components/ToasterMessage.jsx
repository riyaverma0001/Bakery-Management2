// src/components/ToastProvider.jsx
import { Toaster } from "react-hot-toast";

export const ToasterMessage = () => {
  return (
    <Toaster
      position="top-center"
      reverseOrder={false}
      toastOptions={{
        duration: 3000,
        style: {
          background: "#333",
          color: "#fff",
        },
        success: {
          style: { background: "green", color: "#fff" },
        },
        error: {
          style: { background: "red", color: "#fff" },
        },
        
      }}
    />
  );
}