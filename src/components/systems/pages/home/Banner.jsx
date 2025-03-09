import Video from "../../../../assets/video/video.mp4";
import { useNavigate } from "react-router-dom";
import { useGetProfileQuery } from "../../../../network/api/authen";
import { useCookies } from "react-cookie";

export const Banner = () => {
    const navigate = useNavigate();
    const { data } = useGetProfileQuery();
    const [cookies, removeCookie] = useCookies(['accessToken']);

    const handleLogout = () => {
        localStorage.clear();
        if (cookies.accessToken) {
            removeCookie('accessToken', { path: '/' });
        }
        navigate('/login');
    };

    return (
        <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src={Video} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ thẻ video.
            </video>

            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 backdrop-blur-md"></div>

            <div className="relative z-10 text-center text-white px-6">
                <h1 className="text-7xl md:text-6xl font-extrabold">
                    Tóm Tắt Thông Minh - Ôn Tập Chính Xác <br />
                    Cá Nhân Hóa Nội Dung Trong Tích Tắc!
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
                    <div
                        onClick={() => navigate("/summaryText")}
                        className="group flex flex-col items-center justify-center bg-white/10 border border-white/30 rounded-lg p-16 transition-all duration-300 hover:bg-primary hover:scale-105 hover:shadow-xl cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-white group-hover:text-white transition-colors duration-300"
                        >
                            <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                            <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                            <path d="M9 17h6" />
                            <path d="M9 13h6" />
                        </svg>
                        <p className="mt-4 text-xl font-semibold">TÓM TẮT VĂN BẢN</p>
                    </div>

                    <div
                        onClick={() => navigate("/quiz")}
                        className="group flex flex-col items-center justify-center bg-white/10 border border-white/30 rounded-lg p-16 transition-all duration-300 hover:bg-primary hover:scale-105 hover:shadow-xl cursor-pointer"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-white group-hover:text-white transition-colors duration-300"
                        >
                            <path d="M15 21h-9a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6" />
                            <path d="M9 18h5" />
                            <path d="M19 22v.01" />
                            <path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                        </svg>
                        <p className="mt-4 text-xl font-semibold">TẠO CÂU HỎI ÔN TẬP</p>
                    </div>

                    {!data?.email ? (
                        <div
                            onClick={() => navigate("/login")}
                            className="group flex flex-col items-center justify-center bg-white/10 border border-white/30 rounded-lg p-16 transition-all duration-300 hover:bg-primary hover:scale-105 hover:shadow-xl cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="60"
                                height="60"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white group-hover:text-white transition-colors duration-300"
                            >
                                <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
                                <path d="M3 12h13l-3 -3" />
                                <path d="M13 15l3 -3" />
                            </svg>
                            <p className="mt-4 text-xl font-semibold">ĐĂNG NHẬP</p>
                        </div>) : (<div
                            onClick={handleLogout}
                            className="group flex flex-col items-center justify-center bg-white/10 border border-white/30 rounded-lg p-16 transition-all duration-300 hover:bg-primary hover:scale-105 hover:shadow-xl cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="60"
                                height="60"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-white group-hover:text-white transition-colors duration-300"
                            >
                                <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
                                <path d="M3 12h13l-3 -3" />
                                <path d="M13 15l3 -3" />
                            </svg>
                            <p className="mt-4 text-xl font-semibold">ĐĂNG XUẤT</p>
                        </div>)}
                </div>
            </div>
        </div>
    );
};
