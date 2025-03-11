import { useState } from "react";
import { Radio, Input, Button, Slider, Upload } from "antd";
import { CircularProgress } from "@mui/material";
import { axiosApi } from "../network/api/api";
import { toast } from "react-toastify";
import { FileText, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { questionsAtom, selectedAnswersAtom } from "../network/recoil/Login";
import { useRecoilState } from "recoil";

export default function QuizApp() {
    const [questions, setQuestions] = useRecoilState(questionsAtom);
    const [selectedAnswers, setSelectedAnswers] = useRecoilState(selectedAnswersAtom);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [textInput, setTextInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [requestedQuestions, setRequestedQuestions] = useState(10);
    const [fileName, setFileName] = useState("");
    const [fileContent, setFileContent] = useState("");
    const navigate = useNavigate();

    const handleSelect = (questionId, selectedOptionId) => {
        setSelectedAnswers((prev) => ({ ...prev, [questionId]: selectedOptionId }));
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

    const handleSubmitQuiz = async () => {
        navigate('/result')
    };

    const allQuestionsAnswered = Object.keys(selectedAnswers).length === questions.length;

    return (
        <div className="min-h-screen w-full bg-white">
            <div className="px-4 md:px-8 py-10 max-w-6xl mx-auto">
                {questions.length > 0 ? (
                    <>
                        {/* Title */}
                        <h2 className="text-4xl font-bold text-center text-primaryColor mb-10">
                            Trắc nghiệm
                        </h2>

                        {/* Question Indicators */}
                        <div className="flex justify-center flex-wrap gap-3 mb-10">
                            {questions.map((_, index) => (
                                <div
                                    key={index}
                                    className={`flex items-center justify-center w-12 h-12 text-base font-medium rounded-full cursor-pointer transition-all duration-300 ${selectedAnswers[questions[index].id]
                                        ? "bg-primaryColor text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                        }`}
                                    onClick={() => setCurrentQuestionIndex(index)}
                                >
                                    {index + 1}
                                </div>
                            ))}
                        </div>

                        {/* Current Question */}
                        <div className="p-6 md:p-8 rounded-2xl bg-gray-50">
                            <p className="font-semibold text-2xl mb-6 text-gray-900">{`Câu ${currentQuestionIndex + 1}: ${questions[currentQuestionIndex].question}`}</p>
                            <Radio.Group
                                className="w-full space-y-4"
                                onChange={(e) =>
                                    handleSelect(
                                        questions[currentQuestionIndex].id,
                                        e.target.value
                                    )
                                }
                                value={
                                    selectedAnswers[questions[currentQuestionIndex].id] || ""
                                }
                            >
                                {questions[currentQuestionIndex].options.map((option) => {

                                    return (
                                        <Radio
                                            key={option.id}
                                            value={option.id}
                                            className={`block p-4 rounded-xl transition-all duration-300 cursor-pointer text-lg`}
                                        >
                                            {option.text}
                                        </Radio>
                                    );
                                })}
                            </Radio.Group>
                        </div>

                        {/* Navigation */}
                        <div className="flex justify-between items-center mt-10">
                            <Button
                                onClick={prevQuestion}
                                disabled={currentQuestionIndex === 0}
                                className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                            >
                                Quay lại
                            </Button>

                            {currentQuestionIndex < questions.length - 1 ? (
                                <Button
                                    onClick={nextQuestion}
                                    className="bg-primaryColor text-white px-6 py-3 rounded-lg hover:!bg-white hover:!text-primaryColor hover:!border-primaryColor"
                                >
                                    Tiếp theo
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleSubmitQuiz}
                                    disabled={!allQuestionsAnswered}
                                    className="bg-primaryColor text-white px-6 py-3 rounded-lg hover:bg-primaryColor/90 disabled:opacity-50"
                                >
                                    Nộp bài
                                </Button>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        {/* Create Quiz UI */}
                        <h2 className="text-4xl font-bold text-center text-primaryColor mb-10">
                            Tạo câu hỏi trắc nghiệm
                        </h2>

                        <div className="w-full flex flex-col gap-6">
                            {/* Upload Section */}
                            <div className="w-full">
                                <label
                                    htmlFor="dropzone-file"
                                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all"
                                >
                                    <div className="flex flex-col items-center p-4">
                                        <Upload className="w-8 h-8 text-gray-400 mb-2" />
                                        <p className="text-gray-500">
                                            <span className="font-semibold">Nhấn để tải lên</span> hoặc
                                            kéo và thả
                                        </p>
                                        <p className="text-sm text-gray-400">
                                            PDF, DOC hoặc hình ảnh (PNG, JPG)
                                        </p>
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
                                    <div className="mt-4 flex justify-between items-center p-4 rounded-lg bg-gray-100">
                                        <div className="flex items-center">
                                            <FileText className="mr-2 text-gray-500" size={20} />
                                            <span className="truncate">{fileName}</span>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setFileName("");
                                                setFileContent("");
                                                setTextInput("");
                                            }}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <XCircle size={20} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Text Input */}
                            <div className="w-full">
                                <Input.TextArea
                                    rows={10}
                                    placeholder="Nhập hoặc dán nội dung vào đây..."
                                    value={textInput}
                                    onChange={(e) => setTextInput(e.target.value)}
                                    className="w-full p-4 !border-primaryColor"
                                />
                            </div>

                            {/* Number of Questions */}
                            <div className="mt-6 px-2">
                                <div className="flex justify-between mb-2">
                                    <p className="font-semibold text-gray-700">Số lượng câu hỏi: {requestedQuestions}</p>
                                </div>
                                <Slider min={1} max={50} value={requestedQuestions} onChange={(value) => setRequestedQuestions(value)} />
                            </div>
                            {/* Generate Button */}
                            <div className="text-center">
                                <Button
                                    onClick={handleGenerateQuiz}
                                    disabled={isLoading}
                                    className="bg-primaryColor text-white px-8 p-6 rounded-lg hover:!bg-white hover:!text-primaryColor hover:!border-primaryColor"
                                >
                                    {isLoading ? (
                                        <>
                                            <CircularProgress size={20} className="mr-2" />
                                            Đang xử lý...
                                        </>
                                    ) : (
                                        "TẠO CÂU HỎI"
                                    )}
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );


}