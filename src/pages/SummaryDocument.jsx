import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import {
  Box,
  Button,
  CircularProgress,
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

export const SummaryDocument = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [summary, setSummary] = useState('')
  const [showInstructions, setShowInstructions] = useState(true)

  const { control, handleSubmit, watch, resetField } = useForm({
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
    <Box className="min-h-screen bg-gradient-to-r from-violet-50 to-purple-100 p-10 font-sans">
      <Paper
        elevation={4}
        className="max-w-6xl mx-auto rounded-3xl p-8 shadow-lg bg-white border border-violet-200 transition-all"
      >
        <Typography
          variant="h3"
          align="center"
          className="font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500 animate-fade-in"
        >
          ✨ Tóm tắt văn bản ✨
        </Typography>
        <form onSubmit={handleSubmit(handleSummarize)}>
          <Box className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            {/* Left Column */}
            <Box className="space-y-6">
              <Box className="flex justify-between items-center text-purple-600">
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
                      className="rounded-xl shadow-sm border border-violet-300 focus:ring-2 focus:ring-violet-400 transition-all"
                    />
                  )}
                />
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
                    startIcon={isLoading && <CircularProgress size={20} />}
                    sx={{
                      background: 'linear-gradient(to right, #7C3AED, #A855F7)',
                      color: '#fff',
                      fontWeight: 'bold',
                      paddingX: 3,
                      paddingY: 1.5,
                      borderRadius: 9999,
                      boxShadow: '0px 10px 15px rgba(124, 58, 237, 0.4)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        background:
                          'linear-gradient(to right, #6D28D9, #9333EA)',
                        boxShadow: '0px 15px 25px rgba(124, 58, 237, 0.6)',
                      },
                    }}
                  >
                    {isLoading ? 'Đang xử lý...' : '🚀 TÓM TẮT'}
                  </Button>
                </Box>
              </Box>
            </Box>
            {/* Right Column */}
            <Box className="border-l-4 border-violet-300 px-8 py-8 bg-gradient-to-br from-white to-violet-50 rounded-2xl shadow-md space-y-6 transition-all animate-slide-in-right">
              {showInstructions ? (
                <Box className="space-y-4 text-violet-600">
                  <Typography variant="h6" className="font-semibold">
                    Hướng dẫn tóm tắt 🔎
                  </Typography>
                  <ul className="list-decimal list-inside space-y-2 text-gray-600 text-sm">
                    <li>Nhập dữ liệu vào ô bên trái</li>
                    <li>Chọn tùy chọn tóm tắt phù hợp</li>
                    <li>
                      Bấm <strong className="text-violet-600">Tóm Tắt</strong>{' '}
                      và đợi kết quả
                    </li>
                  </ul>
                </Box>
              ) : (
                <Box className="space-y-6">
                  <Box className="flex justify-between items-center">
                    <Typography
                      variant="subtitle1"
                      className="text-violet-700 font-bold"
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
                          color: '#7C3AED',
                          borderColor: '#7C3AED',
                          '&:hover': {
                            backgroundColor: '#F3E8FF',
                            borderColor: '#6D28D9',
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
