import { useState } from "react";
import { Card, Radio, Input, Button, Slider, Upload } from "antd";
import { CardContent, CircularProgress } from "@mui/material";
import { axiosApi } from "../network/api/api";
import { toast } from "react-toastify";
import { FileText, XCircle } from "lucide-react";

export default function QuizApp() {
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [showReview, setShowReview] = useState(false);
    const [textInput, setTextInput] = useState("");
    const [questions, setQuestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [requestedQuestions, setRequestedQuestions] = useState(10);
    const [fileName, setFileName] = useState("");
    const [fileContent, setFileContent] = useState("");

    const handleSelect = (questionId, selectedOptionId) => {
        setSelectedAnswers((prev) => ({ ...prev, [questionId]: selectedOptionId }));
    };

    const calculateScore = () => {
        return questions.reduce((score, q) => (selectedAnswers[q.id] === q.correctAnswerId ? score + 1 : score), 0);
    };

    const nextQuestion = () => setCurrentQuestionIndex((prev) => prev + 1);
    const prevQuestion = () => setCurrentQuestionIndex((prev) => prev - 1);

    const handleGenerateQuiz = async () => {
        const content = textInput.trim() || fileContent.trim();
        if (!content) {
            toast.warning("Vui lòng nhập văn bản hoặc tải lên tệp");
            return;
        }
        setIsLoading(true);
        try {
            const response = await axiosApi.generateQuiz({ content, numQuestions: requestedQuestions });
            if (response.data && Array.isArray(response.data.questions)) {
                if (response.data.questions.length < requestedQuestions) {
                    toast.warning(`Nội dung không đủ để tạo ${requestedQuestions} câu hỏi. Đã tạo ${response.data.questions.length} câu hỏi.`);
                } else {
                    toast.success("Tạo câu hỏi thành công!");
                }
                setQuestions(response.data.questions);
            }
        } catch {
            toast.error("Nội dung không đủ để tạo câu hỏi. Vui lòng thử lại!");
        }
        setIsLoading(false);
    };

    const handleFileUpload = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const allowedDocs = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        const allowedImages = ["image/png", "image/jpeg", "image/jpg"];

        const isDoc = allowedDocs.includes(file.type);
        const isImage = allowedImages.includes(file.type);
        if (!isDoc && !isImage) {
            toast.warning("Chỉ chấp nhận file PDF, DOC hoặc hình ảnh (PNG, JPG)");
            return;
        }
        setFileName(file.name);
        try {
            const formData = new FormData();
            formData.append(isDoc ? "file" : "image", file);
            formData.append("filename", file.name);

            const response = isDoc
                ? await axiosApi.uploadFileText(formData)
                : await axiosApi.uploadImgText(formData);

            if (response?.success) {
                const extractedText = response.text || "";
                setFileContent(extractedText);
                setTextInput(extractedText);
                toast.success(`Tải ${isDoc ? "file" : "hình ảnh"} lên thành công!`);
            } else {
                setFileContent(response.text || "");
                toast.warning("Không thể trích xuất văn bản từ file.");
            }
        } catch (error) {
            setFileContent("");
            console.error("Lỗi tải file:", error);
            toast.error("Không thể tải file. Vui lòng thử lại!");
        }
    };

    const handleSubmitQuiz = () => {
        setShowResults(true);
        setShowReview(true);
    };

    const handleResetQuiz = () => {
        setShowResults(false);
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
        setShowReview(false);
    };

    const allQuestionsAnswered = Object.keys(selectedAnswers).length === questions.length;

    return (
        <div className="py-20">
            <div className="p-6 max-w-3xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">
                {questions.length > 0 ? (
                    <>
                        <h2 className="text-2xl font-bold text-center mb-4">Trắc nghiệm</h2>
                        <div className="flex justify-center mb-4">
                            {questions.map((_, index) => (
                                <div
                                    key={index}
                                    className={`mx-1 px-2  rounded-full cursor-pointer ${selectedAnswers[questions[index].id] ? 'bg-primaryColor text-white' : 'bg-gray-300 text-gray-700'}`}
                                    onClick={() => setCurrentQuestionIndex(index)}
                                >
                                    {index + 1}
                                </div>
                            ))}
                        </div>
                        <Card className="p-6 mt-6 shadow-md">
                            <p className="font-semibold text-lg">{`${currentQuestionIndex + 1}. ${questions[currentQuestionIndex].question}`}</p>
                            <Radio.Group
                                className="w-full mt-4"
                                onChange={(e) => handleSelect(questions[currentQuestionIndex].id, e.target.value)}
                                value={selectedAnswers[questions[currentQuestionIndex].id] || ""}
                            >
                                {questions[currentQuestionIndex].options.map((option) => {
                                    const isCorrect = option.id === questions[currentQuestionIndex].correctAnswerId;
                                    const isSelected = selectedAnswers[questions[currentQuestionIndex].id] === option.id;

                                    return (
                                        <Radio
                                            key={option.id}
                                            value={option.id}
                                            className={`block mt-2 p-2 rounded transition-all duration-300 ${showResults ? (isCorrect ? "bg-green-200 text-green-700" : isSelected ? "bg-red-200 text-red-700" : "") : "hover:bg-gray-100"}`}
                                        >
                                            {option.text}
                                        </Radio>
                                    );
                                })}
                            </Radio.Group>
                        </Card>

                        <div className="flex justify-between mt-6">
                            <Button onClick={prevQuestion} disabled={currentQuestionIndex === 0} className="bg-primaryColor text-white px-4 py-2 rounded hover:bg-primaryColor">Quay lại</Button>
                            {currentQuestionIndex < questions.length - 1 ? (
                                <Button onClick={nextQuestion} className="bg-white text-primaryColor px-4 py-2 rounded">Tiếp theo</Button>
                            ) : (
                                showResults ? (
                                    <Button onClick={handleResetQuiz} className="bg-primaryColor text-white px-4 py-2 rounded">Làm lại bài</Button>
                                ) : (
                                    <Button onClick={handleSubmitQuiz} className="bg-primaryColor text-white px-4 py-2 rounded" disabled={!allQuestionsAnswered}>Nộp bài</Button>
                                )
                            )}
                        </div>

                        {showResults && (
                            <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
                                <p className="font-semibold text-lg">Điểm của bạn: {calculateScore()} / {questions.length}</p>
                            </div>
                        )}

                        {showReview && (
                            <div className="mt-6">
                                <h3 className="text-xl font-bold text-center mb-4">Xem lại kết quả đúng</h3>
                                {questions.map((question, index) => (
                                    <Card key={question.id} className="p-4 mb-4 shadow-md">
                                        <p className="font-semibold">{`${index + 1}. ${question.question}`}</p>
                                        <Radio.Group
                                            className="w-full mt-2"
                                            value={question.correctAnswerId}
                                            disabled
                                        >
                                            {question.options.map((option) => {
                                                const isCorrect = option.id === question.correctAnswerId;
                                                const isSelected = selectedAnswers[question.id] === option.id;

                                                return (
                                                    <Radio
                                                        key={option.id}
                                                        value={option.id}
                                                        className={`block mt-2 p-2 rounded transition-all duration-300 ${isCorrect ? "bg-green-200 text-green-700" : isSelected ? "bg-red-200 text-red-700" : ""}`}
                                                    >
                                                        {option.text}
                                                    </Radio>
                                                );
                                            })}
                                        </Radio.Group>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <h2 className="text-3xl text-center mb-4">Tạo câu hỏi trắc nghiệm</h2>
                        <CardContent>
                            <label
                                htmlFor="dropzone-file"
                                className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                            >
                                <div className="flex flex-col items-center justify-center p-5">
                                    <Upload className="w-5 h-5 text-gray-500" />
                                    <p className="text-sm text-gray-500">
                                        <span className="font-semibold">Nhấn để tải lên</span> hoặc kéo và thả
                                    </p>
                                    <p className="text-xs text-gray-500">Tập tin PDF, DOC hoặc hình ảnh (PNG, JPG, JPEG)</p>
                                </div>
                                <input
                                    id="dropzone-file"
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileUpload}
                                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                />
                            </label>
                            {fileName && (
                                <div className="mt-2 flex justify-between items-center text-sm text-gray-500 border border-gray-300 rounded-md p-2 w-full">
                                    <div className="flex items-center">
                                        <FileText className="inline mr-2" size={16} />
                                        <span className="truncate max-w-xs">{fileName}</span>
                                    </div>
                                    <button
                                        onClick={() => { setFileName(''); setFileContent(''); setTextInput(''); }}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <XCircle size={18} />
                                    </button>
                                </div>
                            )}
                        </CardContent>
                        <div className="px-4">
                            <Input.TextArea
                                rows={15}
                                placeholder="Nhập hoặc dán văn bản vào đây..."
                                value={textInput}
                                onChange={(e) => setTextInput(e.target.value)}
                                className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
                            /></div>

                        <div className="mt-4 px-4">
                            <p className="font-semibold">Số lượng câu hỏi: {requestedQuestions}</p>
                            <Slider
                                min={1}
                                max={50}
                                value={requestedQuestions}
                                onChange={(value) => setRequestedQuestions(value)}
                            />
                        </div>
                        <div className="text-center mt-4">
                            <Button
                                onClick={handleGenerateQuiz}
                                disabled={isLoading}
                                className="bg-white text-primaryColor px-6 py-2 rounded"
                            >
                                {isLoading ? (
                                    <>
                                        <CircularProgress size={20} className="mr-2" /> Đang xử lý...
                                    </>
                                ) : "TẠO CÂU HỎI"}
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}