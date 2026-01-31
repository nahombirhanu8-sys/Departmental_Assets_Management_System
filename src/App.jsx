import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import api from "./api/api";
import Layout from "./components/Layout";
import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import Assets from "./pages/Admin/Assets/Assets";
// Departments view is now shown under Faculty hierarchy
import Staff from "./pages/Admin/Staff/Staff";
import UserManagement from "./pages/Admin/Users/UserManagement";
import BorrowingLogs from "./pages/Admin/BorrowingLogs/BorrowingLogs";
import Faculty from "./pages/Admin/BDU/BDU";
import Unit from "./pages/Admin/BDU/Unit";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import StudentLayout from "./components/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard/StudentDashboard";
import StudentRequest from "./pages/student/StudentRequest/StudentRequest";
import StudentLogs from "./pages/student/StudentLogs/StudentLogs";
import StudentProfile from "./pages/student/StudentProfile/StudentProfile";
import CourseMaterials from "./pages/student/CourseMaterials/CourseMaterials";
import Announcements from "./pages/student/Announcements/Announcements";
import FacultyLayout from "./components/FacultyLayout";
import FacultyDashboard from "./pages/faculty/Dashboard";
import Approvals from "./pages/faculty/Approvals";
import RequestNewAsset from "./pages/faculty/RequestNewAsset";
import ReportDamage from "./pages/faculty/ReportDamage";
import FacultyProfile from "./pages/faculty/Profile";
import TrackingPage from "./pages/Tracking/TrackingPage";
import StorePage from "./pages/Store/StorePage";

function App() {
  useEffect(() => {
    // Initialize API service
    api.init();
  }, []);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/track" element={<TrackingPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Layout />}>
            <Route index element={<Dashboard />} />
            {/* Admin has their own full asset management view, but could also use StorePage if desired */}
            <Route path="assets" element={<Assets />} />
            {/* BDU nested routes: /admin/bdu/bit/faculty */}
            <Route path="bdu" element={<Outlet />}>
              <Route path="bit" element={<Outlet />}>
                {/* Faculty is a child route under BIT */}
                <Route path="faculty" element={<Faculty />} />
              </Route>
              {/* other BDU units (selam, peda, ybab, zenzelima, sebatAmit) */}
              <Route path=":unit" element={<Unit />} />
            </Route>
            <Route path="borrowing-logs" element={<BorrowingLogs />} />
            <Route path="staff" element={<Staff />} />
            <Route path="users" element={<UserManagement />} />
          </Route>

          {/* Student Routes */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="request" element={<StudentRequest />} />
            <Route path="logs" element={<StudentLogs />} />
            {/* Replacing legacy StudentAssets with Unified StorePage */}
            <Route path="assets" element={<StorePage />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="courses" element={<CourseMaterials />} />
            <Route path="announcements" element={<Announcements />} />
          </Route>

          {/* Faculty Head Routes */}
          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<FacultyDashboard />} />
            {/* Replacing legacy Assets with Unified StorePage */}
            <Route path="assets" element={<StorePage />} />
            <Route path="approvals" element={<Approvals />} />
            <Route path="request" element={<RequestNewAsset />} />
            <Route path="report" element={<ReportDamage />} />
            <Route path="profile" element={<FacultyProfile />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
