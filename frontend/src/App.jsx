import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import GenerateChart from "./pages/GenerateChart";
import MyCharts from "./pages/MyCharts";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register"; // ← import Register page
import { setTokenFromStorage, setInitialized } from "./features/authSlice";
import ContactUs from "./pages/ContactUs";

export default function App() {
  const dispatch = useDispatch();
  const { token, initialized } = useSelector((state) => state.auth);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    const storedRole = localStorage.getItem("role");

    if (storedToken && storedUser) {
      dispatch(setTokenFromStorage({
        token: storedToken,
        user: JSON.parse(storedUser),
        role: storedRole,
      }));
    } else {
      dispatch(setInitialized());
    }
  }, [dispatch]);

  if (!initialized) return <p className="text-white">Loading...</p>;

  return (
    <Router>
      <div className="flex h-screen font-sans text-gray-300 bg-gray-900">
        {token && <Sidebar />}
        <main className="flex-1 p-6 overflow-y-auto">
          <Routes>
            {/* Homepage → Login if not logged in */}
            <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />

            {/* Register Route */}
            <Route path="/register" element={token ? <Navigate to="/dashboard" /> : <Register />} />

            <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />
            <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login />} />
            <Route path="/register" element={token ? <Navigate to="/dashboard" /> : <Register />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
            <Route path="/mycharts" element={token ? <MyCharts /> : <Navigate to="/" />} />
            <Route path="/settings" element={token ? <Settings /> : <Navigate to="/" />} />
            <Route path="/contact" element={token ? <ContactUs /> : <Navigate to="/" />} />

            <Route path="/generate" element={token ? <GenerateChart /> : <Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
