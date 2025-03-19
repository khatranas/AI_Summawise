import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import DeleteIcon from '@mui/icons-material/Delete'
import PauseIcon from '@mui/icons-material/Pause'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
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
import { useEffect, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useSpeedToTextMutation } from '../network/api/service'

export default function ReadDocument() {
  const [convertTextToSpeech, { isLoading, isSuccess, isError, error, data }] =
    useSpeedToTextMutation()
  const [playbackStatus, setPlaybackStatus] = useState('idle')
  const audioRef = useRef(null)
  const primaryColor = '#7C3AED'
  const primaryDark = '#5B21B6'

  const generateRandomFileName = () => {
    const timestamp = Date.now()
    return `speech_${timestamp}.mp3`
  }

  const { control, handleSubmit, watch, reset } = useForm({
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
      ...watch(),
      text: '',
      fileName: generateRandomFileName(),
    })
    setPlaybackStatus('idle')
    if (audioRef.current) {
      audioRef.current.src = ''
    }
  }

  const onSubmit = (formData) => {
    const dataToSubmit = {
      ...formData,
      model: 'tts-1',
      format: 'mp3',
      fileName: formData.fileName || generateRandomFileName(),
    }
    convertTextToSpeech(dataToSubmit)
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          boxShadow: `0 8px 30px rgba(124, 58, 237, 0.15)`,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            display: 'flex',
            alignItems: 'center',
            fontWeight: 600,
            color: primaryColor,
          }}
        >
          <VolumeUpIcon sx={{ mr: 1, color: primaryColor }} />
          Chuyển Văn Bản Thành Giọng Nói
        </Typography>

        <Typography
          variant="subtitle1"
          color="text.secondary"
          gutterBottom
          sx={{ mb: 3 }}
        >
          Chuyển đổi văn bản của bạn thành giọng nói tự nhiên, mượt mà.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ mt: 3 }}
        >
          <Stack spacing={4}>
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
                  placeholder="Nhập hoặc dán văn bản vào đây..."
                  error={!!fieldState.error}
                  helperText={
                    fieldState.error?.message || `${field.value.length} ký tự`
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                    '& label.Mui-focused': {
                      color: primaryColor,
                    },
                    '& .MuiOutlinedInput-root.Mui-focused fieldset': {
                      borderColor: primaryColor,
                    },
                  }}
                />
              )}
            />

            <FormControl fullWidth sx={{ textAlign: 'left' }}>
              <InputLabel
                id="voice-select-label"
                sx={{
                  '&.Mui-focused': {
                    color: primaryColor,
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
                        borderColor: primaryColor,
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: primaryDark,
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: primaryColor,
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

            <Box sx={{ textAlign: 'left' }}>
              <Typography
                id="speed-slider"
                gutterBottom
                sx={{ fontWeight: 500 }}
              >
                Tốc Độ Nói:{' '}
                <span style={{ color: primaryColor }}>{speed}x</span>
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
                      color: primaryColor,
                    }}
                  />
                )}
              />
            </Box>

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
                    backgroundColor: primaryColor,
                    '&:hover': {
                      backgroundColor: primaryDark,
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
                    color: primaryColor,
                    borderColor: primaryColor,
                    '&:hover': {
                      borderColor: primaryDark,
                      backgroundColor: `${primaryColor}10`,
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
                    color: primaryColor,
                    borderColor: primaryColor,
                    '&:hover': {
                      borderColor: primaryDark,
                      backgroundColor: `${primaryColor}10`,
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
                border: `1px solid ${primaryColor}30`,
                borderRadius: 2,
                backgroundColor: `${primaryColor}05`,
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
