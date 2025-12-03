import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  // helper to read auth state from localStorage
  const refreshAuthState = () => {
    const token = localStorage.getItem("jwtToken");
    const email = localStorage.getItem("userEmail");
    if (token && email) {
      setIsLoggedIn(true);
      setUsername(email.split("@")[0]);
    } else {
      setIsLoggedIn(false);
      setUsername("");
    }
  };

  useEffect(() => {
    // set initial state
    refreshAuthState();

    // listen for custom authChange events from Login/Logout
    const handler = () => refreshAuthState();
    window.addEventListener("authChange", handler);

    // also listen for storage events in case user signs in/out in another tab
    const storageHandler = (e) => {
      if (e.key === "jwtToken" || e.key === "userEmail") refreshAuthState();
    };
    window.addEventListener("storage", storageHandler);

    return () => {
      window.removeEventListener("authChange", handler);
      window.removeEventListener("storage", storageHandler);
    };
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userEmail");
    // notify other components
    window.dispatchEvent(new Event("authChange"));
    alert("You have been logged out successfully!");
    navigate("/login");
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Generate Paper", path: "/generate" },
    { label: "Score History", path: "/scores" },
    { label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="bg-black border-b border-gray-800 text-gray-100 fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-[#C9A12F] text-2xl font-bold tracking-wide">
            QGen<span className="text-white">AI</span>
          </Link>

          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `hover:text-[#C9A12F] transition ${isActive ? "text-[#C9A12F]" : "text-gray-300"}`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <span className="h-5 w-[1px] bg-gray-700 mx-2"></span>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1 rounded-md border border-[#C9A12F] text-[#C9A12F] hover:bg-[#C9A12F] hover:text-black transition font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1 rounded-md bg-[#C9A12F] text-black font-medium hover:bg-[#B58E29] transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">
                  👋 Welcome, <span className="text-[#C9A12F] font-semibold">{username}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-3 py-1 rounded-md bg-red-600 text-white hover:bg-red-700 transition font-medium"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>

          <button onClick={toggleMenu} className="md:hidden text-gray-300 hover:text-[#C9A12F] transition">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 pb-4">
          <div className="flex flex-col items-center space-y-3 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `hover:text-[#C9A12F] transition ${isActive ? "text-[#C9A12F]" : "text-gray-300"}`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="border-t border-gray-800 w-3/4 my-3"></div>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="w-3/4 text-center px-3 py-2 rounded-md border border-[#C9A12F] text-[#C9A12F] hover:bg-[#C9A12F] hover:text-black transition font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="w-3/4 text-center px-3 py-2 rounded-md bg-[#C9A12F] text-black font-medium hover:bg-[#B58E29] transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex flex-col items-center space-y-3">
                <p className="text-gray-300 text-sm">
                  👋 Hello, <span className="text-[#C9A12F] font-semibold">{username}</span>
                </p>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-3/4 flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-red-600 text-white font-medium hover:bg-red-700 transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
