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
import { Upload } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import ReactTypingEffect from 'react-typing-effect'
import { axiosApi } from '../network/api/api'
import { usePostImgMutation } from '../network/api/service'
import { LANGUAGES, SUMMARY_OPTIONS } from '../utils/const'

export default function SummaryImage() {
  const [fileName, setFileName] = useState('')
  const [fileContent, setFileContent] = useState('')
  const [summary, setSummary] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const [updateIMG] = usePostImgMutation()

  const allowedImages = ['image/png', 'image/jpeg', 'image/jpg']

  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      language: 'vi',
      summaryOption: 'concise',
    },
  })

  const wordCount = useMemo(() => {
    return fileContent ? (fileContent.match(/[^\s\d\p{P}]+/gu) || []).length : 0
  }, [fileContent])

  const summaryWordCount = useMemo(() => {
    return summary ? (summary.match(/[^\s\d\p{P}]+/gu) || []).length : 0
  }, [summary])

  const createFormData = (file, fieldName) => {
    const formData = new FormData()
    formData.append(fieldName, file)
    return formData
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const isImage = allowedImages.includes(file.type)

    if (!isImage) {
      toast.warning('Chỉ chấp nhận hình ảnh (PNG, JPG, JPEG)')
      return
    }

    setFileName(file.name)
    setIsLoading(true)
    setSummary('')
    setFileContent('')

    try {
      const formData = createFormData(file, 'file')

      const response = await updateIMG(formData).unwrap()

      if (response?.text) {
        setFileContent(response.text)
        toast.success('Đã trích xuất nội dung, hãy chọn ngôn ngữ và tóm tắt!')
      } else {
        toast.error('Không nhận diện được nội dung từ ảnh.')
      }
    } catch (error) {
      console.error('Lỗi tải file:', error)
      toast.error('Không thể tải ảnh lên. Vui lòng thử lại!')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSummarize = useCallback(
    async (formValues) => {
      const { language, summaryOption } = formValues

      if (!fileContent?.trim()) {
        toast.error('Không có nội dung để tóm tắt!')
        return
      }

      setIsLoading(true)
      setSummary('')

      try {
        const response = await axiosApi.summarizeText({
          text: fileContent,
          language,
          summaryOption,
        })

        if (response.success && response.data) {
          setSummary(response.data)
          toast.success('Tóm tắt thành công!')
        } else {
          toast.error('Không có kết quả tóm tắt.')
        }
      } catch (error) {
        console.error('Lỗi:', error)
        toast.error('Đã xảy ra lỗi khi tóm tắt nội dung!')
      } finally {
        setIsLoading(false)
      }
    },
    [fileContent],
  )

  const handleClear = () => {
    setFileName('')
    setFileContent('')
    setSummary('')
    reset({
      language: 'vi',
      summaryOption: 'concise',
    })
  }

  return (
    <Box className="min-h-screen flex justify-center items-center bg-gradient-to-r from-cyan-50 to-sky-100 p-10 font-sans">
      {isLoading && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
          <CircularProgress size={50} thickness={5} color="info" />
        </div>
      )}
      <Paper
        elevation={4}
        className="max-w-6xl w-full mx-auto rounded-3xl p-8 shadow-lg bg-white border border-cyan-200 transition-all"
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
          <span className="leading-tight">Tóm tắt hình ảnh</span>
        </Typography>

        <Box className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          {/* Left Column */}
          <Box
            component="form"
            onSubmit={handleSubmit(handleSummarize)}
            className="space-y-6"
          >
            <Box className="flex justify-between items-center text-cyan-600">
              <Typography variant="subtitle1" className="font-semibold">
                📤 Tải ảnh lên
              </Typography>
            </Box>

            <label
              htmlFor="dropzone-file"
              className={`flex flex-col items-center justify-center w-full h-56 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                fileName ? 'border-cyan-400 bg-cyan-50' : 'border-gray-300'
              } hover:border-cyan-400`}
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
                      className="!rounded-xl !border !border-cyan-400 bg-white"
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
                      className="!rounded-xl !border !border-cyan-400 bg-white"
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
                sx={{
                  background: 'linear-gradient(to right, #06B6D4, #0E7490)',
                  color: '#fff',
                  fontWeight: 'bold',
                  paddingX: 4,
                  paddingY: 1.5,
                  borderRadius: 9999,
                  boxShadow: '0px 10px 20px rgba(6, 182, 212, 0.5)',
                  textTransform: 'none',
                  '&:hover': {
                    transform: 'translateY(-2px) scale(1.02)',
                    background: 'linear-gradient(to right, #0E7490, #155e75)',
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

          {/* Right Column */}
          <Box className="border-l-4 border-cyan-300 px-8 py-8 bg-gradient-to-br from-white to-cyan-50 rounded-2xl shadow-md space-y-6 transition-all animate-slide-in-right">
            {fileContent && (
              <Box className="flex justify-between text-gray-600 text-sm font-medium mb-4">
                <div>
                  📝 Số từ gốc: <strong>{wordCount}</strong>
                </div>
                <div>
                  ✨ Số từ tóm tắt: <strong>{summaryWordCount}</strong>
                </div>
              </Box>
            )}

            {summary ? (
              <Box className="space-y-6">
                <Box className="flex justify-between items-center">
                  <Typography
                    variant="subtitle1"
                    className="text-cyan-700 font-bold"
                  >
                    ✨ Kết quả tóm tắt
                  </Typography>
                  <Box className="flex space-x-2">
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        navigator.clipboard.writeText(summary)
                        toast.success('Đã sao chép kết quả!')
                      }}
                      sx={{
                        minWidth: '36px',
                        padding: '6px',
                        color: '#06B6D4',
                        borderColor: '#06B6D4',
                        '&:hover': {
                          backgroundColor: '#CFFAFE',
                          borderColor: '#0891B2',
                        },
                      }}
                    >
                      <ContentCopyIcon fontSize="small" />
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleClear}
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
                  <ReactTypingEffect
                    text={[summary]}
                    speed={7}
                    eraseDelay={1000000}
                    typingDelay={500}
                  />
                </Paper>
              </Box>
            ) : fileContent ? (
              <Box className="space-y-4 text-[#0E7490]">
                <Typography variant="h6" className="font-semibold">
                  Văn bản trích xuất từ ảnh 📄
                </Typography>
                <Paper
                  elevation={1}
                  className="p-4 rounded-md bg-white text-gray-700 whitespace-pre-line shadow-sm"
                >
                  {fileContent}
                </Paper>
              </Box>
            ) : (
              <Box className="space-y-4 text-[#0E7490]">
                <Typography variant="h6" className="font-semibold">
                  Hướng dẫn sử dụng 📚
                </Typography>
                <ul className="list-decimal list-inside space-y-2 text-gray-600 text-sm">
                  <li>Tải ảnh có chứa văn bản cần trích xuất</li>
                  <li>Chọn ngôn ngữ và kiểu tóm tắt</li>
                  <li>
                    Nhấn nút <strong className="text-[#0E7490]">Tóm tắt</strong>{' '}
                    để nhận kết quả
                  </li>
                </ul>
              </Box>
            )}
          </Box>
        </Box>
      </Paper>
    </Box>
  )
}
