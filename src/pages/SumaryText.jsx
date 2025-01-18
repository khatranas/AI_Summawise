import React, { useState } from 'react';
import { Upload } from 'antd';
import Button from '../Button';
import { optionNationality } from '../utils/const';

export const SummaryText = () => {
    const [file, setFile] = useState(null);
    const [summary, setSummary] = useState('');
    const [fileList, setFileList] = useState([]);
    const [language, setLanguage] = useState('vn');
    const [summaryType, setSummaryType] = useState('short');

    const handleChange = (info) => {
        if (info.fileList.length > 0) {
            setFile(info.fileList[0].originFileObj);
        } else {
            setFile(null);
        }
        setFileList(info.fileList);
    };

    const handleRemoveFile = () => {
        setFileList([]);
        setFile(null);
    };

    const handleSummarize = () => {
        if (file) {
            setSummary(`Summary of ${file.name}: This would be the summarized text based on ${summaryType} and ${language}.`);
        } else {
            setSummary('No file uploaded.');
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
                        <div className="mb-6">
                            <label htmlFor="fileUpload" className="block text-lg mb-2">Chọn file (PDF, Word):</label>
                            <Upload
                                accept=".pdf,.doc,.docx,.xlsx"
                                fileList={fileList}
                                onRemove={handleRemoveFile}
                                beforeUpload={() => false}
                                onChange={handleChange}
                            >
                                <div className="flex border border-primaryColor items-center justify-center px-2 py-2 bg-white text-primaryColor rounded-md hover:bg-neutral-100">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="w-5 h-5 text-primaryColor cursor-pointer mr-2"
                                    >
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                                        <path d="M7 9l5 -5l5 5" />
                                        <path d="M12 4l0 12" />
                                    </svg>
                                    Kéo thả hoặc chọn file
                                </div>
                            </Upload>
                        </div>
                        <div className="mb-6 flex space-x-3">
                            <select
                                className="px-2 py-2 border border-primaryColor text-primaryColor rounded-md inline-flex justify-center items-center w-auto"
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                            >
                                {optionNationality.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="px-2 py-2 border border-primaryColor text-primaryColor rounded-md inline-flex justify-center items-center w-auto"
                                value={summaryType}
                                onChange={(e) => setSummaryType(e.target.value)}
                            >
                                <option value="short">Tóm tắt ngắn gọn</option>
                                <option value="keyPoints">Tóm tắt theo ý chính</option>
                                <option value="detailed">Tóm tắt chi tiết</option>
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
                                        <path fill="currentColor" d="M7 21q-.825 0-1.412-.587T5 19V6H4V4h5V3h6v1h5v2h-1v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zM9 17h2V8H9zm4 0h2V8h-2zM7 6v13z" />
                                    </svg>
                                </h3>
                                <div className="p-5 max-h-[70vh] overflow-y-auto border border-primaryColor rounded-xl">
                                    <p className="mt-2">
                                        Đặc biệt, thông qua những chức năng trên cho ta thấy được văn hóa Việt Nam  đóng một vai trò vô cùng quan trọng trong việc phát triển đất nước trong bối  cảnh hội nhập quốc tế. Bằng cách phát huy chức năng giáo dục, bảo vệ bản sắc  dân tộc, thúc đẩy sáng tạo và giao lưu văn hóa,...Từ đó đã giúp cho Văn hóa  Việt Nam trong việc bảo vệ được những giá trị truyền thống mà còn góp phần  tạo ra những cơ hội phát triển bền vững, nâng cao vị thế và hình ảnh quốc gia  trên trường quốc tế.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <ol class="list-decimal border-l-2 border-primaryColor space-y-4">
                                <li class="pl-4 py-2 flex items-center">
                                    <span class="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">1</span>
                                    Nhập dữ liệu hoặc dán dữ liệu vào ô bên trái
                                </li>
                                <li class="pl-4 py-2 flex items-center">
                                    <span class="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">2</span>
                                    Chọn tùy chọn: tóm tắt ngắn gọn hay tóm tắt ý chính
                                </li>
                                <li class="pl-4 py-2 flex items-center">
                                    <span class="inline-block w-6 h-6 bg-primaryColor text-white text-center rounded-full mr-3">3</span>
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
