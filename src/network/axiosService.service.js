import axios from 'axios';
import { Cookies } from 'react-cookie';

// Create a cookies instance
const cookies = new Cookies();

// Xác định baseURL
const baseURL = 'https://summawise.site/api/';

localStorage.setItem('baseURL', baseURL); // Lưu baseURL vào localStorage

// Kiểm tra xem cần chuyển từ HTTP sang HTTPS không


const axiosService = axios.create({
  baseURL: baseURL,
  timeout: 15000, // Tăng timeout lên để đảm bảo request có đủ thời gian
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'Access-Control-Allow-Origin': '*', // CORS header, có thể cần tùy chỉnh
    'Access-Control-Allow-Credentials': true, // Nếu cần thiết
    // Không cần thêm Access-Control-Allow-Origin ở client, 
    // đây là header mà server phải gửi về
  },
  // Sửa lại withCredentials dựa vào yêu cầu xác thực
  withCredentials: false, // Đặt thành false nếu API không yêu cầu gửi cookies
});

// Request interceptor - thêm token và headers
axiosService.interceptors.request.use(
  (config) => {
    // Cập nhật token từ cookie mỗi khi gửi request
    const token = cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Thêm timestamp để tránh cache
    config.params = {
      ...config.params,
      _t: Date.now()
    };
    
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
    // Xử lý và ghi log chi tiết lỗi CORS
    if (error.message && (
        error.message.includes('Network Error') || 
        error.message.includes('CORS') ||
        error.code === 'ERR_NETWORK'
      )) {
      console.error('CORS or Network Error Details:', {
        message: error.message,
        code: error.code,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          baseURL: error.config?.baseURL,
          headers: error.config?.headers,
        }
      });
      
      // Thử gọi lại với cấu hình khác nếu là lỗi CORS
      if (error.message.includes('CORS') && !error.config._corsRetry) {
        const originalRequest = error.config;
        originalRequest._corsRetry = true;
        
        // Thử lại với cấu hình CORS khác
        originalRequest.withCredentials = false;
        
        // Nếu đang gọi đến domain khác, thử sử dụng proxy
        if (originalRequest.url.includes('52.163.63.205')) {
          // Nếu bạn đã cấu hình proxy trong vite.config.js
          const newUrl = originalRequest.url.replace('http://52.163.63.205/api', '/api');
          originalRequest.url = newUrl;
          return axiosService(originalRequest);
        }
        
        return axiosService(originalRequest);
      }
      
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
        const refreshUrl = `${secureBaseURL}/auth/refresh-token`;
        
        // Sử dụng instance axios mới để tránh interceptors
        const response = await axios.post(refreshUrl, 
          { refreshToken }, // Gửi refreshToken trong body
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${refreshToken}`,
            },
            withCredentials: false, // Đặt giống với cấu hình chính
          }
        );

        // Kiểm tra response
        if (response.data && response.data.accessToken) {
          const newAccessToken = response.data.accessToken;
          
          // Cập nhật token trong cookie
          cookies.set('accessToken', newAccessToken, { path: '/' });
          
          // Cập nhật header cho request gốc
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          
          // Thực hiện lại request gốc
          return axiosService(originalRequest);
        } else {
          console.error('Token refresh failed: Invalid response format');
          clearUserSession();
          return Promise.reject(new Error('Failed to refresh token'));
        }
      } catch (refreshError) {
        console.error('Token refresh error:', refreshError);
        clearUserSession();
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi HTTP khác
    const errorMessage = error.response?.data?.message || error.message || 'Unknown error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

// Helper function to clear user session and cookies
function clearUserSession() {
  localStorage?.clear();
  ['refreshToken', 'accessToken'].forEach((key) => cookies.remove(key, { path: '/' }));
  // Thông báo cho người dùng
  console.log('Session expired. Please login again.');
  // Có thể thêm logic chuyển hướng người dùng đến trang đăng nhập
  // window.location.href = '/login';
}

// Thêm phương thức debug để kiểm tra cấu hình
axiosService.debugConfig = () => {
  console.log('Current Axios Configuration:', {
    baseURL: axiosService.defaults.baseURL,
    timeout: axiosService.defaults.timeout,
    headers: axiosService.defaults.headers,
    withCredentials: axiosService.defaults.withCredentials
  });
};

export default axiosService;
