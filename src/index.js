import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { store } from "./Components/rtk/store";
import { Provider } from "react-redux";

import "./index.css";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>,
);
