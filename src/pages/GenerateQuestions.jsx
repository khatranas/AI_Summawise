import React, { useState } from "react"
import { Upload, FileText, Book } from "lucide-react"
import TextArea from "antd/es/input/TextArea"
import { Card } from "antd"
import { CardContent, CardHeader } from "@mui/material"

export default function UploadQuestion() {
    const [fileContent, setFileContent] = useState("")
    const [fileName, setFileName] = useState("")
    // const { messages, handleSubmit } = useChat()

    const handleFileUpload = async (event) => {
        const file = event.target.files && event.target.files[0]
        if (!file) return

        setFileName(file.name)

        if (file.type === "application/pdf") {
            const formData = new FormData()
            formData.append("file", file)
            const response = await fetch("/api/read-pdf", {
                method: "POST",
                body: formData,
            })
            const text = await response.text()
            setFileContent(text)
        } else {
            const text = await file.text()
            setFileContent(text)
        }
    }

    const generateQuestions = (e) => {
        e.preventDefault()
        console.log("Generating questions with file content:", fileContent)
    }

    return (
        <div className="container mx-auto p-4 py-20">
            <h1 className="text-xl mb-4 text-primaryColor">TẢI TÀI LIỆU/ DÁN VĂN BẢN</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-serif">
                <Card className="font-serif">
                    <div className="text-xl ml-4 text-primaryColor">
                        Tải tài liệu
                    </div>
                    <CardContent>
                        <div className="flex items-center justify-center w-full">
                            <label
                                htmlFor="dropzone-file"
                                className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500"
                            >
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                    <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
                                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                        <span className="font-semibold">Nhấn để tải lên</span> hoặc kéo và thả
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Tập tin PDF hoặc TXT</p>
                                </div>
                                <input
                                    id="dropzone-file"
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileUpload}
                                    accept=".pdf,.txt"
                                />
                            </label>
                        </div>
                        {fileName && (
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                <FileText className="inline mr-2" size={16} />
                                {fileName}
                            </p>
                        )}
                    </CardContent>
                </Card>
                <Card className="font-serif">
                    <div className="text-xl ml-4 text-primaryColor">Nhập nội dung tài liệu</div>
                    <CardContent>
                        <TextArea
                            value={fileContent}
                            onChange={(e) => setFileContent(e.target.value)}
                            placeholder="Nhập nội dung văn bản cần tạo câu hỏi"
                            style={{
                                height: '250px',
                                border: '1px solid #FF6600',
                            }}
                        />
                    </CardContent>
                </Card>
            </div>
            <div className="mt-10 flex items-center justify-center">
                <form onSubmit={generateQuestions}>
                    <button type="submit" className="w-fit flex items-center text-center border  border-primaryColor text-primaryColor rounded-md px-16 py-4 hover:bg-primaryColor hover:text-white">
                        <Book className="mr-2 h-4 w-4" /> TẠO CÂU HỎI
                    </button>
                </form>
            </div>
        </div>
    )
}
