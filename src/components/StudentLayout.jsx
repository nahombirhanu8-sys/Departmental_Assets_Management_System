import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  Box,
  User,
  LogOut,
  Menu,
  BookOpen,
  Bell,
  X,
} from "lucide-react";

const StudentSidebarItem = ({ to, icon, label, isActive, onClick, isSidebarOpen }) => {
  const Icon = icon;
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={isActive
        ? "flex items-center px-4 py-3 text-white bg-primary-800 border-r-4 border-secondary transition-all duration-200"
        : "flex items-center px-4 py-3 text-primary-200 hover:bg-primary-800 hover:text-white transition-all duration-200"
      }
      title={!isSidebarOpen ? label : ""}
    >
      <Icon size={20} className={isSidebarOpen ? "mr-3" : "mx-auto"} />
      {isSidebarOpen && <span className="font-medium text-sm tracking-wide transition-opacity duration-300">{label}</span>}
    </NavLink>
  );
};

/* ---------------- Profile Panel ---------------- */
const ProfilePanel = ({ isOpen, onClose }) => {
  const stored =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("userInfo") || "{}")
      : {};
  const [name, setName] = useState(stored.name || "");
  const [id, setId] = useState(stored.id || "");
  const [role, setRole] = useState(stored.role || "");
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    const updated = { id, name, role };
    try {
      localStorage.setItem("userInfo", JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save user data:", error);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(stored.name || "");
    setId(stored.id || "");
    setRole(stored.role || "");
    setIsEditing(false);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 z-40 backdrop-blur-sm" onClick={onClose}></div>
      )}

      {/* Panel */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-primary-50">
          <h3 className="flex items-center text-lg font-semibold text-primary-900">
            <User size={20} className="mr-2 text-primary-600" />
            Profile
          </h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white text-gray-500 hover:text-primary-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Name</label>
            {isEditing ? (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            ) : (
              <div className="text-gray-900 font-medium py-2">{name || "Not set"}</div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">User ID</label>
            {isEditing ? (
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            ) : (
              <div className="text-gray-900 font-medium py-2">{id || "Not set"}</div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Role</label>
            {isEditing ? (
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            ) : (
              <div className="text-gray-900 font-medium py-2">{role || "Not set"}</div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
          {isEditing ? (
            <>
              <button onClick={handleSave} className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors font-medium">
                Save
              </button>
              <button onClick={handleCancel} className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors font-medium">
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)} className="w-full px-4 py-2 bg-white text-primary-700 border border-primary-200 rounded-md hover:bg-primary-50 hover:border-primary-300 transition-all font-medium">
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </>
  );
};

const StudentLayout = () => {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("/student");

  const stored =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("userInfo") || "{}")
      : {};
  const initials = stored.name
    ? stored.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "SU";

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside
        className={`bg-primary-900 transition-all duration-300 ease-in-out flex flex-col shadow-xl z-20 ${isSidebarOpen ? "w-64" : "w-20"
          }`}
      >
        <div className="h-16 flex items-center justify-center bg-primary-950 shadow-sm border-b border-primary-800">
          {isSidebarOpen ? (
            <h1 className="text-xl font-bold text-white tracking-wider truncate px-2">Student</h1>
          ) : (
            <div className="bg-white text-primary-900 rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">S</div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-primary-800 scrollbar-track-transparent">
          <StudentSidebarItem
            to="/student"
            icon={LayoutDashboard}
            label="Dashboard"
            isActive={activeItem === "/student"}
            onClick={() => setActiveItem("/student")}
            isSidebarOpen={isSidebarOpen}
          />
          <StudentSidebarItem
            to="/student/request"
            icon={PlusCircle}
            label="Make Request"
            isActive={activeItem === "/student/request"}
            onClick={() => setActiveItem("/student/request")}
            isSidebarOpen={isSidebarOpen}
          />
          <StudentSidebarItem
            to="/student/logs"
            icon={ClipboardList}
            label="My Logs"
            isActive={activeItem === "/student/logs"}
            onClick={() => setActiveItem("/student/logs")}
            isSidebarOpen={isSidebarOpen}
          />
          <StudentSidebarItem
            to="/student/assets"
            icon={Box}
            label="Store Inventory"
            isActive={activeItem === "/student/assets"}
            onClick={() => setActiveItem("/student/assets")}
            isSidebarOpen={isSidebarOpen}
          />
          <StudentSidebarItem
            to="/student/courses"
            icon={BookOpen}
            label="Course Materials"
            isActive={activeItem === "/student/courses"}
            onClick={() => setActiveItem("/student/courses")}
            isSidebarOpen={isSidebarOpen}
          />
          <StudentSidebarItem
            to="/student/announcements"
            icon={Bell}
            label="Announcements"
            isActive={activeItem === "/student/announcements"}
            onClick={() => setActiveItem("/student/announcements")}
            isSidebarOpen={isSidebarOpen}
          />
        </nav>

        <div className="p-4 border-t border-primary-800 bg-primary-950/30">
          <button
            onClick={handleLogout}
            className={`flex items-center w-full px-2 py-2 text-primary-200 hover:text-white hover:bg-primary-800 rounded-md transition-colors ${!isSidebarOpen ? "justify-center" : "justify-start"
              }`}
            title="Sign Out"
          >
            <LogOut size={20} className={isSidebarOpen ? "mr-2" : ""} />
            {isSidebarOpen && <span className="font-medium text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-6 z-10 gap-4">
          <div className="flex items-center">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-md hover:bg-slate-100 text-slate-600 mr-4 transition-colors"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-semibold text-slate-800 tracking-tight hidden sm:block">Student Dashboard</h2>
          </div>

          <div
            className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm cursor-pointer hover:bg-primary-200 hover:text-primary-800 transition-colors shadow-sm ring-2 ring-white"
            onClick={() => setIsProfileOpen(true)}
          >
            {initials}
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </div>
      </main>

      <ProfilePanel
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </div>
  );
};

export default StudentLayout;
