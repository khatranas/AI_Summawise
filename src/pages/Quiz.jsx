import { useState } from "react";
import { Card, Radio, Input, Button, Progress } from "antd";
import { CircularProgress } from "@mui/material";
import { axiosApi } from "../network/api/api";
import { toast } from "react-toastify";

export default function QuizApp() {
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [textInput, setTextInput] = useState("");
    const [questions, setQuestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSelect = (questionId, selectedOptionId) => {
        setSelectedAnswers((prev) => ({ ...prev, [questionId]: selectedOptionId }));
    };

    const calculateScore = () => {
        return questions.reduce((score, q) => (selectedAnswers[q.id] === q.correctAnswerId ? score + 1 : score), 0);
    };

    const nextQuestion = () => setCurrentQuestionIndex((prev) => prev + 1);
    const prevQuestion = () => setCurrentQuestionIndex((prev) => prev - 1);

    const handleGenerateQuiz = async () => {
        if (!textInput.trim()) {
            toast.warning("Vui lòng nhập văn bản");
            return;
        }
        setIsLoading(true);
        try {
            const response = await axiosApi.generateQuiz({ content: textInput.trim() });
            if (response.data && Array.isArray(response.data.questions)) {
                setQuestions(response.data.questions);
                toast.success("Tạo câu hỏi thành công!");
            }
            // eslint-disable-next-line no-unused-vars
        } catch (error) {
            toast.error("Không thể tạo câu hỏi. Vui lòng thử lại!");
        }
        setIsLoading(false);
    };

    const handleSubmitQuiz = () => {
        if (questions.some(q => !selectedAnswers[q.id])) {
            toast.warning("Vui lòng trả lời tất cả câu hỏi trước khi nộp bài!");
            return;
        }
        setShowResults(true);
    };

    return (
        <div className="py-20">
            <div className="p-6 max-w-3xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">
                {questions.length > 0 ? (
                    <>
                        <h2 className="text-2xl font-bold text-center mb-4">Trắc nghiệm</h2>
                        <Progress percent={((currentQuestionIndex + 1) / questions.length) * 100} />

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
                                <Button onClick={handleSubmitQuiz} className="bg-primaryColor text-white px-4 py-2 rounded">Nộp bài</Button>
                            )}
                        </div>

                        {showResults && (
                            <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
                                <p className="font-semibold text-lg">Điểm của bạn: {calculateScore()} / {questions.length}</p>
                                <Button onClick={() => {
                                    setShowResults(false);
                                    setCurrentQuestionIndex(0);
                                    setSelectedAnswers({});
                                }} className="mt-4 text-primaryColor px-4 py-2 rounded">Làm lại bài</Button>
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold text-center mb-4">Tạo câu hỏi trắc nghiệm</h2>
                        <Input.TextArea
                            rows={20}
                            placeholder="Nhập hoặc dán văn bản vào đây..."
                            value={textInput}
                            onChange={(e) => setTextInput(e.target.value)}
                            className="w-full p-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
                        />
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
