import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Soil from "./Soil";
import LoginForm from "./login";




const Pages = () => {
  return (
    <Router>
      <Routes>

        <Route
          path="/"
          element={  <LoginForm />  }
        />
        <Route path="/Soil" element={<Soil />} />
      </Routes>
    </Router>
  );
};

export default Pages;
