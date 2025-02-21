import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Layout } from "./layouts/Layout";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./hooks/useCartProvider";
import { MainLayoutProvider } from "./hooks/useMainLayoutProvider";
import "./index.css";

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <BrowserRouter>
      <CartProvider>
        <MainLayoutProvider>
          <Layout>
            <App />
          </Layout>
        </MainLayoutProvider>
      </CartProvider>
    </BrowserRouter>
  );
} else {
  console.error("Root element not found");
}
