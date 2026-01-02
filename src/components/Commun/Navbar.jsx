import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaBell,
  FaBars,
  FaTimes,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaChevronDown
} from "react-icons/fa";
import nourAvatar from "../../assets/NOUR.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsAuthenticated(Boolean(token));
  }, [location.pathname]);

  const user = {
    name: "KALLEL NOUR",
    email: "nkallel04@gmail.com",
    avatar: nourAvatar,
    notifications: 3,
  };

  const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/experience" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contactform" },
  ];

  const userNavigation = [
    { name: "Your Profile", path: "/profile", icon: <FaUser /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
    { name: "Sign Out", path: "logout", icon: <FaSignOutAlt /> },
  ];

  function handleLogout() {
    localStorage.removeItem("authToken");
    navigate("/login", { replace: true });
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md' 
        : 'bg-transparent'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:shadow-md transition-all">
              <span>KN</span>
            </div>
            <span className="hidden sm:block text-gray-900 font-bold text-xl">
              KALLEL NOUR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const active = location.pathname === item.path;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    active
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <Link
                to="/login"
                className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
              >
                Get a Quote
              </Link>
            ) : (
              <>
                {/* Dashboard Link */}
                <Link
                  to="/admin"
                  className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                >
                  Dashboard
                </Link>

                {/* Notifications */}
                <button
                  type="button"
                  className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-all"
                >
                  <FaBell className="h-5 w-5" />
                  {user.notifications > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold">
                      {user.notifications}
                    </span>
                  )}
                </button>

                {/* Avatar Dropdown */}
                <div className="relative">
                  <button
                    onClick={() =>
                      setIsProfileDropdownOpen(!isProfileDropdownOpen)
                    }
                    className="flex items-center gap-2 hover:bg-gray-50 p-1.5 pr-3 rounded-lg transition-all"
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
                          {userNavigation.map((item) =>
                            item.name === "Sign Out" ? (
                              <button
                                key={item.name}
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all"
                              >
                                <span className="text-red-600">
                                  {item.icon}
                                </span>
                                {item.name}
                              </button>
                            ) : (
                              <Link
                                key={item.name}
                                to={item.path}
                                className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-all"
                                onClick={() => setIsProfileDropdownOpen(false)}
                              >
                                <span className="text-blue-600">
                                  {item.icon}
                                </span>
                                {item.name}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all"
            >
              <span className="sr-only">Open menu</span>
              {isMobileMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navigation.map((item) => {
              const active = location.pathname === item.path;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-4 py-3 text-base font-medium rounded-lg transition-all ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="border-t border-gray-100 px-4 py-3">
            {!isAuthenticated ? (
              <Link
                to="/login"
                className="block w-full text-center px-6 py-3 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a Quote
              </Link>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to="/admin"
                  className="block w-full text-center px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="block w-full px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-all"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;