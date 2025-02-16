import { Login } from './pages/Login'
import { Home } from './pages/Home'
import Adminlayout from './layout/AdminLayout'
import { Route, Routes } from 'react-router-dom'
import TextSummarizer from './pages/SumaryText'
import { Profile } from './pages/Proflie'
import SignUp from './pages/SignUp'
import Test from './pages/Test'
import AuthLayout from './layout/AuthLayout'
import ForgotPassWord from './pages/ForgotPassWord'
import { RecoilRoot } from 'recoil'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<Adminlayout />}>
          <Route path="*" element={<Home />} />
          <Route path="/summaryText" element={<TextSummarizer />} />
          <Route path="/info" element={<Profile />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassWord />} />

        </Route>
        <Route path="/test" element={<Test />} />
      </Routes>
    </RecoilRoot>

  )
}
