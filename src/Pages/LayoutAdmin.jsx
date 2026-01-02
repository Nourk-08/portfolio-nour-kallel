import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FaHome, 
  FaUsers, 
  FaCog, 
  FaChartBar, 
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaBell,
  FaSearch,
  FaProjectDiagram,
  FaEnvelope,
  FaChevronDown
} from 'react-icons/fa';

import nourAvatar from "../assets/NOUR.png";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const user = {
    name: "Nour Kallel",
    email: "nkallel04@gmail.com",
    avatar: nourAvatar,
    role: "Administrator",
    notifications: 3,
  };

  // ➤ AJOUT de Form Submissions ici
  const menuItems = [
    { path: '/admin', icon: <FaHome />, label: 'Dashboard', end: true },
    { path: '/admin/users', icon: <FaUsers />, label: 'Users' },
    { path: '/admin/projects', icon: <FaProjectDiagram />, label: 'Projects' },
    { path: '/admin/analytics', icon: <FaChartBar />, label: 'Analytics' },
    { path: '/admin/messages', icon: <FaEnvelope />, label: 'Messages', badge: 5 },
    { path: '/admin/forms', icon: <FaEnvelope />, label: 'Form Submissions' },  // AJOUT IMPORTANT
    { path: '/admin/settings', icon: <FaCog />, label: 'Settings' },
  ];

  const userNavigation = [
    { name: "Your Profile", path: "/profile" },
    { name: "Settings", path: "/admin/settings" },
    { name: "Form Submissions", path: "/admin/forms" }, // AJOUT dans menu profil
  ];

  const isActive = (path, end = false) => {
    if (end) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* SIDEBAR DESKTOP */}
      <aside className={`fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
        sidebarOpen ? 'w-64' : 'w-20'
      } hidden lg:block`}>

        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          {sidebarOpen ? (
            <>
              <Link to="/admin" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold text-lg">
                  KN
                </div>
                <span className="text-gray-900 font-bold text-xl">Admin</span>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <FaTimes className="text-gray-600" />
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center w-full">
              <Link to="/admin">
                <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold text-lg">
                  KN
                </div>
              </Link>
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 mt-2 hover:bg-gray-100 rounded-lg"
              >
                <FaBars className="text-gray-600 text-sm" />
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const active = isActive(item.path, item.end);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${
                  active
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-0 p-4 w-full border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 w-full text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg"
          >
            <FaSignOutAlt className="text-lg" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 lg:hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <Link to="/admin" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold text-lg">
                  KN
                </div>
                <span className="text-gray-900 font-bold text-xl">Admin</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-50 rounded-lg"
              >
                <FaTimes />
              </button>
            </div>

            <nav className="p-4 space-y-1">
              {menuItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium ${
                      active ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="absolute bottom-0 p-4 w-full border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2.5 w-full text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </>
      )}

      {/* MAIN */}
      <div className={`flex-1 transition-all duration-300 ${
        sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
      }`}>

        {/* HEADER */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 hover:bg-gray-50 rounded-lg lg:hidden"
            >
              <FaBars className="text-xl text-gray-600" />
            </button>

            <div className="hidden md:flex items-center flex-1 max-w-md ml-4">
              <div className="relative w-full">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 ml-auto">
              
              <button className="relative p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                <FaBell className="h-5 w-5" />
                {user.notifications > 0 && (
                  <span className="absolute top-1 right-1 h-4 w-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">
                    {user.notifications}
                  </span>
                )}
              </button>

              {/* DROPDOWN PROFIL */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 hover:bg-gray-50 p-1.5 pr-3 rounded-lg"
                >
                  {!avatarError ? (
                    <img 
                      className="h-9 w-9 rounded-lg object-cover" 
                      src={user.avatar} 
                      alt={user.name}
                      onError={() => setAvatarError(true)}
                    />
                  ) : (
                    <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                      KN
                    </div>
                  )}
                  <span className="hidden lg:block text-gray-700 font-medium text-sm">
                    {user.name.split(' ')[0]}
                  </span>
                  <FaChevronDown className="h-3 w-3 text-gray-500" />
                </button>

                {isProfileDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setIsProfileDropdownOpen(false)}
                    ></div>

                    <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl bg-white shadow-lg border border-gray-100">
                      <div className="p-1">
                        {userNavigation.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-all"
                          >
                            {item.name}
                          </Link>
                        ))}

                        {/* Logout */}
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                        >
                          <FaSignOutAlt />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Avatar mobile */}
            <div className="flex md:hidden items-center gap-3 ml-auto">
              <button className="relative p-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                <FaBell />
              </button>
              {!avatarError ? (
                <img 
                  className="h-9 w-9 rounded-lg object-cover" 
                  src={user.avatar} 
                  alt={user.name}
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                  KN
                </div>
              )}
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;