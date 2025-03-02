import { useState } from "react";
import { Card, Radio, Badge } from "antd";
import { Button, CardContent, CircularProgress } from "@mui/material";
import { FileText, Upload, XCircle } from "lucide-react";
import { axiosApi } from "../network/api/api";
import { toast } from "react-toastify";

const questions = [
    {
        id: 1,
        question: "Thủ đô của Pháp là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "C. Paris",
    },
    {
        id: 2,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 3,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 4,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 5,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 6,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 7,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 8,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 9,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 10,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 1,
        question: "Thủ đô của Pháp là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "C. Paris",
    },
    {
        id: 2,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 3,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 4,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 5,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 6,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 7,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 8,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
    {
        id: 9,
        question: "Thủ đô của Đức là gì?",
        options: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
        answer: "A. Berlin",
    },
    {
        id: 10,
        question: "Ai là tác giả của 'Giết con chim nhại'?",
        options: ["A. Harper Lee", "B. J.K. Rowling", "C. Ernest Hemingway", "D. Mark Twain"],
        answer: "A. Harper Lee",
    },
];

export default function QuizApp() {
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [fileName, setFileName] = useState("");
    const [fileContent, setFileContent] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSelect = (questionId, answer) => {
        setSelectedAnswers({ ...selectedAnswers, [questionId]: answer });
    };

    const calculateScore = () => {
        return questions.filter((q) => selectedAnswers[q.id] === q.answer).length;
    };

    const nextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const prevQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;

        if (!["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(file.type)) {
            toast.warning("Chỉ chấp nhận file PDF hoặc DOC");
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
        <div className="p-28 max-w-6xl mx-auto">
            {!fileContent ? (
                <>
                    <CardContent>
                        <label
                            htmlFor="dropzone-file"
                            className="flex flex-col items-center justify-center w-full h-96 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                        >
                            <div className="flex flex-col items-center justify-center p-5">
                                <Upload className="w-5 h-5 text-gray-500" />
                                <p className="text-sm text-gray-500">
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
                        {fileName && (
                            <div className="mt-2 flex justify-between items-center text-sm text-gray-500 border border-gray-300 rounded-md p-2 w-full">
                                <div className="flex items-center">
                                    <FileText className="inline mr-2" size={16} />
                                    <span className="truncate max-w-xs">{fileName}</span>
                                </div>
                                <button
                                    onClick={() => { setFileName(''); setFileContent('') }}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <XCircle size={18} />
                                </button>
                            </div>
                        )}
                    </CardContent>
                    <div className="px-4 text-center">
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={!fileContent}
                            startIcon={isLoading ? <CircularProgress size={20} /> : null}
                            sx={{ whiteSpace: 'nowrap', flexShrink: 0, minWidth: 130, maxHeight: 55 }}
                        >
                            {isLoading ? 'Đang xử lý...' : 'TẠO CÂU HỎI'}
                        </Button>
                    </div>
                </>
            ) : (
                <>
                    <div className="col-span-3 p-5 bg-white border border-primaryColor rounded-2xl shadow-md">
                        <div className="text-center text-lg">
                            <h2 className="font-semibold">Trắc nghiệm</h2>
                            <div>Văn tả cảnh</div>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-5 px-5">
                            {questions.map((q, index) => (
                                <div key={q.id} className="w-10 h-10 flex items-center justify-center rounded-full">
                                    <Badge
                                        count={index + 1}
                                        style={{
                                            backgroundColor: currentQuestionIndex === index ? "#FF6600" : "#d9d9d9",
                                            fontSize: "16px",
                                            width: "40px",
                                            height: "40px",
                                            lineHeight: "40px",
                                            borderRadius: "50%",
                                        }}
                                    />
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Hiển thị chỉ 1 câu hỏi */}
                    <div className="mt-6">
                        <Card className="p-4">
                            <p className="font-semibold">{`${currentQuestionIndex + 1}. ${questions[currentQuestionIndex].question}`}</p>
                            <Radio.Group
                                onChange={(e) => handleSelect(questions[currentQuestionIndex].id, e.target.value)}
                                value={selectedAnswers[questions[currentQuestionIndex].id] || ""}
                            >
                                {questions[currentQuestionIndex].options.map((option, idx) => (
                                    <Radio key={idx} value={option} className="block mt-2">
                                        {option}
                                    </Radio>
                                ))}
                            </Radio.Group>
                        </Card>
                    </div>

                    <div className="flex justify-between mt-4">
                        <Button
                            onClick={prevQuestion}
                            disabled={currentQuestionIndex === 0}
                            className="bg-gray-300 text-black px-6 py-2 rounded-full"
                        >
                            Quay lại
                        </Button>

                        {currentQuestionIndex < questions.length - 1 ? (
                            <Button
                                onClick={nextQuestion}
                                className="px-6 py-2 rounded-full"
                            >
                                Tiếp theo
                            </Button>
                        ) : (
                            <Button
                                onClick={() => setShowResults(true)}
                                className="px-6 py-2 rounded-full"
                            >
                                Nộp bài
                            </Button>
                        )}
                    </div>

                    {showResults && (
                        <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
                            <p className="font-semibold text-lg">Điểm của bạn: {calculateScore()} / {questions.length}</p>
                            <Button
                                onClick={() => {
                                    setShowResults(false);
                                    setCurrentQuestionIndex(0);
                                    setSelectedAnswers({});
                                }}
                                className="mt-4 px-6 py-2 rounded-full"
                            >
                                Làm lại bài
                            </Button>
                        </div>
                    )}</>
            )
            }
        </div >
    );
}
