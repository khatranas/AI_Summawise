import { Login } from './pages/Login'
import { Home } from './pages/Home'
import Adminlayout from './layout/AdminLayout'
import { Route, Routes } from 'react-router-dom'
import { SummaryText } from './pages/SumaryText'
import { GenerateQuestions } from './pages/GenerateQuestions'
import { Profile } from './pages/InfoUser'
import SignUp from './pages/SignUp'

export default function App() {
  return (
    <Routes>
      <Route element={<Adminlayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/summaryText" element={<SummaryText />} />
        <Route path="/generateQuestions" element={<GenerateQuestions />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/info" element={<Profile />} />
    </Routes>
  )
}
