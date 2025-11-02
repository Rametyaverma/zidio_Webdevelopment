import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/authSlice"; // adjust path if different

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, role } = useSelector((state) => state.auth);

    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleLogout = () => {
        dispatch(logout());
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    // ✅ Function to generate initials
    const getInitials = (name) => {
        if (!name) return "U";
        const words = name.trim().split(" ").filter(Boolean);

        if (words.length === 1) {
            return words[0].substring(0, 2).toUpperCase(); // first 2 letters
        } else {
            return (
                words[0].charAt(0).toUpperCase() + words[1].charAt(0).toUpperCase()
            );
        }
    };

    // ✅ Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="flex items-center justify-between p-4 bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 rounded-t-xl relative">
            <div>
                <h2 className="text-3xl font-bold">Welcome, {user?.name || "User"}👋</h2>
                {/* <p className="text-gray-400">
                    {user?.email} {role ? `• Role: ${role}` : ""}
                </p> */}
                {/* <p className="text-bold text-gray-400">Welcome back, {user?.name || "User"}👋!</p> */}
            </div>
            <div className="flex items-center space-x-4 relative">
                <button className="text-gray-400 hover:text-white">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5"
                    >
                        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </svg>
                </button>

                {/* Avatar with dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setOpen(!open)}
                        className="border-2 border-fuchsia-500 w-11 h-11 rounded-full flex items-center justify-center bg-purple-400 hover:bg-purple-800 cursor-pointer"
                    >
                        <h1 className="text-purple-700 font-bold text-2xl">
                            {getInitials(user?.name)}
                        </h1>
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
                            {/* Email + Role */}
                            <div className="px-4 py-3 border-b border-gray-700">
                                <p className="text-sm font-medium text-white">{user?.email}</p>
                                <p className="text-xs text-gray-400">
                                    {role ? `Role: ${role}` : "Role: User"}
                                </p>
                            </div>

                            {/* Options */}
                            <button
                                onClick={() => {
                                    setOpen(false);
                                    navigate("/settings");
                                }}
                                className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-gray-700"
                            >
                                Settings
                            </button>
                            <button
                                onClick={() => {
                                    setOpen(false);
                                    handleLogout();
                                }}
                                className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-600 hover:text-white rounded-b-lg"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
