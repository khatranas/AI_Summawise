import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import DeleteIcon from '@mui/icons-material/Delete'
import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Slider,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Upload } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  usePostImgMutation,
  useSpeedToTextMutation,
} from '../network/api/service'

export default function ReadImage() {
  const [convertTextToSpeech, { isSuccess, isError, error, data }] =
    useSpeedToTextMutation()
  const [updateIMG] = usePostImgMutation()
  const [fileName, setFileName] = useState('')
  const [playbackStatus, setPlaybackStatus] = useState('idle')
  const audioRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)

  const generateRandomFileName = () => {
    const timestamp = Date.now()
    return `speech_${timestamp}.mp3`
  }

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      text: '',
      voice: 'nova',
      model: 'tts-1',
      format: 'mp3',
      speed: 1,
      fileName: generateRandomFileName(),
    },
  })

  const speed = watch('speed')
  const text = watch('text')

  useEffect(() => {
    if (isSuccess && data?.audioUrl && audioRef.current) {
      audioRef.current.src = data.audioUrl
      audioRef.current.load()
      toast.success('Tạo giọng nói thành công!')
    }
  }, [isSuccess, data])

  useEffect(() => {
    if (isError) {
      toast.error(
        error?.data?.message ||
          'Đã xảy ra lỗi khi chuyển đổi văn bản thành giọng nói',
      )
    }
  }, [isError, error])

  const playAudio = () => {
    if (audioRef.current) {
      if (playbackStatus === 'playing') {
        audioRef.current.pause()
        setPlaybackStatus('paused')
      } else {
        audioRef.current.play()
        setPlaybackStatus('playing')
      }
    }
  }

  const handleAudioEnded = () => {
    setPlaybackStatus('idle')
  }

  const clearText = () => {
    reset({
      text: '',
      voice: 'nova',
      model: 'tts-1',
      format: 'mp3',
      speed: 1,
      data,
      fileName: generateRandomFileName(),
    })
    setFileName('')
    setPlaybackStatus('idle')
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
    }
  }

  const onSubmit = (formData) => {
    if (!formData.text.trim()) {
      toast.warning('Vui lòng nhập văn bản hoặc tải file lên!')
      return
    }

    const dataToSubmit = {
      ...formData,
      model: 'tts-1',
      format: 'mp3',
      fileName: formData.fileName || generateRandomFileName(),
    }

    convertTextToSpeech(dataToSubmit)
  }

  const createFormData = (file, fieldName) => {
    const formData = new FormData()
    formData.append(fieldName, file)
    return formData
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowedImages = ['image/jpeg', 'image/png', 'image/jpg']

    const isImage = allowedImages.includes(file.type)
    if (!isImage) {
      toast.warning('Chỉ chấp nhận file ảnh JPG, JPEG hoặc PNG.')
      return
    }

    setFileName(file.name)
    setIsLoading(true)
    try {
      const formData = createFormData(file, 'file')

      const response = await updateIMG(formData).unwrap()

      if (response?.text) {
        setValue('text', response.text)
        toast.success('Trích xuất nội dung từ ảnh thành công!')
      } else {
        toast.error('Không trích xuất được nội dung từ ảnh!')
      }
    } catch (error) {
      console.error('Lỗi tải ảnh:', error)
      toast.error('Không thể tải ảnh. Vui lòng thử lại!')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      {isLoading && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
          <CircularProgress size={60} thickness={4} sx={{ color: '#0E7490' }} />
        </div>
      )}

      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          boxShadow: `0 8px 30px rgba(14, 116, 144, 0.15)`,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            display: 'flex',
            alignItems: 'center',
            fontWeight: 600,
            color: '#0E7490',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="35"
            height="35"
            viewBox="0 0 21 21"
          >
            <g
              fill="none"
              fillRule="evenodd"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m10.39 2.615l.11-.004a2.893 2.893 0 0 1 3 2.891V9.5a3 3 0 1 1-6 0V5.613a3 3 0 0 1 2.89-2.998" />
              <path d="M15.5 9.5a5 5 0 0 1-9.995.217L5.5 9.5m5 5v4" />
            </g>
          </svg>
          Chuyển Ảnh Thành Giọng Nói
        </Typography>

        <Typography
          variant="subtitle1"
          color="text.secondary"
          gutterBottom
          sx={{ mb: 3 }}
        >
          Tải lên ảnh chứa văn bản để tự động trích xuất và chuyển thành giọng
          nói.
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Button
            component="label"
            variant="outlined"
            sx={{
              color: '#0E7490',
              borderColor: '#0E7490',
              '&:hover': {
                borderColor: '#06B6D4',
                backgroundColor: `#0E749010`,
              },
            }}
          >
            <Upload style={{ marginRight: 8 }} />
            Tải Ảnh Lên
            <input type="file" hidden onChange={handleFileUpload} />
          </Button>

          {fileName && (
            <Typography sx={{ mt: 1 }} color="text.secondary">
              Đã chọn: {fileName}
            </Typography>
          )}
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ mt: 3 }}
        >
          <Stack spacing={4}>
            {/* TEXT FIELD */}
            <Controller
              name="text"
              control={control}
              rules={{ required: 'Văn bản là bắt buộc' }}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  multiline
                  rows={6}
                  fullWidth
                  label="Văn Bản Của Bạn"
                  placeholder="Nhập văn bản hoặc tải ảnh để tự động điền..."
                  error={!!fieldState.error}
                  helperText={
                    fieldState.error?.message || `${field.value.length} ký tự`
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                    '& label.Mui-focused': {
                      color: '#0E7490',
                    },
                    '& .MuiOutlinedInput-root.Mui-focused fieldset': {
                      borderColor: '#0E7490',
                    },
                  }}
                />
              )}
            />

            {/* VOICE SELECT */}
            <FormControl fullWidth sx={{ textAlign: 'left' }}>
              <InputLabel
                id="voice-select-label"
                sx={{
                  '&.Mui-focused': {
                    color: '#0E7490',
                  },
                }}
              >
                Giọng Nói
              </InputLabel>
              <Controller
                name="voice"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    labelId="voice-select-label"
                    label="Giọng Nói"
                    sx={{
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0E7490',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#06B6D4',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#0E7490',
                      },
                    }}
                  >
                    <MenuItem value="nova">Nova</MenuItem>
                    <MenuItem value="alloy">Alloy</MenuItem>
                    <MenuItem value="echo">Echo</MenuItem>
                    <MenuItem value="fable">Fable</MenuItem>
                    <MenuItem value="onyx">Onyx</MenuItem>
                    <MenuItem value="shimmer">Shimmer</MenuItem>
                  </Select>
                )}
              />
            </FormControl>

            {/* SPEED SLIDER */}
            <Box sx={{ textAlign: 'left' }}>
              <Typography
                id="speed-slider"
                gutterBottom
                sx={{ fontWeight: 500 }}
              >
                Tốc Độ Nói: <span style={{ color: '#0E7490' }}>{speed}x</span>
              </Typography>
              <Controller
                name="speed"
                control={control}
                render={({ field }) => (
                  <Slider
                    {...field}
                    onChange={(_, value) => field.onChange(value)}
                    aria-labelledby="speed-slider"
                    step={0.1}
                    marks
                    min={0.5}
                    max={2.0}
                    valueLabelDisplay="auto"
                    sx={{
                      color: '#0E7490',
                    }}
                  />
                )}
              />
            </Box>

            {/* ACTION BUTTONS */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 2,
              }}
            >
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={isLoading || !text}
                  startIcon={
                    isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                  sx={{
                    minWidth: '180px',
                    backgroundColor: '#0E7490',
                    '&:hover': {
                      backgroundColor: '#06B6D4',
                    },
                  }}
                >
                  {isLoading ? 'Đang Chuyển Đổi...' : 'Chuyển Đổi'}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<DeleteIcon />}
                  onClick={clearText}
                  sx={{
                    color: '#0E7490',
                    borderColor: '#0E7490',
                    '&:hover': {
                      borderColor: '#06B6D4',
                      backgroundColor: `#0E749010`,
                    },
                  }}
                >
                  Xóa
                </Button>
              </Stack>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={
                    playbackStatus === 'playing' ? (
                      <PauseIcon />
                    ) : (
                      <PlayArrowIcon />
                    )
                  }
                  onClick={playAudio}
                  disabled={!isSuccess || !data?.audioUrl}
                  sx={{
                    color: '#0E7490',
                    borderColor: '#0E7490',
                    '&:hover': {
                      borderColor: '#06B6D4',
                      backgroundColor: `#0E749010`,
                    },
                  }}
                >
                  {playbackStatus === 'playing' ? 'Tạm Dừng' : 'Phát'}
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Box>

        {isSuccess && data?.audioUrl && (
          <>
            <Divider sx={{ my: 5 }} />

            <Typography
              variant="h6"
              gutterBottom
              sx={{
                display: 'flex',
                alignItems: 'center',
                color: 'success.main',
                fontWeight: 600,
              }}
            >
              <CheckCircleIcon color="success" sx={{ mr: 1 }} />
              Đã Tạo Thành Công
            </Typography>

            <Typography variant="subtitle1" gutterBottom>
              Xem trước âm thanh của bạn:
            </Typography>

            <Box
              sx={{
                mt: 2,
                p: 3,
                border: `1px solid #0E749030`,
                borderRadius: 2,
                backgroundColor: `#0E749005`,
              }}
            >
              <audio controls style={{ width: '100%' }}>
                <source src={data.audioUrl} type="audio/mp3" />
                Trình duyệt của bạn không hỗ trợ phần tử audio.
              </audio>
            </Box>
          </>
        )}

        <audio
          ref={audioRef}
          onEnded={handleAudioEnded}
          style={{ display: 'none' }}
          controls
        >
          <source src={data?.audioUrl} type="audio/mp3" />
          Trình duyệt của bạn không hỗ trợ phần tử audio.
        </audio>
      </Paper>
    </Container>
  )
}
