import { useState } from 'react';
import Button from '../Button';
import { optionNationality } from '../utils/const';
import { axiosApi } from '../modules/api/api';

export const SummaryText = () => {
    const [inputText, setInputText] = useState('');
    const [summary, setSummary] = useState('');
    const [language, setLanguage] = useState('vn');

    const handleSummarize = async () => {
        if (!inputText.trim()) {
            alert('Vui lòng nhập văn bản để tóm tắt!');
            return;
        }

        try {
            console.log('Tóm tắt văn bản');
            const response = await axiosApi.summarizeText({
                text: inputText,
                language: language,
            });

            setSummary(response?.summary || 'Không có kết quả tóm tắt.');
        } catch (error) {
            console.error('Lỗi khi tóm tắt văn bản:', error);
            alert('Đã xảy ra lỗi khi tóm tắt văn bản!');
        }
    };

    const handleClearSummary = () => {
        setSummary('');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-50 via-white to-gray-100">
            <div className="w-[95%] max-w-5xl h-auto p-8 md:p-10 rounded-lg shadow-xl bg-white">
                <h2 className="text-center text-2xl md:text-3xl font-bold text-primaryColor mb-10">
                    Tóm Tắt Văn Bản
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                    {/* Input Section */}
                    <div className="flex flex-col bg-gray-50 p-6 rounded-lg shadow-sm">
                        <h3 className="text-lg font-semibold text-primaryColor mb-4">
                            Vui lòng nhập văn bản
                        </h3>
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            className="w-full h-40 p-4 mb-6 border border-gray-300 rounded-md focus:ring-2 focus:ring-primaryColor focus:outline-none"
                            placeholder="Nhập văn bản cần tóm tắt tại đây..."
                        />
                        <div className="flex items-center justify-between space-x-4">
                            <select
                                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primaryColor focus:outline-none"
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                            >
                                {optionNationality.map((lang) => (
                                    <option key={lang.code} value={lang.code}>
                                        {lang.name}
                                    </option>
                                ))}
                            </select>
                            <Button
                                onClick={handleSummarize}
                                className="px-4 py-2 bg-primaryColor text-white rounded-md shadow-md hover:bg-primaryDark transition"
                            >
                                Tóm tắt văn bản
                            </Button>
                        </div>
                    </div>

                    {/* Output Section */}
                    <div className="flex flex-col bg-gray-50 p-6 rounded-lg shadow-sm">
                        {summary ? (
                            <div>
                                <h3 className="text-lg font-semibold text-primaryColor mb-4 flex items-center justify-between">
                                    Văn bản đã tóm tắt:
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="32"
                                        height="32"
                                        viewBox="0 0 24 24"
                                        className="text-primaryColor w-5 h-5 cursor-pointer hover:text-primaryDark"
                                        onClick={handleClearSummary}
                                    >
                                        <path
                                            fill="currentColor"
                                            d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM9 17h2V8H9zm4 0h2V8h-2zM7 6v13z"
                                        />
                                    </svg>
                                </h3>
                                <div className="p-5 max-h-[70vh] overflow-y-auto border border-gray-300 rounded-lg bg-white">
                                    <p className="text-gray-700">{summary}</p>
                                </div>
                            </div>
                        ) : (
                            <ol className="list-decimal pl-6 space-y-4 text-gray-600">
                                <li>Nhập dữ liệu hoặc dán dữ liệu vào ô bên trái</li>
                                <li>Chọn tùy chọn: tóm tắt ngắn gọn hay tóm tắt ý chính</li>
                                <li>Bấm nút Tóm tắt văn bản và tận hưởng kết quả</li>
                            </ol>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
