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
import { ResultQuiz } from './pages/ResultQuiz'
import { ResultSignUp } from './pages/ResultSingUp'
import SignUp from './pages/SignUp'
import { SummaryDocument } from './pages/SummaryDocument'
import { SummaryFile } from './pages/SummaryFile'
import SummaryImage from './pages/SummaryImage'

import SumarizeYoutube from './pages/SumarizeYoutube'
import TextToSpeech from './pages/SpeedToText'

export default function App() {
  return (
    <RecoilRoot>
      <Routes>
        <Route element={<Adminlayout />}>
          <Route path="*" element={<Home />} />
          <Route path="/info" element={<Profile />} />
          {/* <Route path="/quiz" element={<Quiz />} /> */}
          <Route path="/result" element={<ResultQuiz />} />
          <Route path="/summaryDoc" element={<SummaryDocument />} />
          <Route path="/summaryFile" element={<SummaryFile />} />
          <Route path="/summaryImage" element={<SummaryImage />} />
          <Route path="/quizDoc" element={<QuizDocument />} />
          <Route path="/quizFile" element={<QuizFile />} />
          <Route path="/quizImage" element={<QuizImage />} />
          <Route path='/text-to-speed' element={<TextToSpeech />} />
          <Route path='/sumarize-youtube' element={<SumarizeYoutube />} />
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
