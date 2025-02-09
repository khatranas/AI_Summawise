import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex min-h-[100vh] w-full">
      {/* Left Section with Background Image */}
      <div
        className="w-1/2 bg-[#BFD7FA] flex items-center tablet:hidden relative"
        style={{
          backgroundImage:
            "url('https://i.ibb.co/9mCxp28r/image1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="m-auto text-center text-[#00245B]">
     
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}
