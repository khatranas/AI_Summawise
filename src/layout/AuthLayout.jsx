import { Outlet } from "react-router-dom";
import Poster from "../assets/image/poster.png";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Section with Background Image */}
      <div className="w-1/2 bg-[#BFD7FA] flex items-center tablet:hidden">
        <img src={Poster} alt="poster" className=" h-full w-full object-cover" />
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}