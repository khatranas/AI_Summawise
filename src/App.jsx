import { Login } from './pages/Login'
import { Home } from './pages/Home'
import Adminlayout from './layout/AdminLayout'
import { Route, Routes } from 'react-router-dom'
import TextSummarizer from './pages/SumaryText'
import SignUp from './pages/SignUp'
import AuthLayout from './layout/AuthLayout'
import ForgotPassWord from './pages/ForgotPassWord'
import { RecoilRoot } from 'recoil'
import Profile from './pages/Proflie'
import { ResultSignUp } from './pages/ResultSingUp'
import Quiz from './pages/Quiz'
import { ResultQuiz } from './pages/ResultQuiz'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<Adminlayout />}>
          <Route path="*" element={<Home />} />
          <Route path="/summaryText" element={<TextSummarizer />} />
          <Route path="/info" element={<Profile />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<ResultQuiz />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassWord />} />
          <Route path="/resultSingUp" element={<ResultSignUp />} />
        </Route>
      </Routes>
    </RecoilRoot>

  )
}
