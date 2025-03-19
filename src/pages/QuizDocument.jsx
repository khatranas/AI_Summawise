import { Box, CircularProgress, Paper, Typography } from '@mui/material'
import { Button, Input, Radio, Slider } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useRecoilState } from 'recoil'
import { axiosApi } from '../network/api/api'
import { questionsAtom, selectedAnswersAtom } from '../network/recoil/Login'

export default function QuizDocument() {
  const [questions, setQuestions] = useRecoilState(questionsAtom)
  const [selectedAnswers, setSelectedAnswers] =
    useRecoilState(selectedAnswersAtom)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [textInput, setTextInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [requestedQuestions, setRequestedQuestions] = useState(10)

  const navigate = useNavigate()
  const handleSelect = (questionId, selectedOptionId) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: selectedOptionId }))
  }

  const nextQuestion = () => setCurrentQuestionIndex((prev) => prev + 1)
  const prevQuestion = () => setCurrentQuestionIndex((prev) => prev - 1)

  const handleGenerateQuiz = async () => {
    const content = textInput.trim()
    if (!content) {
      toast.warning('Vui lòng nhập hoặc dán văn bản')
      return
    }
    setIsLoading(true)
    try {
      const response = await axiosApi.generateQuiz({
        content,
        numQuestions: requestedQuestions,
      })
      if (response.data && Array.isArray(response.data.questions)) {
        if (response.data.questions.length < requestedQuestions) {
          toast.warning(
            `Nội dung không đủ để tạo ${requestedQuestions} câu hỏi. Đã tạo ${response.data.questions.length} câu hỏi.`,
          )
        } else {
          toast.success('Tạo câu hỏi thành công!')
        }
        setQuestions(response.data.questions)
      }
    } catch {
      toast.error('Nội dung không đủ để tạo câu hỏi. Vui lòng thử lại!')
    }
    setIsLoading(false)
  }

  const handleSubmitQuiz = async () => {
    navigate('/result')
  }

  const allQuestionsAnswered =
    Object.keys(selectedAnswers).length === questions.length

  return (
    <Box className="min-h-screen flex justify-center items-center bg-gradient-to-r from-violet-50 to-purple-100 p-10 font-sans">
      <Paper
        elevation={4}
        className="max-w-7xl mx-auto rounded-3xl p-8 shadow-lg bg-white border border-violet-200 transition-all"
      >
        {' '}
        {questions.length > 0 ? (
          <>
            <Typography
              variant="h3"
              align="center"
              className="font-bold mb-8 text-primaryColor "
            >
              📝 Trắc nghiệm
            </Typography>
            <div className="flex justify-center flex-wrap gap-4 mb-12 mt-10">
              {questions.map((_, index) => {
                const isSelected = selectedAnswers[questions[index].id]
                const isCurrent = index === currentQuestionIndex
                return (
                  <div
                    key={index}
                    className={`flex items-center justify-center w-12 h-12 text-base font-semibold rounded-full cursor-pointer border-2 transition-all duration-300 ${
                      isCurrent
                        ? 'bg-primaryColor text-white border-primaryColor scale-110 shadow-md'
                        : isSelected
                        ? 'bg-primaryColor/20 text-primaryColor border-primaryColor/30'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'
                    }`}
                    onClick={() => setCurrentQuestionIndex(index)}
                  >
                    {index + 1}
                  </div>
                )
              })}
            </div>

            {/* Current Question */}
            <div className="bg-white p-8 rounded-3xl shadow-lg transition-all duration-300">
              <p className="font-semibold text-2xl mb-6 text-gray-900">
                {`Câu ${currentQuestionIndex + 1}: `}
                <span className="text-primaryColor">
                  {questions[currentQuestionIndex].question}
                </span>
              </p>

              <Radio.Group
                className="w-full space-y-4"
                onChange={(e) =>
                  handleSelect(
                    questions[currentQuestionIndex].id,
                    e.target.value,
                  )
                }
                value={
                  selectedAnswers[questions[currentQuestionIndex].id] || ''
                }
              >
                {questions[currentQuestionIndex].options.map((option) => (
                  <Radio
                    key={option.id}
                    value={option.id}
                    className={`block w-full p-5 rounded-xl border-2 ${
                      selectedAnswers[questions[currentQuestionIndex].id] ===
                      option.id
                        ? 'border-primaryColor bg-primaryColor/10 text-primaryColor'
                        : 'border-gray-200 bg-white hover:border-primaryColor/40'
                    } cursor-pointer transition-all duration-300 text-lg`}
                  >
                    {option.text}
                  </Radio>
                ))}
              </Radio.Group>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12">
              <Button
                onClick={prevQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 bg-gray-200 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-300 transition-all duration-300 disabled:opacity-50"
              >
                <span>⬅</span> Quay lại
              </Button>

              {currentQuestionIndex < questions.length - 1 ? (
                <Button
                  onClick={nextQuestion}
                  className="flex items-center gap-2 bg-primaryColor text-white px-8 py-5 rounded-xl hover:bg-primaryColor/90 transition-all duration-300"
                >
                  Tiếp theo <span>➡</span>
                </Button>
              ) : (
                <Button
                  onClick={handleSubmitQuiz}
                  disabled={!allQuestionsAnswered}
                  className="flex items-center gap-2 bg-primaryColor text-white px-8 py-5 rounded-xl hover:bg-primaryColor/90 disabled:opacity-50 transition-all duration-300"
                >
                  Nộp bài <span>✅</span>
                </Button>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Title */}
            <Typography
              variant="h3"
              align="center"
              className="font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-500 animate-fade-in drop-shadow-lg"
            >
              ✍️ Tạo câu hỏi trắc nghiệm từ văn bản
            </Typography>

            {/* Nội dung nhập văn bản */}
            <div className="w-full my-10">
              <label className="block mb-4 text-lg font-semibold text-gray-800">
                Nội dung văn bản
              </label>
              <Input.TextArea
                rows={10}
                placeholder="Nhập hoặc dán nội dung vào đây..."
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="w-full text-base p-5 border border-gray-300 focus:border-primaryColor focus:ring-4 focus:ring-primaryColor/20 rounded-2xl shadow-md focus:shadow-lg transition-all duration-300 placeholder:text-gray-400 bg-white hover:bg-gray-50"
              />
            </div>

            {/* Số lượng câu hỏi */}
            <div className="w-full mb-10">
              <div className="flex justify-between items-center mb-6">
                <p className="font-semibold text-gray-800 text-base">
                  Số lượng câu hỏi
                </p>
                <span className="text-primaryColor font-bold text-lg">
                  {requestedQuestions}
                </span>
              </div>

              <div className="w-full px-1">
                <Slider
                  min={1}
                  max={50}
                  value={requestedQuestions}
                  onChange={(value) => setRequestedQuestions(value)}
                  className="custom-slider"
                />
              </div>
            </div>

            {/* Button tạo câu hỏi */}
            <div className="flex justify-center mt-4">
              <Button
                onClick={handleGenerateQuiz}
                disabled={isLoading}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500 text-white text-lg font-semibold px-10 py-5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <CircularProgress size={20} style={{ color: 'white' }} />
                    Đang xử lý...
                  </>
                ) : (
                  <>
                    <span className="text-xl">🚀</span> TẠO CÂU HỎI
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </Paper>
    </Box>
  )
}
