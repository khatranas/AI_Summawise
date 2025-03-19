import { Box, CircularProgress, Paper, Typography } from '@mui/material'
import { Button, Input, Radio, Slider, Tooltip } from 'antd'
import { FileText, Upload, XCircle } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useRecoilState } from 'recoil'
import { axiosApi } from '../network/api/api'
import { usePostImgMutation } from '../network/api/service'
import { questionsAtom, selectedAnswersAtom } from '../network/recoil/Login'

export default function QuizImage() {
  const [questions, setQuestions] = useRecoilState(questionsAtom)
  const [selectedAnswers, setSelectedAnswers] =
    useRecoilState(selectedAnswersAtom)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [textInput, setTextInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [requestedQuestions, setRequestedQuestions] = useState(10)
  const [fileName, setFileName] = useState('')
  const [fileContent, setFileContent] = useState('')
  const [updateIMG] = usePostImgMutation()
  const [isUploading, setIsUploading] = useState(false)

  const navigate = useNavigate()
  const handleSelect = (questionId, selectedOptionId) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: selectedOptionId }))
  }

  const nextQuestion = () => setCurrentQuestionIndex((prev) => prev + 1)
  const prevQuestion = () => setCurrentQuestionIndex((prev) => prev - 1)

  const handleGenerateQuiz = async () => {
    const content = fileContent.trim()
    if (!content) {
      toast.warning('Vui tải tệp lên')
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
  // Hàm tạo FormData
  const createFormData = (file, fieldName) => {
    const formData = new FormData()
    formData.append(fieldName, file)
    return formData
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowedImages = ['image/png', 'image/jpeg', 'image/jpg']
    const isImage = allowedImages.includes(file.type)

    if (!isImage) {
      toast.warning('Chỉ chấp nhận hình ảnh (PNG, JPG)')
      return
    }

    setFileName(file.name)
    setIsUploading(true)

    try {
      const formData = createFormData(file, 'file')
      const response = await updateIMG(formData).unwrap()

      setFileContent(response.text || '')
      setTextInput(response.text || '')
    } catch (error) {
      setFileContent('')
      console.error('Lỗi tải file:', error)
      toast.error('Không thể tải file. Vui lòng thử lại!')
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmitQuiz = async () => {
    navigate('/result')
  }

  const allQuestionsAnswered =
    Object.keys(selectedAnswers).length === questions.length

  return (
    <>
      {isUploading && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <CircularProgress size={60} style={{ color: '#7C3AED' }} />
            <p className="text-white font-semibold text-lg animate-pulse">
              Đang chuyển đổi hình ảnht hành văn bản...
            </p>
          </div>
        </div>
      )}
      <Box className="min-h-screen flex justify-center items-center bg-gradient-to-r from-violet-50 to-purple-100 p-10 font-sans">
        <Paper
          elevation={4}
          className="max-w-7xl mx-auto rounded-3xl p-8 shadow-2xl bg-white/80 backdrop-blur-lg border border-violet-200 transition-all duration-500"
        >
          {questions.length > 0 ? (
            <>
              <Typography
                variant="h3"
                align="center"
                className="font-extrabold mb-10 text-primaryColor"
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
                      } hover:scale-105`}
                      onClick={() => setCurrentQuestionIndex(index)}
                    >
                      {index + 1}
                    </div>
                  )
                })}
              </div>

              {/* Current Question */}
              <div className="bg-white/90 p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-300">
                <p className="font-semibold text-2xl mb-8 text-gray-900">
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
                      className={`block w-full p-5 rounded-xl border-2 text-lg cursor-pointer transition-all duration-300 relative overflow-hidden
                        ${
                          selectedAnswers[
                            questions[currentQuestionIndex].id
                          ] === option.id
                            ? 'border-primaryColor bg-primaryColor/10 text-primaryColor'
                            : 'border-gray-200 bg-white hover:border-primaryColor/40 hover:shadow-md'
                        }`}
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
                  className="flex items-center gap-2 bg-gray-200 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-300 hover:scale-105 transition-all duration-300 disabled:opacity-50"
                >
                  <span>⬅</span> Quay lại
                </Button>

                {currentQuestionIndex < questions.length - 1 ? (
                  <Button
                    onClick={nextQuestion}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white px-8 py-4 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    Tiếp theo <span>➡</span>
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmitQuiz}
                    disabled={!allQuestionsAnswered}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl shadow-md hover:shadow-xl hover:scale-105 disabled:opacity-50 transition-all duration-300"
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
                className="font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-violet-600 to-indigo-600 animate-fade-in drop-shadow-lg"
              >
                ✍️ Tạo câu hỏi trắc nghiệm từ hình ảnh
              </Typography>

              {/* Upload Section */}
              <div className="w-full my-10">
                {/* Upload Section */}
                <div className="w-full my-10">
                  <label
                    htmlFor="dropzone-file"
                    className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                      fileName
                        ? 'border-violet-400 bg-violet-50'
                        : 'border-gray-300'
                    } hover:border-violet-400`}
                  >
                    <div className="flex flex-col items-center justify-center p-5">
                      <Upload className="w-8 h-8 text-gray-500" />
                      <p className="text-sm text-gray-500 mt-2">
                        {fileName ? (
                          <span className="font-semibold">{fileName}</span>
                        ) : (
                          <>
                            <span className="font-semibold">
                              Nhấn để tải lên
                            </span>{' '}
                            hoặc kéo và thả
                          </>
                        )}
                      </p>
                      <p className="text-xs text-gray-400">
                        Chỉ chấp nhận PNG, JPG, JPEG
                      </p>
                    </div>
                    <input
                      id="dropzone-file"
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                      accept=".png,.jpg,.jpeg"
                    />
                  </label>
                </div>
                {fileName && (
                  <div className="mt-4 flex justify-between items-center p-4 rounded-lg bg-gray-100 shadow-md">
                    <div className="flex items-center gap-2">
                      <FileText className="text-gray-500" size={20} />
                      <span className="truncate">{fileName}</span>
                    </div>
                    <button
                      onClick={() => {
                        setFileName('')
                        setFileContent('')
                        setTextInput('')
                      }}
                      className="text-red-500 hover:text-red-700 transition-all duration-300"
                    >
                      <XCircle size={20} />
                    </button>
                  </div>
                )}
              </div>
              <div className="w-full mb-10">
                <Tooltip
                  title="Nội dung chỉ đọc, không thể chỉnh sửa/ nhập vào"
                  placement="top"
                >
                  {' '}
                  <Input.TextArea
                    rows={10}
                    placeholder="Chưa có nội dung nào được tải lên..."
                    value={textInput}
                    readOnly
                    className="w-full text-base p-5 border border-gray-300 focus:border-primaryColor focus:ring-4 focus:ring-primaryColor/20 rounded-2xl shadow-md focus:shadow-lg transition-all duration-300 placeholder:text-gray-400 bg-gray-100 cursor-default"
                  />
                </Tooltip>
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
              <div className="flex justify-center mt-6">
                <Button
                  onClick={handleGenerateQuiz}
                  disabled={isLoading}
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white text-lg font-semibold px-10 py-5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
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
    </>
  )
}
