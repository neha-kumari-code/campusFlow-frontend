import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { StudentDashboard } from "./components/studentDashboard";
import { AdminDashboard } from "./components/adminDashboard";
import { WorkerDashboard } from "./components/workerDashboard";
import { StaffDashboard } from "./components/staffDashboard";
import { GoogleLogin } from "./components/login";
function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" />

        <Routes>
          {/* Public route */}
          <Route path="/auth" element={<GoogleLogin />} />

          {/* Student routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />

          {/* Staff routes */}
          <Route path="/staff/dashboard" element={<StaffDashboard />} />

          {/* Admin routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Worker routes */}
          <Route path="/worker/dashboard" element={<WorkerDashboard />} />

          {/* Default route */}
          <Route path="/" element={<Navigate to="/auth" replace />} />

          {/* Unknown routes */}
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
