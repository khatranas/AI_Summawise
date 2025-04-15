import { Outlet } from 'react-router-dom'
import Logo from '../assets/image/poster_login.png'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <div className=" bg-white flex items-center justify-start tablet:hidden overflow-hidden">
        <div className="w-full h-screen">
          <img
            src={Logo}
            alt="poster"
            className="w-full h-full object-contain object-left"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-20">
        <Outlet />
      </div>
    </div>
  )
}
