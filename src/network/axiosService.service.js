import axios from 'axios';
import { Cookies } from 'react-cookie';

// Create a cookies instance
const cookies = new Cookies();

// Xác định baseURL an toàn
const baseURL = import.meta.env.VITE_API_URL;
const secureBaseURL = 
  window.location.protocol === 'https:' && baseURL.startsWith('http:') 
  ? baseURL.replace('http:', 'https:') 
  : baseURL;

const axiosService = axios.create({
  baseURL: secureBaseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Hỗ trợ cookies nếu cần
});

// Request interceptor - thêm token và headers CORS
axiosService.interceptors.request.use(
  (config) => {
    // Cập nhật token từ cookie mỗi khi gửi request
    const token = cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Thêm headers CORS
    config.headers['X-Requested-With'] = 'XMLHttpRequest';
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - xử lý refresh token và lỗi
axiosService.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    // Xử lý lỗi CORS và Network
    if (error.message && (
        error.message.includes('Network Error') || 
        error.message.includes('CORS') ||
        error.code === 'ERR_NETWORK'
      )) {
      console.error('CORS or Network Error:', error);
      return Promise.reject(new Error('Network error. Please check your connection or contact support if the issue persists.'));
    }

    const originalRequest = error.config;

    // Check if the error is due to an unauthorized (401) response
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Get the refresh token from the cookie
      const refreshToken = cookies.get('refreshToken');
      
      if (!refreshToken) {
        clearUserSession();
        return Promise.reject(error);
      }

      try {
        // Sử dụng URL đúng cho refresh token endpoint
        const refreshUrl = `${secureBaseURL}/api/auth/refresh-token`;
        
        const response = await axios.post(refreshUrl, 
          { refreshToken }, // Gửi refreshToken trong body nếu API yêu cầu
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${refreshToken}`,
            },
            withCredentials: true,
          }
        );

        // Lấy token mới từ response
        const newAccessToken = response.data.accessToken;

        if (newAccessToken) {
          // Cập nhật token trong cookie
          cookies.set('accessToken', newAccessToken, { path: '/' });
          
          // Cập nhật header cho request gốc
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          
          // Thực hiện lại request gốc
          return axiosService(originalRequest);
        } else {
          clearUserSession();
          return Promise.reject(new Error('Failed to refresh token'));
        }
      } catch (refreshError) {
        clearUserSession();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Helper function to clear user session and cookies
function clearUserSession() {
  localStorage?.clear();
  ['refreshToken', 'accessToken'].forEach((key) => cookies.remove(key, { path: '/' }));
  // Có thể thêm logic chuyển hướng người dùng đến trang đăng nhập
  // window.location.href = '/login';
}

export default axiosService;
