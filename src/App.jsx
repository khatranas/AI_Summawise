import { Route, Routes } from 'react-router-dom'
import { RecoilRoot } from 'recoil'
import Adminlayout from './layout/AdminLayout'
import AuthLayout from './layout/AuthLayout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import Profile from './pages/Proflie'
import QuizDocument from './pages/QuizDocument'
import QuizFile from './pages/QuizFile'
import QuizImage from './pages/QuizImage'
import ReadDocument from './pages/ReadDocument'
import ReadFromFile from './pages/ReadFile'
import ReadImage from './pages/ReadImage'
import { ResultQuiz } from './pages/ResultQuiz'
import { ResultSignUp } from './pages/ResultSingUp'
import { SearchFile } from './pages/SearchFile'
import SignUp from './pages/SignUp'
import SumarizeYoutube from './pages/SumarizeYoutube'
import { SummaryDocument } from './pages/SummaryDocument'
import { SummaryFile } from './pages/SummaryFile'
import SummaryImage from './pages/SummaryImage'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<Adminlayout />}>
          <Route path="*" element={<Home />} />
          <Route path="/info" element={<Profile />} />
          <Route path="/result" element={<ResultQuiz />} />
          <Route path="/summaryDoc" element={<SummaryDocument />} />
          <Route path="/summaryFile" element={<SummaryFile />} />
          <Route path="/summaryImage" element={<SummaryImage />} />
          <Route path="/quizDoc" element={<QuizDocument />} />
          <Route path="/quizFile" element={<QuizFile />} />
          <Route path="/quizImage" element={<QuizImage />} />
          <Route path="/readDoc" element={<ReadDocument />} />
          <Route path="/readFile" element={<ReadFromFile />} />
          <Route path="/readImage" element={<ReadImage />} />
          <Route path="/sumarize-youtube" element={<SumarizeYoutube />} />
          <Route path="/searchFile" element={<SearchFile />} />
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
