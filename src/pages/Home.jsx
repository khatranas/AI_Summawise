import React from "react";
import { Card, Button, Input, Typography, Carousel } from "antd";
import Banner from "../assets/image/banner.png";
import featuresData from "../data/features-data";
import teamData, { reviews } from "../data/team-data";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

export function Home() {
    const navigate = useNavigate()
    return (
        <div>
            <div className="relative w-full h-screen overflow-hidden">
                {/* Hình nền */}
                <img src={Banner} className="absolute inset-0 w-full h-full object-cover" alt="background" />
            </div>
            <section className="bg-white pb-20 pt-10">
                <div className="container mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuresData.map(({ title, description }) => (
                        <Card key={title} title={title} className="shadow-md p-10">
                            <Typography.Paragraph>{description}</Typography.Paragraph>
                        </Card>
                    ))}
                </div>
            </section>
            <section className="py-10 bg-neutral-100">
                <div className="container mx-auto text-center">
                    <div className="font-bold text-3xl">Trải nghiệm tóm tắt văn bản ngay</div>
                    <div className="font-normal text-xl mt-2">
                        Chỉ cần nhập nội dung cần tóm tắt và để AI giúp bạn xử lý nhanh chóng.
                    </div>
                    <div className="max-w-48 mx-auto mt-4">
                        <Button
                            size="large"
                            className="mt-4 w-full bg-primaryColor text-white"
                            onClick={() => navigate("/summaryText")}
                        >
                            Tóm tắt ngay
                        </Button>
                    </div>
                </div>
            </section>
            {/* <section className="py-10">
                <div className="container mx-auto text-center">
                    <Typography.Title level={2}>Học viên của chúng tôi</Typography.Title>
                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {teamData.map(({ img, name, position }) => (
                            <Card key={name} cover={<img alt={name} src={img} className="h-56 object-cover" />}>
                                <Card.Meta title={name} description={position} />
                            </Card>
                        ))}
                    </div>
                </div>
            </section> */}

            <section id="ai-question-generator" className="py-24 bg-neutral-100">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-10">
                        Khám phá các công cụ tạo câu hỏi bằng <span className="text-blue-600">AI</span>
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-6">
                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-file-earmark-text text-4xl text-blue-500"></i>
                            <p className="mt-4 text-lg font-semibold">Trắc nghiệm tự động</p>
                            <span className="block text-sm text-gray-500">Tạo đề thi nhanh chóng</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-chat-square-dots text-4xl text-green-500"></i>
                            <p className="mt-4 text-lg font-semibold">Câu hỏi mở</p>
                            <span className="block text-sm text-gray-500">Tạo câu hỏi sáng tạo</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-bar-chart text-4xl text-purple-500"></i>
                            <p className="mt-4 text-lg font-semibold">Phân tích đề thi</p>
                            <span className="block text-sm text-gray-500">Tối ưu nội dung kiểm tra</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-lightbulb text-4xl text-red-500"></i>
                            <p className="mt-4 text-lg font-semibold">Gợi ý câu trả lời</p>
                            <span className="block text-sm text-gray-500">Hỗ trợ học tập thông minh</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-robot text-4xl text-yellow-500"></i>
                            <p className="mt-4 text-lg font-semibold">Tạo câu hỏi theo chủ đề</p>
                            <span className="block text-sm text-gray-500">Phù hợp mọi lĩnh vực</span>
                        </div>
                    </div>
                </div>
            </section>


            <section className="reviews-section py-20 bg-gray-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-800">Đánh giá từ người dùng</h2>
                        <p className="text-gray-600 mt-2">
                            Những nhận xét chân thực từ người dùng về website của chúng tôi.
                        </p>
                    </div>
                    <Carousel autoplay dots={true} slidesToShow={3} responsive={[{ breakpoint: 1024, settings: { slidesToShow: 2 } }, { breakpoint: 640, settings: { slidesToShow: 1 } }]}>
                        {reviews.map((review, index) => (
                            <div key={index} className="px-3">
                                <div className="bg-white p-6 rounded-lg shadow-lg">
                                    <div className="flex items-center mb-4">
                                        <img
                                            src={review.image}
                                            alt={review.name}
                                            className="w-12 h-12 rounded-full mr-3"
                                        />
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{review.name}</h4>
                                        </div>
                                    </div>
                                    <p className="text-gray-700">"{review.review}"</p>
                                    <div className="mt-4 text-yellow-500">
                                        {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>
            </section>

            <section className="relative py-16">
                <div className="absolute inset-0 bg-white  border border-neutral-300"></div>
                <div className="container mx-auto px-6 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="text-primaryColor">
                            <h2 className="text-3xl font-bold mb-4">Cộng đồng học tập bằng AI</h2>
                            <p className="text-lg">
                                Tham gia ngay cộng đồng học tập bằng AI để nâng cao kỹ năng, khám phá các công nghệ mới và phát triển sự nghiệp trong lĩnh vực trí tuệ nhân tạo.
                            </p>
                            <p className="mt-2 text-black">
                                Đã có{" "}
                                <span className="font-semibold text-yellow-400 text-2xl">
                                    <CountUp start={22000} end={25000} duration={3} separator="," />
                                    +
                                </span>{" "}
                                người dùng tham gia.
                            </p>
                        </div>
                        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-end space-y-4 lg:space-y-0 lg:space-x-4">
                            <a href="/sign-up" className="bg-primaryColor text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-neutral-00 transition">
                                Đăng ký tài khoản
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 px-4">
                <div className="container mx-auto text-center">
                    <Typography.Title level={2}>Liên hệ với chúng tôi</Typography.Title>
                    <Typography.Paragraph>
                        Để sử dụng công cụ tóm tắt văn bản của chúng tôi, hãy điền vào mẫu và chúng tôi sẽ liên hệ lại trong vòng 24 giờ.
                    </Typography.Paragraph>
                    <form className="mx-auto w-full mt-8 max-w-lg">
                        <div className="mb-4 flex gap-4">
                            <Input size="large" placeholder="Họ và tên" />
                            <Input size="large" placeholder="Địa chỉ Email" />
                        </div>
                        <TextArea rows={6} placeholder="Tin nhắn" />
                        <Button size="large" className="mt-6 w-full bg-primaryColor text-white">
                            Gửi tin nhắn
                        </Button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Home;
