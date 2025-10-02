import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Store } from "./app/Store.jsx";
import { Provider } from "react-redux";

import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";

createRoot(document.getElementById("root")).render(
  <MantineProvider>
    <Provider store={Store}>
      <App />
    </Provider>
  </MantineProvider>
);
