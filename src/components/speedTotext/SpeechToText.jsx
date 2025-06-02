import  { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types'; // Import PropTypes
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import { Box, Button, CircularProgress, Tooltip } from '@mui/material';
import { toast } from 'react-toastify';

const SpeechToText = ({ onTranscriptChange, language, disabled }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();

    recognitionInstance.lang = language === 'vi' ? 'vi-VN' : 
                              language === 'en' ? 'en-US' : 
                              language === 'zh' ? 'zh-CN' : 
                              language === 'ja' ? 'ja-JP' : 
                              language === 'ko' ? 'ko-KR' : 'vi-VN';
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;

    recognitionInstance.onresult = (event) => {
      const currentTranscript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join('');
      
      if (onTranscriptChange) {
        onTranscriptChange(currentTranscript);
      }
    };
    recognitionInstance.onerror = (event) => {
      console.error('Lỗi nhận dạng giọng nói:', event.error);
      if (event.error === 'no-speech') {
        toast.info('Không phát hiện giọng nói, vui lòng thử lại');
      } else if (event.error === 'network') {
        toast.error('Lỗi kết nối mạng');
      } else {
        toast.error(`Lỗi: ${event.error}`);
      }
      stopListening();
    };

    // Xử lý khi kết thúc
    recognitionInstance.onend = () => {
      if (isListening) {
        recognitionInstance.start();
      }
    };

    setRecognition(recognitionInstance);

    return () => {
      if (recognitionInstance) {
        recognitionInstance.stop();
      }
    };
  }, [language, onTranscriptChange]);

  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      try {
        recognition.start();
        setIsListening(true);
        toast.info('Đang lắng nghe...');
      } catch (error) {
        console.error('Lỗi khi bắt đầu nhận dạng:', error);
      }
    }
  }, [recognition, isListening]);

  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      recognition.stop();
      setIsListening(false);
      toast.info('Đã dừng lắng nghe');
    }
  }, [recognition, isListening]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  if (!isSupported) {
    return (
      <Tooltip title="Trình duyệt của bạn không hỗ trợ nhận dạng giọng nói">
        <Button 
          variant="outlined"
          disabled={true}
          className="!rounded-lg !border-gray-300 !text-gray-400"
        >
          <MicOffIcon className="mr-2" />
          Không hỗ trợ
        </Button>
      </Tooltip>
    );
  }

  // Trong SpeechToText component, cập nhật phần return
return (
  <Box>
    <Tooltip title={isListening ? "Nhấn để dừng" : "Nhấn để nói"}>
      <Button
        onClick={toggleListening}
        disabled={disabled}
        variant={isListening ? "contained" : "outlined"}
        className={`
          !rounded-lg !transition-all !duration-300 
          ${isListening 
            ? "!bg-red-500 !text-white !shadow-lg !shadow-red-200 !animate-pulse" 
            : "!border-primaryColor !text-primaryColor hover:!bg-primaryColor/10"}
        `}
        sx={{
          minWidth: '56px',
          width: '56px', // Đảm bảo chiều rộng cố định
          height: '56px', // Đảm bảo chiều cao đồng nhất với TextField và nút gửi
          padding: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexShrink: 0, // Ngăn nút bị co lại khi không đủ không gian
          borderRadius: 2,
        }}
      >
        {isListening ? (
          <>
            <MicIcon />
            <CircularProgress 
              size={16} 
              thickness={5} 
              className="absolute text-white"
            />
          </>
        ) : (
          <MicIcon />
        )}
      </Button>
    </Tooltip>
  </Box>
);

};

 SpeechToText.propTypes = {
  onTranscriptChange: PropTypes.func,
  language: PropTypes.string,
  disabled: PropTypes.bool,
};

// Khai báo giá trị mặc định (tùy chọn)
SpeechToText.defaultProps = {
  language: 'vi',
  disabled: false,
  onTranscriptChange: () => {},
};

export default SpeechToText;
