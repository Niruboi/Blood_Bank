import { useLayoutEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Stock from "./pages/Stock";
import Donors from "./pages/Donors";
import Donate from "./pages/Donate";
import RequestBlood from "./pages/RequestBlood";
import UpdateStock from "./pages/UpdateStock";
import Donations from "./pages/Donations";
import Requests from "./pages/Requests";
import DonorProfile from "./pages/DonorProfile";
import Navbar from "./components/Navbar";
import MyRequests from "./pages/MyRequests";
import EditProfile from "./pages/EditProfile";
import MyDonations from "./pages/MyDonations";
import History from "./pages/History";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/stock" element={<ProtectedRoute><Stock /></ProtectedRoute>} />
        <Route path="/donors" element={<ProtectedRoute allowedRoles={["user", "hospital", "organization"]}><Donors /></ProtectedRoute>} />
        <Route path="/donate" element={<ProtectedRoute allowedRoles={["donor"]}><Donate /></ProtectedRoute>} />
        <Route path="/request" element={<ProtectedRoute allowedRoles={["user", "hospital"]}><RequestBlood /></ProtectedRoute>} />
        <Route path="/update-stock" element={<ProtectedRoute allowedRoles={["organization"]}><UpdateStock /></ProtectedRoute>} />
        <Route path="/donations" element={<ProtectedRoute allowedRoles={["organization"]}><Donations /></ProtectedRoute>} />
        <Route path="/requests" element={<ProtectedRoute allowedRoles={["organization"]}><Requests /></ProtectedRoute>} />
        <Route path="/donor-profile" element={<ProtectedRoute allowedRoles={["donor"]}><DonorProfile /></ProtectedRoute>} />
        <Route path="/my-requests" element={<ProtectedRoute allowedRoles={["user", "hospital"]}><MyRequests /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
        <Route path="/my-donations" element={<ProtectedRoute allowedRoles={["donor"]}><MyDonations /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute allowedRoles={["organization"]}><History /></ProtectedRoute>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;