import { useState } from 'react'
import {
  useGetSumarizeYoutubeQuery,
  useGetYoutubeTranscriptQuery,
} from '../network/api/service'

export default function SumarizeYoutube() {
  const [videoInput, setVideoInput] = useState('')
  const [videoId, setVideoId] = useState('')
  const [showTranscript, setShowTranscript] = useState(false)

  // Hàm trích xuất video ID từ URL YouTube
  const extractVideoId = (url) => {
    if (!url) return ''

    // Nếu đã là ID (11 ký tự không có dấu /)
    if (url.length === 11 && !url.includes('/')) {
      return url
    }

    // Xử lý URL đầy đủ
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : url
  }

  // Xử lý khi form được submit
  const handleSubmit = (e) => {
    e.preventDefault()
    const extractedId = extractVideoId(videoInput)
    setVideoId(extractedId)
  }

  // Sử dụng hooks để gọi API
  const { data: transcriptData, isLoading: isTranscriptLoading } =
    useGetYoutubeTranscriptQuery(videoId, { skip: !videoId })

  const {
    data: summaryData,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
    error: summaryError,
  } = useGetSumarizeYoutubeQuery(videoId, { skip: !videoId })

  const isLoading = isTranscriptLoading || isSummaryLoading

  // Hàm copy nội dung tóm tắt
  const handleCopy = () => {
    if (summaryData?.summary) {
      navigator.clipboard.writeText(summaryData.summary)
      alert('Đã sao chép vào clipboard!')
    }
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 bg-white rounded-lg shadow-md">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Tóm tắt video Youtube bằng AI
        </h1>
        <p className="text-gray-600 mt-2">
          Tóm tắt nội dung video Youtube bằng AI, giúp bạn nắm các ý chính trong
          video nhanh chóng. Sử dụng miễn phí!
        </p>
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={videoInput}
            onChange={(e) => setVideoInput(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="flex-grow p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 px-4 rounded-md transition-colors duration-200"
            disabled={isLoading}
          >
            {isLoading ? 'Đang xử lý...' : 'Summarize'}
          </button>
        </div>
      </form>

      {/* Loading indicator */}
      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* Video preview and transcript results */}
      {videoId && transcriptData && summaryData && !isLoading && (
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Video preview */}
            <div className="w-full md:w-2/5">
              <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Transcript content with scroll */}
            <div className="w-full md:w-3/5">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-medium">
                    Nội dung đầy đủ của video
                  </h2>
                  <span className="text-xs text-gray-500">
                    Số từ: {transcriptData.transcript.split(/\s+/).length}
                  </span>
                </div>

                <div className="text-gray-700 max-h-[200px] overflow-y-auto mb-2 border border-gray-200 rounded p-2 bg-white">
                  <p className="whitespace-pre-line">
                    {transcriptData.transcript}
                  </p>
                </div>

                {/* Show more/less toggle */}
                <div className="text-center mt-2">
                  <button
                    className="text-blue-500 text-sm flex items-center justify-center w-full"
                    onClick={() => setShowTranscript(!showTranscript)}
                  >
                    <span>{showTranscript ? 'Thu gọn' : 'Xem thêm'}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 ml-1 transform ${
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
        </div>
      )}

      {/* Summary section (always shown if data is available) */}
      {videoId && summaryData && !isLoading && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-medium mb-3">Tóm tắt nội dung video</h3>
          <div className="text-gray-600">
            <p>{summaryData.summary}</p>
          </div>

          {/* Copy and Write Article buttons */}
          <div className="flex gap-2 justify-start mt-4">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-md text-sm"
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
              Copy
            </button>
          </div>
        </div>
      )}

      {/* Full transcript section (only shown when "Xem thêm" is clicked) */}
      {videoId && transcriptData && showTranscript && !isLoading && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-medium mb-3">
            Nội dung toàn bộ của video
          </h3>
          <div className="text-gray-600 whitespace-pre-line">
            {transcriptData.transcript}
          </div>
        </div>
      )}

      {/* Error message */}
      {isSummaryError && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">
          <p>
            Đã xảy ra lỗi: {summaryError?.message || 'Không thể tóm tắt video'}
          </p>
        </div>
      )}
    </div>
  )
}
