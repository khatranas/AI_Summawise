import { useState } from 'react'
import { toast } from 'react-toastify'
import {
  useGetSumarizeYoutubeQuery,
  useGetYoutubeTranscriptQuery,
} from '../network/api/service'

export default function SumarizeYoutube() {
  const [videoInput, setVideoInput] = useState('')
  const [videoId, setVideoId] = useState('')
  const [showTranscript, setShowTranscript] = useState(false)

  const extractVideoId = (url) => {
    if (!url) return ''
    if (url.length === 11 && !url.includes('/')) {
      return url
    }
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : url
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const extractedId = extractVideoId(videoInput)
    setVideoId(extractedId)
  }

  const { data: transcriptData, isLoading: isTranscriptLoading } =
    useGetYoutubeTranscriptQuery(videoId, { skip: !videoId })

  const {
    data: summaryData,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    error: summaryError,
  } = useGetSumarizeYoutubeQuery(videoId, { skip: !videoId })

  const isLoading = isTranscriptLoading || isSummaryLoading

  const handleCopy = () => {
    if (summaryData?.summary) {
      navigator.clipboard.writeText(summaryData.summary)
      toast.success('Đã sao chép nội dung!')
    }
  }

  return (
    <div className="container mx-auto max-w-4xl p-6 my-20 bg-white rounded-3xl shadow-2xl border border-gray-100">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primaryColor mb-4">
          Tóm tắt video từ Youtube
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Nắm bắt ý chính của video Youtube chỉ trong vài giây. Miễn phí và dễ
          sử dụng!
        </p>
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="mb-12">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={videoInput}
            onChange={(e) => setVideoInput(e.target.value)}
            placeholder="Dán link Youtube vào đây..."
            className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-base shadow-sm placeholder-gray-400"
          />
          <button
            type="submit"
            className={`flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 shadow-md ${
              isLoading && 'opacity-50 cursor-not-allowed'
            }`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l5-5-5-5v4a12 12 0 00-12 12h4z"
                  ></path>
                </svg>
                Đang xử lý...
              </>
            ) : (
              'Tóm tắt ngay'
            )}
          </button>
        </div>
      </form>

      {/* Loading indicator */}
      {isLoading && (
        <div className="flex justify-center py-10">
          <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-purple-600"></div>
        </div>
      )}

      {/* Kết quả tóm tắt và transcript */}
      {videoId && transcriptData && summaryData && !isLoading && (
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Video preview */}
            <div className="w-full md:w-2/5">
              <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-2xl shadow-lg border border-gray-200">
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-2xl"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Transcript preview */}
            <div className="w-full md:w-3/5">
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 shadow">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">
                    Nội dung video
                  </h2>
                  <span className="text-xs text-gray-500">
                    {transcriptData.transcript.split(/\s+/).length} từ
                  </span>
                </div>
                <div className="text-gray-700 max-h-[200px] overflow-y-auto border border-gray-100 rounded-lg p-4 bg-white text-sm leading-relaxed">
                  <p className="whitespace-pre-line">
                    {transcriptData.transcript}
                  </p>
                </div>
                <div className="text-center mt-4">
                  <button
                    className="text-purple-600 hover:text-purple-800 text-sm flex items-center justify-center gap-1 transition"
                    onClick={() => setShowTranscript(!showTranscript)}
                  >
                    <span>
                      {showTranscript ? 'Thu gọn nội dung' : 'Xem thêm toàn bộ'}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 transition-transform duration-300 ${
                        showTranscript ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200 shadow">
            <h3 className="text-lg font-bold text-purple-700 mb-4">
              Tóm tắt nội dung video
            </h3>
            <div className="text-gray-700 text-sm leading-relaxed">
              <p>{summaryData.summary}</p>
            </div>
            <div className="flex gap-4 justify-start mt-5">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm shadow transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
                  />
                </svg>
                Sao chép nội dung
              </button>
            </div>
          </div>

          {/* Full transcript */}
          {showTranscript && (
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Toàn bộ transcript video
              </h3>
              <div className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">
                {transcriptData.transcript}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error message */}
      {isSummaryError && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mt-8 text-sm shadow">
          <p>
            Đã xảy ra lỗi:{' '}
            {summaryError?.message ||
              'Không thể tóm tắt video, vui lòng thử lại.'}
          </p>
        </div>
      )}
    </div>
  )
}
