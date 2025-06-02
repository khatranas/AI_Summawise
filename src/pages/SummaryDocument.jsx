import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import {
  Box,
  Button,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Typography,
} from '@mui/material'
import { useCallback, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import ReactTypingEffect from 'react-typing-effect'
import TextArea from '../common/Input/CustomTextArea'
import { axiosApi } from '../network/api/api'
import { LANGUAGES, SUMMARY_OPTIONS, TEXT_LIMITS } from '../utils/const'
import SpeechToText from '../components/speedTotext/SpeechToText'

export const SummaryDocument = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [summary, setSummary] = useState('')
  const [showInstructions, setShowInstructions] = useState(true)

  const { control, handleSubmit, watch, resetField, setValue } = useForm({
    defaultValues: {
      content: '',
      language: 'vi',
      summaryOption: 'concise',
    },
  })

  const selectedLanguage = watch('language')
  const content = watch('content')

  const textStats = useMemo(() => {
    const maxChars =
      TEXT_LIMITS.MAX_CHARS[selectedLanguage] || TEXT_LIMITS.MAX_CHARS.default
    const tokensPerChar =
      TEXT_LIMITS.TOKENS_PER_CHAR[selectedLanguage] ||
      TEXT_LIMITS.TOKENS_PER_CHAR.default
    const charCount = content?.length || 0
    const wordCount = content?.trim().split(/\s+/).filter(Boolean).length || 0
    const estimatedTokens = Math.ceil(charCount * tokensPerChar)

    return {
      charCount,
      wordCount,
      estimatedTokens,
      maxChars,
      isOverLimit: charCount > maxChars,
    }
  }, [content, selectedLanguage])

  // Handler cho việc nhận transcript từ SpeechToText
  const handleTranscriptChange = useCallback(
    (text) => {
      setValue('content', text)
    },
    [setValue]
  )

  const handleSummarize = useCallback(
    async (data) => {
      const textToSummarize = data.content
      if (!textToSummarize?.trim()) {
        toast.error('Vui lòng nhập văn bản!')
        return
      }
      if (textStats.isOverLimit) {
        toast.error(
          `Văn bản vượt quá giới hạn ${textStats.maxChars.toLocaleString()} ký tự!`,
        )
        return
      }
      setIsLoading(true)
      setSummary('')
      setShowInstructions(false)
      try {
        const response = await axiosApi.summarizeText({
          text: textToSummarize,
          language: data.language,
        })
        if (response.success && response.data) {
          setSummary(response.data)
          toast.success('Tóm tắt thành công!')
        } else {
          setSummary('')
          toast.error('Không có kết quả tóm tắt.')
        }
      } catch (error) {
        console.error('Lỗi:', error)
        toast.error('Đã xảy ra lỗi khi tóm tắt văn bản!')
      } finally {
        setIsLoading(false)
      }
    },
    [textStats],
  )

  const summaryWordCount = useMemo(() => {
    return summary ? (summary.match(/[^\s\d\p{P}]+/gu) || []).length : 0
  }, [summary])

  return (
    <Box className="min-h-screen bg-gradient-to-r from-cyan-50 to-sky-100 p-10 font-sans transition-colors duration-300">
      <Paper
        elevation={4}
        className="max-w-6xl mx-auto rounded-3xl p-8 shadow-lg bg-white border border-cyan-200 transition-all"
      >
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
          <span className="leading-tight">Tóm tắt văn bản</span>
        </Typography>

        <form onSubmit={handleSubmit(handleSummarize)}>
          <Box className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            {/* Left Column */}
            <Box className="space-y-6">
              <Box className="flex justify-between items-center text-primaryDark">
                <Typography variant="subtitle1" className="font-semibold">
                  📄 Văn bản nguồn
                </Typography>
                <Typography variant="caption" className="font-medium text-sm">
                  {`${textStats.wordCount} từ`}
                </Typography>
              </Box>

              <Box className="px-2">
                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <TextArea
                      {...field}
                      value={content}
                      label="Văn bản cần tóm tắt"
                      placeholder="Nhập/ dán văn bản cần tóm tắt vào đây..."
                      maxLength={textStats.maxChars}
                      disabled={isLoading}
                      language={selectedLanguage}
                      error={
                        textStats.isOverLimit
                          ? `Văn bản vượt quá ${textStats.maxChars.toLocaleString()} ký tự`
                          : null
                      }
                      className="rounded-xl shadow-sm border border-cyan-300 focus:ring-2 focus:ring-cyan-400 transition-all"
                    />
                  )}
                />

                {/* Speech to Text Integration */}
                <Box className="mt-3 flex justify-end">
                  <SpeechToText 
                    onTranscriptChange={handleTranscriptChange}
                    language={selectedLanguage}
                    disabled={isLoading}
                  />
                </Box>

                <Box className="flex justify-between mt-6 gap-4">
                  {/* Language Select */}
                  <Controller
                    name="language"
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <Typography
                          variant="subtitle2"
                          className="text-gray-700 mb-1 font-medium"
                        >
                          🌐 Ngôn ngữ
                        </Typography>
                        <Select
                          {...field}
                          disabled={isLoading}
                          className="!rounded-xl !border !border-primaryColor"
                          MenuProps={{
                            PaperProps: { style: { maxHeight: 150 } },
                          }}
                        >
                          {LANGUAGES.map((lang) => (
                            <MenuItem key={lang.value} value={lang.value}>
                              <span className="mr-2">{lang.flag}</span>
                              {lang.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  />

                  {/* Summary Option */}
                  <Controller
                    name="summaryOption"
                    control={control}
                    render={({ field }) => (
                      <FormControl fullWidth>
                        <Typography
                          variant="subtitle2"
                          className="text-gray-700 mb-1 font-medium"
                        >
                          ✏️ Kiểu tóm tắt
                        </Typography>
                        <Select
                          {...field}
                          disabled={isLoading}
                          className="!rounded-xl !border !border-primaryColor"
                        >
                          {SUMMARY_OPTIONS.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  />
                </Box>

                <Box className="mt-6 text-right">
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={isLoading}
                    sx={{
                      background: 'linear-gradient(to right, #0E7490, #06B6D4)',
                      color: '#fff',
                      fontWeight: 'bold',
                      paddingX: 2,
                      paddingY: 1.5,
                      borderRadius: 9999,
                      boxShadow: '0px 10px 20px rgba(14, 116, 144, 0.5)',
                      textTransform: 'none',
                      '&:hover': {
                        transform: 'translateY(-2px) scale(1.02)',
                        background:
                          'linear-gradient(to right, #0E7490, #0EA5E9)',
                        boxShadow: '0px 15px 30px rgba(14, 116, 144, 0.7)',
                      },
                    }}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-4 text-white">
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
                      </div>
                    ) : (
                      'Tóm tắt ngay'
                    )}
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Right Column */}
            <Box className="border-l-4 border-cyan-300 px-8 py-8 bg-gradient-to-br from-white to-cyan-50 rounded-2xl shadow-md space-y-6 transition-all animate-slide-in-right">
              {showInstructions ? (
                <Box className="space-y-4 text-primaryColor">
                  <Typography variant="h6" className="font-semibold">
                    Hướng dẫn tóm tắt 🔎
                  </Typography>
                  <ul className="list-decimal list-inside space-y-2 text-gray-600 text-sm">
                    <li>Nhập dữ liệu vào ô bên trái hoặc sử dụng tính năng nhận diện giọng nói</li>
                    <li>Chọn tùy chọn tóm tắt phù hợp</li>
                    <li>
                      Bấm <strong className="text-primaryColor">Tóm Tắt</strong>{' '}
                      và đợi kết quả
                    </li>
                  </ul>
                </Box>
              ) : (
                <Box className="space-y-6">
                  <Box className="flex justify-between items-center">
                    <Typography
                      variant="subtitle1"
                      className="text-primaryDark font-bold"
                    >
                      ✨ Kết quả tóm tắt ({summaryWordCount} từ)
                    </Typography>
                    <Box className="flex space-x-2">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          if (!summary) return
                          navigator.clipboard.writeText(summary)
                          toast.success('Đã sao chép kết quả!')
                        }}
                        sx={{
                          minWidth: '36px',
                          padding: '6px',
                          color: '#0E7490',
                          borderColor: '#0E7490',
                          '&:hover': {
                            backgroundColor: '#E0F2FE',
                            borderColor: '#164E63',
                          },
                        }}
                      >
                        <ContentCopyIcon fontSize="small" />
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setSummary('')
                          resetField('content')
                          setShowInstructions(true)
                          toast.info('Đã xóa kết quả tóm tắt')
                        }}
                        sx={{
                          minWidth: '36px',
                          padding: '6px',
                          color: '#EF4444',
                          borderColor: '#EF4444',
                          '&:hover': {
                            backgroundColor: '#FEE2E2',
                            borderColor: '#DC2626',
                          },
                        }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </Button>
                    </Box>
                  </Box>

                  <Paper
                    elevation={3}
                    className="p-6 rounded-2xl bg-white text-gray-800 shadow-inner min-h-[150px] transition-all"
                  >
                    {summary ? (
                      <ReactTypingEffect
                        text={[summary]}
                        speed={7}
                        eraseDelay={1000000}
                        typingDelay={500}
                      />
                    ) : (
                      <Typography
                        variant="body2"
                        className="text-gray-400 italic"
                      >
                        Chưa có nội dung tóm tắt...
                      </Typography>
                    )}
                  </Paper>
                </Box>
              )}
            </Box>
          </Box>
        </form>
      </Paper>
    </Box>
  )
}