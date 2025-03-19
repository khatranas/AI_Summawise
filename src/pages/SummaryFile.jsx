import {
  Box,
  Button,
  CardContent,
  CircularProgress,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Typography,
} from '@mui/material'
import { Copy, FileText, Trash2, Upload, XCircle } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import ReactTypingEffect from 'react-typing-effect'
import TextArea from '../common/Input/CustomTextArea'
import { axiosApi } from '../network/api/api'
import { usePostImgMutation } from '../network/api/service'
import { LANGUAGES, SUMMARY_OPTIONS, TEXT_LIMITS } from '../utils/const'

export const SummaryFile = () => {
  const [summary, setSummary] = useState('')
  const [showInstructions, setShowInstructions] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [fileName, setFileName] = useState('')
  const [updateIMG] = usePostImgMutation()
  const [fileContent, setFileContent] = useState('')

  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      content: '',
      language: 'vi',
      summaryOption: 'concise',
    },
  })

  const content = watch('content')
  const selectedLanguage = watch('language')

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
  const textWordCount = useMemo(() => {
    return fileContent ? (fileContent.match(/[^\s\d\p{P}]+/gu) || []).length : 0
  }, [fileContent])

  const handleSummarize = useCallback(
    async (data) => {
      const textToSummarize = fileContent
      if (!textToSummarize?.trim()) {
        toast.error('Vui lòng tải tệp lên!')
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
          setSummary('Không có kết quả tóm tắt.')
        }
      } catch (error) {
        console.error('Lỗi:', error)
        toast.error('Đã xảy ra lỗi khi tóm tắt văn bản!')
      } finally {
        setIsLoading(false)
      }
    },
    [fileContent, textStats],
  )

  const handleClearSummary = () => {
    setSummary('')
    setShowInstructions(true)
    setFileName('')
    setFileContent('')
  }
  const handleCopySummary = () => {
    if (!summary) return
    navigator.clipboard.writeText(summary)
    toast.success('Đã sao chép kết quả tóm tắt!')
  }

  const summaryWordCount = useMemo(() => {
    return summary ? (summary.match(/[^\s\d\p{P}]+/gu) || []).length : 0
  }, [summary])

  const allowedDocs = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ]

  const createFormData = (file, fieldName) => {
    const formData = new FormData()
    formData.append(fieldName, file)
    return formData
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const isDoc = allowedDocs.includes(file.type)
    if (!isDoc) {
      toast.warning('Chỉ chấp nhận file PDF hoặc DOC')
      return
    }
    setFileName(file.name)
    try {
      const formData = createFormData(file, 'file')
      const response = isDoc
        ? await axiosApi.uploadFileText(formData)
        : await updateIMG(formData).unwrap()

      setFileContent(response.text || '')
    } catch (error) {
      setFileContent('')
      console.error('Lỗi tải file:', error)
      toast.error('Không thể tải file. Vui lòng thử lại!')
    }
  }

  return (
    <Box className="min-h-screen flex justify-center items-center bg-gradient-to-r from-violet-50 to-purple-100 p-10 font-sans">
      <Paper
        elevation={4}
        className="max-w-6xl w-full mx-auto rounded-3xl p-8 shadow-lg bg-white border border-violet-200 transition-all"
      >
        <Typography
          variant="h3"
          align="center"
          className="font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-fuchsia-500 to-indigo-500 animate-fade-in-up drop-shadow-md"
        >
          ✨ Tóm tắt tài liệu ✨
        </Typography>

        <form onSubmit={handleSubmit(handleSummarize)}>
          <Box className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-7">
            <Box className="flex flex-col gap-6">
              <div className="flex justify-between items-center mb-3 text-primaryColor">
                <Typography
                  variant="subtitle1"
                  className="font-semibold text-gray-700"
                >
                  Văn bản nguồn
                </Typography>
                <span className="text-sm font-medium text-gray-600">
                  {`${textWordCount} từ`}
                </span>
              </div>
              <CardContent className="p-0">
                <label
                  htmlFor="dropzone-file"
                  className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-violet-300 rounded-2xl cursor-pointer bg-white hover:bg-violet-50 transition-all duration-300"
                >
                  <div className="flex flex-col items-center justify-center space-y-1">
                    <Upload className="w-8 h-8 text-violet-400 mb-1" />
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-violet-600">
                        Nhấn để tải lên
                      </span>{' '}
                      hoặc kéo & thả
                    </p>
                    <p className="text-xs text-gray-400">
                      Hỗ trợ file PDF, DOC
                    </p>
                  </div>
                  <input
                    id="dropzone-file"
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx"
                  />
                </label>
                {fileName && (
                  <div className="mt-4 flex justify-between items-center bg-violet-50 border border-violet-100 rounded-lg p-3 text-sm shadow-inner">
                    <div className="flex items-center gap-2 text-violet-700">
                      <FileText className="text-violet-500" size={18} />
                      <span className="truncate max-w-xs">{fileName}</span>
                    </div>
                    <button
                      onClick={() => {
                        setFileName('')
                        setFileContent('')
                      }}
                      className="text-red-500 hover:text-red-600 transition-all"
                    >
                      <XCircle size={20} />
                    </button>
                  </div>
                )}
              </CardContent>
              <Controller
                name="content"
                control={control}
                render={({ field }) => (
                  <TextArea
                    {...field}
                    value={fileContent}
                    label="Tài liệu cần tóm tắt"
                    placeholder="Thêm tài liệu cần tóm tắt vào đây..."
                    maxLength={textStats.maxChars}
                    disabled={isLoading}
                    language={selectedLanguage}
                    error={
                      textStats.isOverLimit
                        ? `Văn bản vượt quá ${textStats.maxChars.toLocaleString()} ký tự`
                        : null
                    }
                  />
                )}
              />
              {/* OPTIONS */}
              <Box className="flex flex-col md:flex-row justify-between gap-4">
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
                        className="!rounded-xl !border !border-violet-400 bg-white"
                        MenuProps={{
                          PaperProps: { style: { maxHeight: 200 } },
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
                        className="!rounded-xl !border !border-violet-400 bg-white"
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

              {/* BUTTON */}
              <Box className="text-right">
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isLoading}
                  startIcon={isLoading && <CircularProgress size={20} />}
                  sx={{
                    background: 'linear-gradient(to right, #7C3AED, #A855F7)',
                    color: '#fff',
                    fontWeight: 'bold',
                    paddingX: 4,
                    paddingY: 1.5,
                    borderRadius: 9999,
                    boxShadow: '0px 10px 20px rgba(124, 58, 237, 0.5)',
                    textTransform: 'none',
                    '&:hover': {
                      transform: 'translateY(-2px) scale(1.02)',
                      background: 'linear-gradient(to right, #6D28D9, #9333EA)',
                      boxShadow: '0px 15px 30px rgba(124, 58, 237, 0.7)',
                    },
                  }}
                >
                  {isLoading ? 'Đang xử lý...' : '🚀 TÓM TẮT'}
                </Button>
              </Box>
            </Box>
            <Box className="border-l-4 pl-8 border-violet-400 bg-white/70 rounded-xl shadow-xl py-6 space-y-6 transition-all duration-300">
              {showInstructions ? (
                <Box className="text-primaryColor space-y-4 animate-fade-in">
                  <Typography
                    variant="h6"
                    className="font-semibold text-violet-700"
                  >
                    Hướng dẫn sử dụng
                  </Typography>
                  <ul className="list-decimal list-inside space-y-2 text-gray-600 text-sm">
                    <li>Tải tài liệu lên.</li>
                    <li>Chọn ngôn ngữ và kiểu tóm tắt.</li>
                    <li>
                      Nhấn <strong className="text-violet-700">Tóm Tắt</strong>{' '}
                      để nhận kết quả.
                    </li>
                  </ul>
                </Box>
              ) : (
                <Box className="space-y-6 animate-fade-in-up">
                  <Box className="flex justify-between items-center">
                    <Typography
                      variant="subtitle1"
                      className="font-semibold text-gray-800"
                    >
                      Kết quả tóm tắt ({summaryWordCount} từ)
                    </Typography>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleCopySummary}
                        variant="outlined"
                        size="small"
                        startIcon={<Copy size={16} />}
                        className="border-violet-500 text-violet-500 hover:bg-violet-500 hover:text-white transition-all"
                      >
                        Sao chép
                      </Button>
                      <Button
                        onClick={handleClearSummary}
                        variant="outlined"
                        size="small"
                        startIcon={<Trash2 size={16} />}
                        color="error"
                        className="hover:bg-red-50 transition-all"
                      >
                        Xóa
                      </Button>
                    </div>
                  </Box>

                  <Paper
                    elevation={3}
                    className="p-6 rounded-xl bg-gradient-to-br from-white/80 to-violet-50 text-gray-700 shadow-lg min-h-[150px] relative border border-violet-100"
                  >
                    {summary ? (
                      <ReactTypingEffect
                        text={[summary]}
                        speed={20}
                        eraseDelay={1000000}
                        typingDelay={300}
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
