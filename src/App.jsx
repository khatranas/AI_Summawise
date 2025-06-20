import { Route, Routes } from 'react-router-dom'
import { RecoilRoot } from 'recoil'
import AdminLayout from './layout/AdminLayout'
import AuthLayout from './layout/AuthLayout'
import NotFoundPage from './pages/ErrorPage'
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
import ForgotPassWord from './pages/ForgotPassWord'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/info" element={<Profile />} />
            <Route path="/result" element={<ResultQuiz />} />
            <Route path="/summary-doc" element={<SummaryDocument />} />
            <Route path="/summary-file" element={<SummaryFile />} />
            <Route path="/summary-img" element={<SummaryImage />} />
            <Route path="/quiz-doc" element={<QuizDocument />} />
            <Route path="/quiz-file" element={<QuizFile />} />
            <Route path="/quiz-img" element={<QuizImage />} />
            <Route path="/read-doc" element={<ReadDocument />} />
            <Route path="/read-file" element={<ReadFromFile />} />
            <Route path="/read-img" element={<ReadImage />} />
            <Route path="/sumarize-youtube" element={<SumarizeYoutube />} />
            <Route path="/search-file" element={<SearchFile />} />
          </Route>
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/result-sing-up" element={<ResultSignUp />} />
          <Route path="/forgot-password" element={<ForgotPassWord />} />

        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </RecoilRoot>
  )
}
