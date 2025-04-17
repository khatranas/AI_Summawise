import { Button } from '@mui/material'
import { Radio } from 'antd'
import { debounce } from 'lodash'
import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useRecoilState, useRecoilValue } from 'recoil'
import { axiosApi } from '../network/api/api'
import { useGetProfileQuery } from '../network/api/authen'
import { questionsAtom, selectedAnswersAtom } from '../network/recoil/Login'

export const ResultQuiz = () => {
  const questions = useRecoilValue(questionsAtom)
  const [selectedAnswers] = useRecoilState(selectedAnswersAtom)
  const { data } = useGetProfileQuery()
  const navigate = useNavigate()
  const [isSending, setIsSending] = useState(false)

  const calculateScore = () => {
    return questions.reduce(
      (score, q) =>
        selectedAnswers[q.id] === q.correctAnswerId ? score + 1 : score,
      0,
    )
  }

  // Format quiz questions for the API
  const formatQuestionsForApi = () => {
    return questions.map(question => {
      // Extract options text from options array
      const options = question.options.map(option => option.text);
      
      // Get correct answer text
      const correctAnswer = question.options.find(
        option => option.id === question.correctAnswerId
      )?.text || '';
      
      // Get selected answer text (if any)
      const selectedAnswer = question.options.find(
        option => option.id === selectedAnswers[question.id]
      )?.text || '';
      
      return {
        question: question.question,
        options: options,
        correctAnswer: correctAnswer,
        selectedAnswer: selectedAnswer
      };
    });
  }

  const handleSendResult = useCallback(
    debounce(async () => {
      if (isSending) return

      setIsSending(true)

      const correctAnswers = calculateScore()
      const incorrectAnswers = questions.length - correctAnswers

      if (!data?.email || !data?.name) {
        toast.warning('Vui lòng đăng nhập để gửi kết quả!')
        setIsSending(false)
        return
      }

      try {
        // Send detailed quiz results only
        await axiosApi.sendTestResult({
          email: data.email,
          name: data.name,
          correctAnswers,
          incorrectAnswers,
          questions: formatQuestionsForApi()
        });

        toast.success('Gửi kết quả thành công!')
      } catch (error) {
        console.error('Lỗi gửi kết quả:', error)
        toast.error('Đã xảy ra lỗi khi gửi kết quả. Vui lòng thử lại!')
      } finally {
        setIsSending(false)
      }
    }, 400),
    [isSending, questions, selectedAnswers, data],
  )

  return (
    <div className="mt-12 mb-20 px-4 md:px-16 lg:px-32">
      <div className="flex justify-end mb-8 gap-4">
        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          className="!bg-primaryColor hover:!bg-lime-50 hover:!text-primaryColor !text-white !font-semibold !rounded-lg !px-6 !py-3 !transition-all !duration-300 shadow-md"
        >
          Làm lại bài quiz
        </Button>

        <Button
          variant="contained"
          onClick={handleSendResult}
          disabled={isSending}
          className={`!bg-white hover:!bg-lime-50 !text-primaryColor !font-semibold !rounded-lg !px-6 !py-3 !transition-all !duration-300 shadow-md ${
            isSending ? '!opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSending ? 'Đang gửi...' : 'Gửi kết quả về mail'}
        </Button>
      </div>

      <div className="text-center mb-5">
        <p className="text-4xl font-bold text-green-600">
          🎉 Điểm của bạn:{' '}
          <span className="text-primaryColor">
            {calculateScore()} / {questions.length}
          </span>
        </p>
      </div>

      <h3 className="text-4xl font-extrabold text-center text-primaryColor mb-10">
        Xem lại kết quả
      </h3>

      <div className="space-y-10">
        {questions.map((question, index) => {
          const isUserCorrect =
            selectedAnswers[question.id] === question.correctAnswerId

          return (
            <div
              key={question.id}
              className="p-8 rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 space-y-6 border border-gray-200"
            >
              {/* Câu hỏi */}
              <p className="font-semibold text-2xl text-gray-800">
                {index + 1}. {question.question}
              </p>

              <div className="flex flex-col gap-4">
                {question.options.map((option) => {
                  const isCorrect = option.id === question.correctAnswerId
                  const isSelected = selectedAnswers[question.id] === option.id

                  let statusStyle = 'bg-gray-50 border-gray-300 text-gray-700'

                  if (isUserCorrect) {
                    if (isCorrect) {
                      statusStyle =
                        'bg-green-100 border-green-500 text-green-800'
                    }
                  } else if (isSelected && !isCorrect) {
                    statusStyle = 'bg-red-100 border-red-500 text-red-800'
                  } else if (isCorrect) {
                    statusStyle = 'bg-green-50 border-green-400 text-green-600'
                  }

                  return (
                    <div
                      key={option.id}
                      className={`flex items-center p-5 rounded-xl border transition-all duration-300 text-lg font-medium ${statusStyle}`}
                    >
                      <Radio checked={isSelected} disabled />
                      <span className="ml-3">{option.text}</span>
                    </div>
                  )
                })}
              </div>

              <div className="text-right mt-4">
                {isUserCorrect ? (
                  <p className="text-green-600 font-semibold">
                    ✅ Trả lời đúng
                  </p>
                ) : (
                  <p className="text-red-500 font-semibold">❌ Trả lời sai</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
