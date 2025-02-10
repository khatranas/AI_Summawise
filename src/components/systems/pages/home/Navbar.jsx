import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../../../assets/image/sumawise.png";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                <NavLink to="/" className="flex items-center space-x-2">
                    <img src={logo} alt="Logo" className="h-10 w-auto" />
                    <div className="flex flex-col">
                        <strong className="text-lg font-bold text-blue-600">Summawise</strong>
                        <small className="text-gray-500">Học cùng AI</small>
                    </div>
                </NavLink>

                {/* Menu Items */}
                <div className="hidden lg:flex flex-1 justify-start space-x-6 text-gray-700 text-lg ml-10">
                    <NavLink to="/" className={({ isActive }) => (isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600")}>
                        Trang chủ
                    </NavLink>
                    <NavLink to="/summaryText" className={({ isActive }) => (isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600")}>
                        Tóm tắt văn bản
                    </NavLink>
                    <NavLink to="/info" className={({ isActive }) => (isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600")}>
                        Thông tin cá nhân
                    </NavLink>
                </div>

                {/* Buttons */}
                <div className="ml-auto flex space-x-4">
                    <NavLink to="/signup" className="text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white">
                        Đăng ký
                    </NavLink>
                    <NavLink to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        Đăng nhập
                    </NavLink>
                </div>

                {/* Mobile Toggle Button */}
                <button className="lg:hidden ml-4" onClick={() => setIsOpen(!isOpen)}>
                    <span className="text-gray-700 text-2xl">☰</span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
