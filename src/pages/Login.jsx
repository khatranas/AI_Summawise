import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosApi } from "../modules/api/api";
import Cookies from 'js-cookie';
import { toast } from "react-toastify";

export const Login = () => {
    const navigate = useNavigate();
    const [toggleShowPassword, setToggleShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axiosApi.login({ email, password });
            Cookies.set('accessToken', response.data.access_token, { path: '/' });
            navigate("/");
            toast.success("Đăng nhập thành công");
        } catch (error) {
            const errorMessage = error.response?.data?.message;
            toast.error(errorMessage ?? "Đăng nhập thất bại");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transition-all duration-300 hover:shadow-2xl">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                        Chào mừng trở lại
                    </h1>
                    <p className="mt-2 text-gray-500">Vui lòng đăng nhập để tiếp tục</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                            placeholder="your@email.com"
                            required
                        />
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mật khẩu
                        </label>
                        <input
                            type={toggleShowPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none pr-12"
                            placeholder="••••••••"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setToggleShowPassword(!toggleShowPassword)}
                            className="absolute right-3 top-9 p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            {toggleShowPassword ? (
                                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M6.585 6.585a9.953 9.953 0 00-1.947 2.03M12 5.5c2.959 0 5.69.994 7.875 2.657M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 3c-1.274 4.057-5.064 7-9.542 7-1.653 0-3.21-.403-4.582-1.11M3 3l18 18" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                        Đăng nhập
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-600">
                        Chưa có tài khoản?{" "}
                        <button
                            onClick={() => navigate("/signup")}
                            className="text-blue-600 font-semibold hover:underline hover:text-blue-700"
                        >
                            Đăng ký ngay
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

