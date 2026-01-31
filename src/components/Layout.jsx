import React, { useState } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Building2,
  Users,
  ChevronUp,
  ChevronDown,
  ClipboardList,
  LogOut,
  User,
  X,
} from "lucide-react";

/* ---------------- Sidebar Item ---------------- */
const SidebarItem = ({
  to,
  icon: IconComponent,
  label,
  selected,
  setSelected,
}) => (
  <NavLink
    to={to}
    onClick={() => setSelected && setSelected(to)}
    className={() =>
      selected === to
        ? "flex items-center px-6 py-3 text-white bg-primary-800 border-r-4 border-secondary transition-all duration-200"
        : "flex items-center px-6 py-3 text-primary-100 hover:bg-primary-800 hover:text-white transition-all duration-200"
    }
  >
    <IconComponent size={20} className="mr-3" />
    <span className="font-medium text-sm tracking-wide">{label}</span>
  </NavLink>
);

/* ---------------- Organization Dropdown ---------------- */
const OrganizationDropdown = ({ selected, setSelected }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(
    () =>
      location.pathname.includes("/admin/bdu") ||
      location.pathname.includes("/admin/faculty")
  );
  const [bduOpen, setBduOpen] = useState(() =>
    location.pathname.includes("/admin/bdu")
  );
  const [bitOpen, setBitOpen] = useState(() =>
    location.pathname.includes("/admin/bdu/bit")
  );

  const units = ["BIT", "Selam", "Peda", "Ybab", "Zenzelima", "SebatAmit"];

  return (
    <div className="w-full">
      <button
        onClick={() => {
          setIsOpen((s) => !s);
          setSelected && setSelected("/admin/organization");
        }}
        className={
          selected === "/admin/organization"
            ? "w-full flex items-center justify-between px-6 py-3 text-white bg-primary-800 border-r-4 border-secondary transition-all duration-200"
            : "w-full flex items-center justify-between px-6 py-3 text-primary-100 hover:bg-primary-800 hover:text-white transition-all duration-200"
        }
      >
        <div className="flex items-center">
          <Building2 size={20} className="mr-3" />
          <span className="font-medium text-sm tracking-wide">Organization</span>
        </div>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isOpen && (
        <div className="bg-primary-950/50 py-1">
          <button
            onClick={() => {
              setBduOpen((s) => !s);
              setSelected && setSelected("/admin/bdu");
            }}
            className={
              selected === "/admin/bdu"
                ? "w-full flex items-center justify-between pl-12 pr-6 py-2 text-sm text-white bg-primary-800/50"
                : "w-full flex items-center justify-between pl-12 pr-6 py-2 text-sm text-primary-200 hover:text-white hover:bg-primary-800/30"
            }
          >
            <span>BDU</span>
            {bduOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {bduOpen && (
            <div className="flex flex-col">
              {units.map((unit) =>
                unit === "BIT" ? (
                  <div key={unit}>
                    <button
                      onClick={() => {
                        setBitOpen((s) => !s);
                        setSelected && setSelected("/admin/bdu/bit");
                      }}
                      className={
                        selected === "/admin/bdu/bit"
                          ? "w-full flex items-center justify-between pl-16 pr-6 py-2 text-sm text-white bg-primary-800/50"
                          : "w-full flex items-center justify-between pl-16 pr-6 py-2 text-sm text-primary-200 hover:text-white hover:bg-primary-800/30"
                      }
                    >
                      <span>{unit}</span>
                      {bitOpen ? (
                        <ChevronUp size={12} />
                      ) : (
                        <ChevronDown size={12} />
                      )}
                    </button>

                    {bitOpen && (
                      <div className="flex flex-col">
                        <NavLink
                          to="/admin/bdu/bit/faculty"
                          onClick={() =>
                            setSelected && setSelected("/admin/bdu/bit/faculty")
                          }
                          className={() =>
                            selected === "/admin/bdu/bit/faculty"
                              ? "block pl-20 pr-6 py-2 text-sm text-white bg-primary-800/50 border-l-4 border-secondary ml-1"
                              : "block pl-20 pr-6 py-2 text-sm text-primary-300 hover:text-white hover:bg-primary-800/30"
                          }
                        >
                          Faculty
                        </NavLink>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={unit}
                    to={`/admin/bdu/${unit.toLowerCase()}`}
                    onClick={() =>
                      setSelected &&
                      setSelected(`/admin/bdu/${unit.toLowerCase()}`)
                    }
                    className={() =>
                      selected === `/admin/bdu/${unit.toLowerCase()}`
                        ? "block pl-16 pr-6 py-2 text-sm text-white bg-primary-800/50"
                        : "block pl-16 pr-6 py-2 text-sm text-primary-200 hover:text-white hover:bg-primary-800/30"
                    }
                  >
                    {unit}
                  </NavLink>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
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
    } catch (e) { }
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

/* ---------------- Main Layout ---------------- */
const Layout = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [selected, setSelected] = useState(() => location.pathname || "/admin");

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
    : "AU";

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-900 flex flex-col shadow-xl z-20">
        <div className="h-16 flex items-center px-6 bg-primary-950 shadow-sm border-b border-primary-800">
          <h1 className="text-xl font-bold text-white tracking-wider flex items-center">
            <span className="bg-white text-primary-900 p-1 rounded mr-2 text-xs font-black">DA</span>
            AssetMgr
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-primary-800 scrollbar-track-transparent">
          <SidebarItem
            to="/admin"
            icon={LayoutDashboard}
            label="Dashboard"
            selected={selected}
            setSelected={setSelected}
          />
          <SidebarItem
            to="/admin/assets"
            icon={Package}
            label="Assets"
            selected={selected}
            setSelected={setSelected}
          />
          <OrganizationDropdown selected={selected} setSelected={setSelected} />
          <SidebarItem
            to="/admin/staff"
            icon={Users}
            label="Staff"
            selected={selected}
            setSelected={setSelected}
          />
          <SidebarItem
            to="/admin/borrowing-logs"
            icon={ClipboardList}
            label="Borrowing Logs"
            selected={selected}
            setSelected={setSelected}
          />
        </nav>

        <div className="p-4 border-t border-primary-800 bg-primary-950/30">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center justify-center w-full px-4 py-2 text-primary-200 hover:text-white hover:bg-primary-800 rounded-md transition-colors"
          >
            <LogOut size={18} className="mr-2" />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-semibold text-slate-800 tracking-tight">Admin Dashboard</h2>

          <div
            className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm cursor-pointer hover:bg-primary-200 hover:text-primary-800 transition-colors shadow-sm ring-2 ring-white"
            onClick={() => setIsProfileOpen(true)}
            title="View Profile"
          >
            {initials}
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8 bg-slate-50/50">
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

export default Layout;
