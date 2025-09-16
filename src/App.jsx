import React from "react";
import { RouterProvider } from "react-router-dom";
import Router from "./routes/Router";
import AppProvider from "./utils/AppProvider";

const App = () => {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
};

export default App;
