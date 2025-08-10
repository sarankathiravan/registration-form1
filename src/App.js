import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FormProvider } from "./context/FormContext";
import Register from "./pages/Register";
import Success from "./pages/Success";

export default function App() {
  return (
    <FormProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </Router>
    </FormProvider>
  );
}
