import { Box, CircularProgress, Paper, Typography } from '@mui/material'
import { Button, Input, Radio, Slider, Tooltip } from 'antd'
import { FileText, Upload, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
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

  useEffect(() => {
    setQuestions('')
  }, [setQuestions])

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
            <CircularProgress size={60} style={{ color: '#0E7490' }} />
            <p className="text-white font-semibold text-lg animate-pulse">
              Đang chuyển đổi hình ảnh thành văn bản...
            </p>
          </div>
        </div>
      )}

      <Box className="min-h-screen flex justify-center items-center bg-gradient-to-r from-cyan-50 to-blue-100 p-10 font-sans">
        <Paper
          elevation={4}
          className="max-w-7xl mx-auto rounded-3xl p-8 shadow-2xl bg-white/80 backdrop-blur-lg border border-cyan-200 transition-all duration-500"
        >
          {questions.length > 0 ? (
            <>
              <Typography
                variant="h3"
                align="center"
                className="font-extrabold mb-10 text-primaryColor"
              >
                Trắc nghiệm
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

              <div className="flex justify-between items-center mt-12">
                <Button
                  onClick={prevQuestion}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center justify-center gap-3 bg-gray-200 text-gray-800 px-4 py-6 rounded-xl hover:bg-gray-300 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 21 21"
                    className="stroke-current"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m13.5 14.5l-4-4l4-4m-4 8l-4-4l4-4"
                    />
                  </svg>
                  <span className="text-lg font-semibold">Quay lại</span>
                </Button>
                {currentQuestionIndex < questions.length - 1 ? (
                  <Button
                    onClick={nextQuestion}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-primaryDark to-primaryColor text-white py-6 px-4 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    <span className="text-lg font-semibold">Tiếp theo</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 21 21"
                      className="stroke-current"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m7.5 14.5l4-4l-4-4m4 8l4-4l-4-4"
                      />
                    </svg>
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmitQuiz}
                    disabled={!allQuestionsAnswered}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 disabled:opacity-50 font-semibold transition-all duration-300"
                  >
                    Nộp bài{' '}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 21 21"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5.5 11.5l3 3l8.028-8"
                      />
                    </svg>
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
                className="font-extrabold mb-12 flex justify-center items-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-primaryColor to-primaryDark animate-fade-in drop-shadow-lg"
              >
                {/* Icon bên trái */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 21 21"
                  className="text-primaryColor"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 4a2.121 2.121 0 0 1 0 3l-9.5 9.5l-4 1l1-3.944l9.504-9.552a2.116 2.116 0 0 1 2.864-.125zM9.5 17.5h8m-2-11l1 1"
                  />
                </svg>

                <span className="leading-tight">
                  Tạo câu hỏi trắc nghiệm từ hình ảnh
                </span>
              </Typography>

              <div className="w-full my-10">
                <label
                  htmlFor="dropzone-file"
                  className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                    fileName
                      ? 'border-primaryColor bg-cyan-50'
                      : 'border-gray-300'
                  } hover:border-primaryColor`}
                >
                  <div className="flex flex-col items-center justify-center p-5">
                    <Upload className="w-8 h-8 text-gray-500" />
                    <p className="text-sm text-gray-500 mt-2">
                      {fileName ? (
                        <span className="font-semibold">{fileName}</span>
                      ) : (
                        <>
                          <span className="font-semibold">Nhấn để tải lên</span>{' '}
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

              <div className="w-full mb-10">
                <Tooltip
                  title="Nội dung chỉ đọc, không thể chỉnh sửa/ nhập vào"
                  placement="top"
                >
                  <Input.TextArea
                    rows={10}
                    placeholder="Chưa có nội dung nào được tải lên..."
                    value={textInput}
                    readOnly
                    className="w-full text-base p-5 border border-gray-300 focus:border-primaryColor focus:ring-4 focus:ring-primaryColor/20 rounded-2xl shadow-md focus:shadow-lg transition-all duration-300 placeholder:text-gray-400 bg-gray-100 cursor-default"
                  />
                </Tooltip>
              </div>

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
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-primaryColor via-primaryDark to-cyan-400 text-white text-lg font-semibold p-5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        >
                          <path
                            strokeDasharray="2 4"
                            strokeDashoffset="6"
                            d="M12 21c-4.97 0 -9 -4.03 -9 -9c0 -4.97 4.03 -9 9 -9"
                          >
                            <animate
                              attributeName="stroke-dashoffset"
                              dur="0.6s"
                              repeatCount="indefinite"
                              values="6;0"
                            />
                          </path>
                          <path
                            strokeDasharray="32"
                            strokeDashoffset="32"
                            d="M12 3c4.97 0 9 4.03 9 9c0 4.97 -4.03 9 -9 9"
                          >
                            <animate
                              fill="freeze"
                              attributeName="stroke-dashoffset"
                              begin="0.1s"
                              dur="0.4s"
                              values="32;0"
                            />
                          </path>
                          <path
                            strokeDasharray="10"
                            strokeDashoffset="10"
                            d="M12 16v-7.5"
                          >
                            <animate
                              fill="freeze"
                              attributeName="stroke-dashoffset"
                              begin="0.5s"
                              dur="0.2s"
                              values="10;0"
                            />
                          </path>
                          <path
                            strokeDasharray="6"
                            strokeDashoffset="6"
                            d="M12 8.5l3.5 3.5M12 8.5l-3.5 3.5"
                          >
                            <animate
                              fill="freeze"
                              attributeName="stroke-dashoffset"
                              begin="0.7s"
                              dur="0.2s"
                              values="6;0"
                            />
                          </path>
                        </g>
                      </svg>
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 21 21"
                        className="mr-1"
                      >
                        <path
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m14.5 7.5l-3.978-4l-4.022 4m4.022-3.979V15.5M3.5 12v4.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V12"
                        />
                      </svg>{' '}
                      TẠO CÂU HỎI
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
