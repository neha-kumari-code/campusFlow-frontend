import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { Routes, Route, Navigate } from "react-router-dom";
import { Dashboard } from "./pages/student/Dashboard";
import { Layout } from "./pages/student/Layout";
import { GoogleLogin } from "./pages/user/login";
import { CompleteProfile } from "./pages/student/completeProfile";
import { ReportIssue } from "./pages/student/reportIssue";
import { Issue } from "./pages/student/issue";
import { MyIssues } from "./pages/student/myIssue";
import { AllIssues } from "./pages/student/allIssues";
function App() {
  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        {/* Public route */}
        <Route path="/auth" element={<GoogleLogin />} />

        {/* Student routes */}
        <Route path="/student" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="complete-profile" element={<CompleteProfile />} />
          <Route path="report-issue" element={<ReportIssue />} />
          {/* <Route path="my-issues" element={<MyIssues />} /> */}
          {/* <Route path="notifications" element={<Notifications />} /> */}
          {/* <Route path="profile" element={<Profile />} /> */}
        </Route>

        {/* Issue routes with Student Layout */}
        <Route element={<Layout />}>
          <Route path="/issue/:issueId" element={<Issue />} />
          <Route path="/my-issues" element={<MyIssues />} />
          <Route path="/all-issues" element={<AllIssues />} />
        </Route>
        {/* Staff routes */}
        {/* <Route path="/staff/dashboard" element={<StaffDashboard />} /> */}

        {/* Admin routes */}
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}

        {/* Worker routes */}
        {/* <Route path="/worker/dashboard" element={<WorkerDashboard />} /> */}

        {/* Default route */}
        <Route path="/" element={<Navigate to="/auth" replace />} />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </>
  );
}

export default App;
