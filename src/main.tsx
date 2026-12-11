import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import "./index.css";
import "./i18n/index.js";
import App from "./App.js";
import { ThemeProvider } from "@mui/material";
import theme from "./theme";

const queryClient = new QueryClient();


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App  />
      </BrowserRouter>
      <ReactQueryDevtools/>
    </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
);