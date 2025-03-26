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
  Typography,
} from '@mui/material'
import { Upload } from 'lucide-react'
import { useState } from 'react'

export const SearchFile = () => {
  const [fileName, setFileName] = useState('')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  // Upload file handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFileName(file.name)
      // Gọi API xử lý file ở đây nếu có
    }
  }

  // Gửi câu hỏi
  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { sender: 'user', text: input }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    // Giả lập delay API trả lời
    setTimeout(() => {
      const botReply = {
        sender: 'bot',
        text: `Phản hồi cho: "${userMessage.text}"`,
      }
      setMessages((prev) => [...prev, botReply])
      setLoading(false)
    }, 1000)
  }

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
        {/* Tiêu đề */}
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
        <Box sx={{ mb: 3 }}>
          <Button
            component="label"
            variant="outlined"
            sx={{
              color: '#0E7490',
              borderColor: '#0E7490',
              '&:hover': {
                borderColor: '#06B6D4',
                backgroundColor: '#0E749010',
              },
            }}
          >
            <Upload style={{ marginRight: 8 }} />
            Tải File Lên
            <input type="file" hidden onChange={handleFileUpload} />
          </Button>

          {fileName && (
            <Typography sx={{ mt: 1 }} color="text.secondary">
              Đã chọn: {fileName}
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
          }}
        >
          {messages.length === 0 ? (
            <Typography color="text.secondary">
              Bạn chưa có câu hỏi nào. Hãy nhập câu hỏi vào bên dưới!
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

        {/* Input câu hỏi */}
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          sx={{
            display: 'flex',
            gap: 1,
          }}
        >
          <TextField
            fullWidth
            placeholder="Nhập câu hỏi của bạn..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              },
            }}
          />
          <IconButton
            type="submit"
            sx={{
              backgroundColor: '#0E7490',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#06B6D4',
              },
              borderRadius: 2,
              width: '56px',
              height: '56px',
            }}
            disabled={!input.trim() || loading}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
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
  )
}
