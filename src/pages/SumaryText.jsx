import { useState } from "react";
import { optionNationality } from "../utils/const";
import ReactTypingEffect from 'react-typing-effect';
import { axiosApi } from "../network/api/api";

export default function TextSummarizer() {
    const [language, setLanguage] = useState("vi");
    const [summaryOption, setSummaryOption] = useState("Write a concise summary");
    const [inputText, setInputText] = useState('');
    const [summary, setSummary] = useState('');
    const [showInstructions, setShowInstructions] = useState(true);

    const handleSummarize = async () => {

        if (!inputText.trim()) {
            alert('Vui lòng nhập văn bản để tóm tắt!');
            return;
        }

        try {
            const response = await axiosApi.summarizeText({
                text: inputText,
                language: language,
            });
            console.log('Kết quả tóm tắt:', response);

            setSummary(response || 'Không có kết quả tóm tắt.');
            setShowInstructions(false);
        } catch (error) {
            console.error('Lỗi khi tóm tắt văn bản:', error);
            alert('Đã xảy ra lỗi khi tóm tắt văn bản!');
        }
    };

    const handleClearSummary = () => {
        setSummary('');
        setShowInstructions(true);
    };

    const wordCount = summary ? summary.split(/\s+/).filter(Boolean).length : 0;

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-6xl h-auto bg-white p-8 mt-24 rounded-lg shadow-md">
                <h1 className="text-center text-3xl font-bold text-gray-800">
                    Công cụ tóm tắt văn bản bằng AI
                </h1>
                <p className="text-center text-gray-600 max-w-2xl mx-auto mt-3">
                    Công cụ giúp bạn cô đọng, tổng hợp ý chính của bài viết, bài tiểu luận,
                    hay tài liệu dài một cách nhanh chóng và hiệu quả.
                </p>

                <div className="bg-white shadow-md rounded-lg p-6 mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-[65%_35%] gap-6">
                        {/* Vùng nhập liệu */}
                        <div>
                            <textarea
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                className="w-full h-64 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                                placeholder="Copy và dán văn bản cần tóm tắt vào ô này..."
                            ></textarea>

                            <div className="flex justify-between mt-4">
                                <select
                                    className="border rounded px-3 py-2"
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                >
                                    {optionNationality.map((lang) => (
                                        <option key={lang.name} value={lang.name}>
                                            {lang.name}
                                        </option>
                                    ))}
                                </select>

                                <select className="border rounded px-3 py-2" value={summaryOption} onChange={(e) => setSummaryOption(e.target.value)}>
                                    <option value="Write a concise summary">Tóm tắt ngắn gọn - Ngắn nhất</option>
                                    <option value="Write a summary with Key Highlights of the content">Tóm tắt theo ý chính - Vừa phải</option>
                                    <option value="Write a summary of the content">Tóm tắt chi tiết - Dài nhất</option>
                                </select>

                                <button onClick={handleSummarize} className="bg-primaryColor text-white px-4 py-2 rounded hover:bg-primaryDark">
                                    Tóm Tắt
                                </button>
                            </div>
                        </div>

                        {/* Vùng hiển thị kết quả */}
                        <div className="border-l pl-6">
                            {showInstructions ? (
                                <div className="text-gray-600 text-sm">
                                    <p className="mb-3">1. Nhập dữ liệu vào ô bên trái</p>
                                    <p className="mb-3">2. Chọn tùy chọn: tóm tắt ngắn gọn hay tóm tắt ý chính</p>
                                    <p>3. Bấm nút <strong className="text-primaryColor">Tóm Tắt</strong> và tận hưởng kết quả</p>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex justify-between items-center mb-2">
                                        <h2 className="text-sm font-semibold text-gray-800">
                                            Kết quả tóm tắt <span className="text-primaryColor text-sm">({wordCount} từ)</span>
                                        </h2>

                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            className="text-primaryColor w-5 h-5 cursor-pointer hover:text-primaryDark"
                                            onClick={handleClearSummary}
                                        >
                                            <path
                                                fill="currentColor"
                                                d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM9 17h2V8H9zm4 0h2V8h-2zM7 6v13z"
                                            />
                                        </svg>
                                    </div>
                                    <div className="border rounded p-3 bg-gray-100 text-gray-800">
                                        {summary ? (
                                            <ReactTypingEffect
                                                text={summary}
                                                speed={5} // Tốc độ gõ
                                                eraseDelay={1000000} // Không xóa sau khi gõ xong
                                                typingDelay={500} // Độ trễ trước khi bắt đầu gõ
                                            />
                                        ) : null}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}
