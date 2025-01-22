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
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-[95%] h-[95vh] p-10 rounded-lg bg-white">
                <h2 className="text-center text-xl text-primaryColor font-semibold mb-10">Tóm Tắt Văn Bản</h2>
                <div className="grid grid-cols-1 md:grid-cols-[50%,50%] gap-8 px-6">
                    <div className="flex flex-col">
                    <h2 className="text-center text-xl text-primaryColor font-semibold mb-10">Vui lòng nhập văn bản</h2>

                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            className="w-full h-40 p-4 mb-6 border border-primaryColor rounded-md"
                            placeholder="Nhập văn bản cần tóm tắt tại đây..."
                        />
                        <div className="mb-6 flex space-x-3  justify-between">
                            <select
                                className="px-2 py-2 border border-primaryColor text-primaryColor rounded-md inline-flex justify-center items-center w-auto"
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
                                className="px-2 py-2 bg-primaryColor text-white rounded-md inline-flex justify-center items-center w-auto"
                            >
                                Tóm tắt văn bản
                            </Button>
                        </div>
                    </div>

                    <div className="flex flex-col mr-6">
                        {summary ? (
                            <div>
                                <h3 className="text-lg mb-2 flex items-center justify-between">
                                    Văn bản đã tóm tắt:
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="32"
                                        height="32"
                                        viewBox="0 0 24 24"
                                        className="text-primaryColor w-5 h-5 cursor-pointer"
                                        onClick={handleClearSummary}
                                    >
                                        <path
                                            fill="currentColor"
                                            d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM9 17h2V8H9zm4 0h2V8h-2zM7 6v13z"
                                        />
                                    </svg>
                                </h3>
                                <div className="p-5 max-h-[70vh] overflow-y-auto border border-primaryColor rounded-xl">
                                    <p className="mt-2">{summary}</p>
                                </div>
                            </div>
                        ) : (
                            <ol className="list-decimal border-l-2 border-primaryColor space-y-4">
                                <li className="pl-4 py-2 flex items-center">
                                    <span className="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">1</span>
                                    Nhập dữ liệu hoặc dán dữ liệu vào ô bên trái
                                </li>
                                <li className="pl-4 py-2 flex items-center">
                                    <span className="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">2</span>
                                    Chọn tùy chọn: tóm tắt ngắn gọn hay tóm tắt ý chính
                                </li>
                                <li className="pl-4 py-2 flex items-center">
                                    <span className="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">3</span>
                                    Bấm nút Tóm tắt văn bản và tận hưởng kết quả
                                </li>
                            </ol>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
