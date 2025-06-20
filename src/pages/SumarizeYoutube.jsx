import { CircularProgress, Typography } from '@mui/material'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { usePostYoutubeSummaryMutation } from '../network/api/service'
import { languages } from '../utils/const'

export default function SummarizeYoutube() {
  const [videoInput, setVideoInput] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('vi')
  const [showTranscript, setShowTranscript] = useState(false)
  const [postYoutubeSummary, { data, isLoading }] =
    usePostYoutubeSummaryMutation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!videoInput) {
      toast.error('Vui lòng nhập link Youtube!')
      return
    }
    const payload = {
      videoLink: videoInput,
      language: selectedLanguage,
    }

    try {
      await postYoutubeSummary(payload).unwrap()
      toast.success('Tóm tắt video thành công!')
      setShowTranscript(false)
    } catch (err) {
      console.error('Tóm tắt thất bại:', err)
      toast.error('Có lỗi xảy ra khi tóm tắt video!')
    }
  }

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text || '')
    toast.success('Đã sao chép nội dung!')
  }

  return (
    <div className="bg-gray-50 min-h-screen py-20 px-4">
      {isLoading && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
          <CircularProgress size={50} thickness={5} color="info" />
        </div>
      )}
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Tiêu đề */}

        <div className="text-center space-y-3">
          <Typography
            variant="h3"
            align="center"
            className="flex justify-center items-center gap-3 mb-8 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primaryColor via-primaryDark to-cyan-600 animate-fade-in drop-shadow-lg"
          >
            {/* Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              viewBox="0 0 21 21"
              className="text-primaryColor transition-transform duration-300 hover:scale-110"
            >
              <g
                fill="none"
                fillRule="evenodd"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7.5 4.5h-2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-2" />
                <path d="M8.5 3.5h4a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2m1 5h5m-5 3h5m-5 3h5m-8-6h1m-1 3h1m-1 3h1" />
              </g>
            </svg>

            {/* Text */}
            <span className="leading-tight">Tóm tắt video youtube</span>
          </Typography>

          <p className="text-gray-500 text-lg">
            Hiểu nội dung video nhanh chóng & chính xác.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1 space-y-4">
            <input
              type="text"
              value={videoInput}
              onChange={(e) => setVideoInput(e.target.value)}
              placeholder="Dán link Youtube tại đây..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primaryColor shadow-sm placeholder-gray-400 text-base"
            />

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-600">
                Ngôn ngữ tóm tắt
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-primaryColor text-sm"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className={`w-full flex justify-center items-center gap-2 bg-primaryColor hover:bg-primaryDark text-white py-3 rounded-lg font-semibold transition ${isLoading && 'opacity-50 cursor-not-allowed'
                }`}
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
                'Tóm tắt ngay'
              )}
            </button>
          </div>

          {/* Preview video */}
          <div className="md:col-span-2">
            <div className="relative pb-[50%] h-0 overflow-hidden rounded-2xl border border-gray-200 shadow-md bg-gray-200">
              {data?.videoInfo?.id ? (
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${data.videoInfo.id}`}
                  frameBorder="0"
                  allowFullScreen
                  title={data.videoInfo.title}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                  Hiển thị video sau khi tóm tắt
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Transcript + Summary */}
        {data && !isLoading && (
          <div className="space-y-8">
            {/* Nội dung video (transcript) */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800">
                  Nội dung video
                </h2>
                <span className="text-xs text-gray-500">
                  {data.transcript.split(/\s+/).length} từ
                </span>
              </div>

              <div className="text-gray-700 text-sm leading-relaxed max-h-[200px] overflow-y-auto border border-gray-100 rounded-lg p-4 bg-gray-50">
                {showTranscript
                  ? data.transcript
                  : `${data.transcript.slice(0, 300)}${data.transcript.length > 300 ? '...' : ''
                  }`}
              </div>

              {data.transcript.length > 300 && (
                <div className="text-center">
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="text-primaryColor hover:text-primaryDark text-sm flex items-center gap-1"
                  >
                    {showTranscript ? 'Thu gọn' : 'Xem thêm'}
                  </button>
                </div>
              )}

              {/* Nút sao chép nội dung transcript */}
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => handleCopy(data.transcript)}
                  className="flex items-center gap-2 bg-primaryColor hover:bg-primaryDark text-white px-4 py-2 rounded-lg text-sm shadow transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 21 21"
                  >
                    <g
                      fill="none"
                      fillRule="evenodd"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.5 14.5v-7l-5-5h-5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2" />
                      <path d="M3.5 4.5v10a4 4 0 0 0 4 4h8m-3-16v3a2 2 0 0 0 2 2h3" />
                    </g>
                  </svg>
                  Sao chép
                </button>
              </div>
            </div>

            {/* Tóm tắt nội dung */}
            <div className="bg-primaryDark/10 rounded-3xl shadow-lg border border-primaryDark/30 p-6 space-y-4">
              <h2 className="text-lg font-bold text-primaryColor">
                Tóm tắt nội dung
              </h2>

              <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
                {/* Tiêu đề tóm tắt */}
                {data.summary?.title && (
                  <h3 className="text-lg font-semibold text-primaryDark">
                    📌 {data.summary.title}
                  </h3>
                )}

                {/* Đoạn overview mở đầu */}
                {data.summary?.overview && <p>{data.summary.overview}</p>}

                {/* Các phần section */}
                {Array.isArray(data.summary?.sections) &&
                  data.summary.sections.map((section, index) => (
                    <div key={index} className="space-y-1">
                      <h4 className="font-semibold">
                        {section.emoji || '📝'} {section.heading}
                      </h4>
                      <p>{section.content}</p>
                    </div>
                  ))}

                {/* Kết luận */}
                {data.summary?.conclusion && (
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-semibold text-primaryDark">📚 Kết luận</h4>
                    <p>{data.summary.conclusion}</p>
                  </div>
                )}
              </div>


              <div className="flex justify-end">
                <button
                  onClick={() => handleCopy(data.summary?.overview)}
                  className="flex items-center gap-2 bg-primaryColor hover:bg-primaryDark text-white px-4 py-2 rounded-lg text-sm shadow transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 21 21"
                  >
                    <g
                      fill="none"
                      fillRule="evenodd"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.5 14.5v-7l-5-5h-5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2" />
                      <path d="M3.5 4.5v10a4 4 0 0 0 4 4h8m-3-16v3a2 2 0 0 0 2 2h3" />
                    </g>
                  </svg>
                  Sao chép
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
