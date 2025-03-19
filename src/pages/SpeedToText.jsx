import { useState, useRef, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { 
  Box, 
  Typography, 
  Button, 
  TextField, 
  Paper, 
  Container,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  CircularProgress,
  Divider
} from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { toast } from 'react-toastify'; 
import { useSpeedToTextMutation } from "../network/api/service";

export default function TextToSpeech() {
  const [
    convertTextToSpeech, 
    { 
      isLoading, 
      isSuccess, 
      isError, 
      error, 
      data 
    }
  ] = useSpeedToTextMutation();
  
  const [playbackStatus, setPlaybackStatus] = useState('idle'); // 'idle', 'playing', 'paused'
  const audioRef = useRef(null);
  
  // Tạo tên file ngẫu nhiên
  const generateRandomFileName = () => {
    const timestamp = Date.now();
    return `speech_${timestamp}.mp3`;
  };
  
  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      text: '',
      voice: 'nova',
      model: 'tts-1', // Cố định model tts-1
      format: 'mp3', // Cố định format mp3
      speed: 1,
      fileName: generateRandomFileName()
    }
  });

  const speed = watch('speed');
  const text = watch('text');
  
  // Effect xử lý audio khi data thay đổi
  useEffect(() => {
    if (isSuccess && data?.audioUrl && audioRef.current) {
      audioRef.current.src = data.audioUrl;
      audioRef.current.load();
      // Hiển thị thông báo thành công
      toast.success('Tạo giọng nói thành công!');
    }
  }, [isSuccess, data]);

  // Effect hiển thị thông báo khi có lỗi
  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || 'Đã xảy ra lỗi khi chuyển đổi văn bản thành giọng nói');
    }
  }, [isError, error]);

  const playAudio = () => {
    if (audioRef.current) {
      if (playbackStatus === 'playing') {
        audioRef.current.pause();
        setPlaybackStatus('paused');
      } else {
        audioRef.current.play();
        setPlaybackStatus('playing');
      }
    }
  };

  const handleAudioEnded = () => {
    setPlaybackStatus('idle');
  };

  const clearText = () => {
    reset({
      ...watch(),
      text: '',
      fileName: generateRandomFileName()
    });
    setPlaybackStatus('idle');
    if (audioRef.current) {
      audioRef.current.src = '';
    }
  };

  const downloadAudio = () => {
    if (!data?.audioUrl) return;
    
    const link = document.createElement('a');
    link.href = data.audioUrl;
    link.download = data.fileName || 'speech.mp3';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.info('Đã tải xuống tệp âm thanh!');
  };


  // Hàm xử lý submit - đơn giản hóa bằng cách truyền trực tiếp dữ liệu form vào mutation
  const onSubmit = (formData) => {
    // Đảm bảo rằng model và format luôn được cố định
    const dataToSubmit = {
      ...formData,
      model: 'tts-1',
      format: 'mp3',
      fileName: formData.fileName || generateRandomFileName()
    };
    convertTextToSpeech(dataToSubmit);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <VolumeUpIcon color="primary" sx={{ mr: 1 }} /> Chuyển Văn Bản Thành Giọng Nói
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Chuyển đổi văn bản của bạn thành giọng nói tự nhiên
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 3 }}>
          <Stack spacing={3}>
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
                  placeholder="Nhập hoặc dán văn bản của bạn vào đây..."
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message || `${field.value.length} ký tự`}
                />
              )}
            />

            <FormControl fullWidth>
              <InputLabel id="voice-select-label">Giọng Nói</InputLabel>
              <Controller
                name="voice"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    labelId="voice-select-label"
                    label="Giọng Nói"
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

            <Box>
              <Typography id="speed-slider" gutterBottom>
                Tốc Độ Nói: {speed}x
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
                  />
                )}
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={isLoading || !text}
                  startIcon={isLoading ? <CircularProgress size={20} /> : null}
                  sx={{ minWidth: '180px' }}
                >
                  {isLoading ? 'Đang Chuyển Đổi...' : 'Chuyển Đổi'}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<DeleteIcon />}
                  onClick={clearText}
                >
                  Xóa
                </Button>
              </Stack>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="outlined"
                  startIcon={playbackStatus === 'playing' ? <PauseIcon /> : <PlayArrowIcon />}
                  onClick={playAudio}
                  disabled={!isSuccess || !data?.audioUrl}
                >
                  {playbackStatus === 'playing' ? 'Tạm Dừng' : 'Phát'}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={downloadAudio}
                  disabled={!isSuccess || !data?.audioUrl}
                >
                  Tải Xuống
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Hiển thị script khi đã tạo thành công */}
        {isSuccess && data?.audioUrl && (
          <>
            <Divider sx={{ my: 4 }} />
            
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <CheckCircleIcon color="success" sx={{ mr: 1 }} /> 
              Đã Tạo Thành Công
            </Typography>
            <Typography variant="subtitle1" gutterBottom>
              Xem trước:
            </Typography>
            
            <Box sx={{ mt: 1, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
              <audio 
                controls
                style={{ width: '100%' }}
              >
                <source src={data.audioUrl} type="audio/mp3" />
                Trình duyệt của bạn không hỗ trợ phần tử audio.
              </audio>
            </Box>
          </>
        )}

        {/* Phần tử audio ẩn cho việc phát */}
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
  );
}
