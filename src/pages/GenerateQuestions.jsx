import React, { useState } from "react";
import { Upload, FileText, Book, XCircle } from "lucide-react";
import TextArea from "antd/es/input/TextArea";
import { Card } from "antd";
import { CardContent } from "@mui/material";
import { axiosApi } from "../network/api/api";
import { toast } from "react-toastify";

export default function UploadQuestion() {
    const [fileContent, setFileContent] = useState("");
    const [fileName, setFileName] = useState("");

    const handleFileUpload = async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        if (!["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file.type)) {
            alert("Chỉ chấp nhận file PDF hoặc DOC");
            return;
        }

        setFileName(file.name);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("filename", file.name);

        try {
            const response = await axiosApi.uploadFileText(formData);
            if (response) {
                setFileContent(response.text);
                toast.success('Chuyển đổi file thành văn bản thành công!');
            }
        } catch (error) {
            setFileContent('')
            console.error("Lỗi tải file:", error);
            toast.error("Không thể tải file. Vui lòng thử lại!");
        }
    };


    return (
        <div className="container mx-auto p-4 py-20">
            <h1 className="text-xl mb-4 text-primaryColor">TẢI TÀI LIỆU</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-serif">
                <Card className="font-serif">
                    <div className="text-lg ml-4 text-primaryColor">Tải tập tin</div>
                    <CardContent>
                        <div className="flex items-center justify-center w-full">
                            <label
                                htmlFor="dropzone-file"
                                className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                            >
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                                    <p className="mb-2 text-sm text-gray-500">
                                        <span className="font-semibold">Nhấn để tải lên</span> hoặc kéo và thả
                                    </p>
                                    <p className="text-xs text-gray-500">Tập tin PDF hoặc DOC</p>
                                </div>
                                <input
                                    id="dropzone-file"
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileUpload}
                                    accept=".pdf,.doc,.docx"
                                />
                            </label>
                        </div>
                        {fileName && (
                            <div className="mt-2 flex justify-between items-center text-sm text-gray-500 border border-gray-300 rounded-md p-2 w-full">
                                <div className="flex items-center">
                                    <FileText className="inline mr-2" size={16} />
                                    <span className="truncate max-w-xs">{fileName}</span>
                                </div>
                                <button
                                    onClick={() => { setFileName(""); setFileContent(""); }}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <XCircle size={18} />
                                </button>
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card className="font-serif">
                    <div className="text-lg ml-4 text-primaryColor">Kết quả văn bản</div>
                    <CardContent>
                        <TextArea
                            value={fileContent}
                            onChange={(e) => setFileContent(e.target.value)}
                            placeholder="Kết quả chuyển đổi file sang văn bản..."
                            style={{ height: '300px', border: '1px solid #FF6600' }}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
