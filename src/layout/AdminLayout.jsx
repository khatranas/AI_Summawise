import { useState } from "react";
import { Outlet } from "react-router-dom";
import Logo from "../assets/image/logo.webp";
import Sumary from "../assets/icons/sumary.svg";
import GenQuestion from "../assets/icons/genQuestion.svg";
import Home from "../assets/icons/home.svg";

export default function AdminLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-auto flex-shrink-0 antialiased bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full border-r bg-white transition-all duration-300 ease-in-out ${
          isMenuOpen ? "w-64" : "w-16"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4">
          {isMenuOpen && <img src={Logo} alt="logo" className="h-11" />}
          <button
            onClick={toggleMenu}
            className="text-primaryColor hover:text-primaryColor focus:outline-none"
          >
            {isMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
          </button>
        </div>

        <div className="overflow-y-auto overflow-x-hidden flex-grow">
          <ul className="flex flex-col py-4 space-y-1">
            <li>
              <a
                href="/"
                className={`relative flex items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-primaryColor pr-6 ${
                  isMenuOpen ? "pl-4" : "justify-center"
                }`}
              >
                <img src={Home} alt="home" className="w-6 h-6" />
                {isMenuOpen && (
                  <span className="ml-2 text-sm tracking-wide truncate">
                    Trang chủ
                  </span>
                )}
              </a>
            </li>
            <li>
              <a
                href="/summaryText"
                className={`relative flex items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-primaryColor pr-6 ${
                  isMenuOpen ? "pl-4" : "justify-center"
                }`}
              >
                <img src={Sumary} alt="summary" className="w-5 h-5" />
                {isMenuOpen && (
                  <span className="ml-2 text-sm tracking-wide truncate">
                    Tóm tắt văn bản
                  </span>
                )}
              </a>
            </li>
            <li>
              <a
                href="/generateQuestions"
                className={`relative flex items-center h-11 focus:outline-none hover:bg-gray-50 text-gray-600 hover:text-gray-800 border-l-4 border-transparent hover:border-primaryColor pr-6 ${
                  isMenuOpen ? "pl-4" : "justify-center"
                }`}
              >
                <img src={GenQuestion} alt="generate questions" className="w-5 h-5" />
                {isMenuOpen && (
                  <span className="ml-2 text-sm tracking-wide truncate">
                    Tạo câu hỏi ôn tập
                  </span>
                )}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Main content */}
      <div
        className={`flex-grow transition-all duration-300 ease-in-out ${
          isMenuOpen ? "ml-64" : "ml-16"
        } bg-[#f3f2f2]`}
      >
        <Outlet />
      </div>
    </div>
  );
}
