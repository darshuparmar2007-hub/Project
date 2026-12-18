
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import FinderDashboard from "./pages/FinderDashboard";
import RoomsPage from "./pages/RoomsPage";
import PGPage from "./pages/PGPage";
import HostelPage from "./pages/HostelPage";
import Seller from "./pages/Seller";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route path="/register-finder" element={<Register />} />
        <Route path="/register-seller" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/finder-dashboard" element={<FinderDashboard />} />
                
        <Route path="/rooms" element={<RoomsPage />} />
                
        <Route path="/pg" element={<PGPage />} />
                
        <Route path="/hostel" element={<HostelPage />} />

        <Route path="/seller" element={<Seller />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
