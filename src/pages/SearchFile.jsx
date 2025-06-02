import {
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import { Trash2, Upload } from 'lucide-react';
import { useState, useCallback } from 'react';
import SpeechToText from '../components/speedTotext/SpeechToText';

export const SearchFile = () => {
  const [fileNames, setFileNames] = useState([]); 
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileData, setFileData] = useState([]);
  
  // Handle transcript changes from speech recognition
  const handleTranscriptChange = useCallback((text) => {
    setInput(text);
  }, []);
  
  // Upload file handler
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = files.filter(file => 
      file && /\.(pdf|docx|txt)$/.test(file.name) && file.size <= 5 * 1024 * 1024 // Giới hạn 5MB
    );

    if (validFiles.length > 0) {
      setFileNames(validFiles.map(file => file.name));
      setFileData(validFiles); // Lưu file vào state
    } else {
      alert('Vui lòng chọn tệp PDF, DOCX hoặc TXT không quá 5MB.');
    }
  };

  // Clear chat history
  const handleClearChat = () => {
    setMessages([]);
  };

  // Send question to API
  const handleSend = async () => {
    if (!input.trim() || fileData.length === 0) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Create form data for API request
      const formData = new FormData();
      fileData.forEach(file => {
        formData.append('files', file);
      });
      formData.append('query', userMessage.text);
      const API_URL = 'https://summawise.site/upload-and-search';
      
      // Make API request
      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      // Add bot response
      const botReply = {
        sender: 'bot',
        text: data.answer,
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (error) {
      console.error('Error:', error);
      // Add error message
      const errorMessage = {
        sender: 'bot',
        text: 'Xin lỗi, có lỗi xảy ra khi xử lý yêu cầu của bạn.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10, mb: 10 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          borderRadius: 4,
          boxShadow: `0 8px 30px rgba(14, 116, 144, 0.15)`,
        }}
      >
        {/* Title */}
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
              <circle cx="8.5" cy="8.5" r="5" />
              <path d="M17.571 17.5L12 12" />
            </g>
          </svg>
          Tìm Kiếm Trong Tệp Của Bạn
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Tải file của bạn lên (PDF, DOCX, TXT...) và bắt đầu đặt câu hỏi.
        </Typography>

        {/* Upload file */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button
            component="label"
            variant="outlined"
            sx={{
              color: '#0E7490',
              borderColor: '#0E7490',
              height: '42px',
              '&:hover': {
                borderColor: '#06B6D4',
                backgroundColor: '#0E749010',
              },
            }}
          >
            <Upload style={{ marginRight: 8 }} />
            Tải File Lên
            <input
              type="file"
              hidden
              onChange={handleFileUpload}
              accept=".pdf,.docx,.txt"
              multiple
            />
          </Button>

          {messages.length > 0 && (
            <Tooltip title="Xóa tất cả tin nhắn">
              <Button
                variant="outlined"
                color="error"
                onClick={handleClearChat}
                startIcon={<Trash2 size={18} />}
                sx={{ height: '42px' }}
              >
                Xóa Chat
              </Button>
            </Tooltip>
          )}

          {fileNames.length > 0 && (
            <Typography sx={{ ml: 2 }} color="text.secondary">
              Đã chọn: {fileNames.join(', ')}
            </Typography>
          )}
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Chat Box */}
        <Box
          sx={{
            height: '400px',
            overflowY: 'auto',
            mb: 2,
            p: 2,
            border: '1px solid #E0E0E0',
            borderRadius: 2,
            backgroundColor: '#F9FAFB',
            position: 'relative',
          }}
        >
          {messages.length === 0 ? (
            <Typography color="text.secondary" align="center">
              {fileData.length > 0
                ? 'Hãy nhập câu hỏi về nội dung file của bạn!'
                : 'Vui lòng tải lên một tệp PDF trước khi đặt câu hỏi.'}
            </Typography>
          ) : (
            <List>
              {messages.map((msg, index) => (
                <ListItem
                  key={index}
                  sx={{
                    justifyContent:
                      msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: '75%',
                      p: 2,
                      borderRadius: 2,
                      backgroundColor:
                        msg.sender === 'user' ? '#0E7490' : '#E0F7FA',
                      color: msg.sender === 'user' ? '#fff' : '#000',
                    }}
                  >
                    <ListItemText primary={msg.text} />
                  </Box>
                </ListItem>
              ))}
              {loading && (
                <ListItem>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: '#E0F7FA',
                    }}
                  >
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Đang trả lời...
                  </Box>
                </ListItem>
              )}
            </List>
          )}
        </Box>

        {/* Input question with Speech-to-Text */}
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          sx={{
            display: 'flex',
            width: '100%',
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            placeholder={
              fileData.length > 0
                ? 'Nhập câu hỏi về nội dung file...'
                : 'Vui lòng tải file lên trước...'
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            variant="outlined"
            disabled={fileData.length === 0}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                height: '56px', // Đảm bảo chiều cao đồng nhất
              },
            }}
          />
          
          {/* Speech-to-Text Button */}
          <SpeechToText 
            onTranscriptChange={handleTranscriptChange} 
            language="vi" 
            disabled={fileData.length === 0}
          />
          
          {/* Send Button */}
          <IconButton
            type="submit"
            sx={{
              backgroundColor: '#0E7490',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#06B6D4',
              },
              borderRadius: 2,
              minWidth: '56px',
              width: '56px',
              height: '56px',
              padding: 0,
              flexShrink: 0,
            }}
            disabled={!input.trim() || loading || fileData.length === 0}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 21 21"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m1.5 9l16-6.535L14.7 17zm16-6.5l-11 10m0 0v5l3-3"
              />
            </svg>
          </IconButton>
        </Box>
      </Paper>
    </Container>
  );
};
