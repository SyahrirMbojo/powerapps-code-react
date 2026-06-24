import { Suspense } from "react";
import "./App.css";
import Router from "./router";
import { BrowserRouter } from "react-router-dom";

export default function App() {
  return (
    <Suspense>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </Suspense>
  );
}
