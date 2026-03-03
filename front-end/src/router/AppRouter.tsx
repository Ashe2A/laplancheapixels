import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../assets/MainLayout";

import Home from "../pages/Home";
/*import Login from "../pages/Login";
import Register from "../pages/Register";
import Gallery from "../pages/Gallery";
import Post from "../pages/Post";
import Upload from "../pages/Upload";
import Recommend from "../pages/Recommend";
import DashboardUser from "../pages/DashboardUser";
import DashboardAdmin from "../pages/DashboardAdmin";
import DashboardMod from "../pages/DashboardMod";*/

export default function AppRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
