import { Outlet } from "react-router-dom";
import Poster from "../assets/image/poster.png";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <div className="w-1/2 bg-[#BFD7FA] flex items-center tablet:hidden overflow-hidden">
        <img
          src={Poster}
          alt="poster"
          className="w-full h-screen max-h-screen object-cover"
        />
      </div>
      <div className="w-1/2 flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}
