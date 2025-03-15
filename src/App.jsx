import { Route, Routes } from 'react-router-dom'
import { RecoilRoot } from 'recoil'
import Adminlayout from './layout/AdminLayout'
import AuthLayout from './layout/AuthLayout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import Profile from './pages/Proflie'
import Quiz from './pages/Quiz'
import { ResultQuiz } from './pages/ResultQuiz'
import { ResultSignUp } from './pages/ResultSingUp'
import SignUp from './pages/SignUp'
import TextSummarizer from './pages/SumaryText'
import { SummaryDocument } from './pages/SummaryDocument'
import { SummaryHandwriting } from './pages/SummaryHandwriting'
import { SummaryImage } from './pages/SummaryImage'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<Adminlayout />}>
          <Route path="*" element={<Home />} />
          {/* <Route path="/summaryText" element={<TextSummarizer />} /> */}
          <Route path="/info" element={<Profile />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<ResultQuiz />} />
          <Route path="/summaryDoc" element={<SummaryDocument />} />
          <Route path="/summaryFile" element={<TextSummarizer />} />
          <Route path="/summaryImage" element={<SummaryImage />} />
          <Route path="/summaryHandwriting" element={<SummaryHandwriting />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/resultSingUp" element={<ResultSignUp />} />
        </Route>
      </Routes>
    </RecoilRoot>
  )
}
