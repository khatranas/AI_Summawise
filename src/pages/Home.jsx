import React from "react";
import { Card, Button, Input, Typography, Carousel } from "antd";
import bg from "../assets/img/bg.webp";
import featuresData from "../data/features-data";
import teamData, { reviews } from "../data/team-data";
import CountUp from "react-countup";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

export function Home() {
    const navigate = useNavigate()
    return (
        <div>
            <div className="relative flex h-screen items-center justify-center">
                <img src={bg} className="absolute top-0 h-full w-full object-cover" alt="background" />
                <div className="absolute top-0 h-full w-full bg-[#3289FF]/20" />
                <div className="container relative mx-auto text-center text-white">
                    <div className="mb-6 font-bold text-3xl">
                        Khám Phá Sức Mạnh Của AI Để Tóm Tắt Văn Bản
                    </div>
                    <div className="opacity-80 text-2xl">
                        Hãy để AI giúp bạn tóm tắt văn bản nhanh chóng và chính xác. Tăng cường khả năng học tập của bạn với công nghệ AI.
                    </div>
                </div>
            </div>

            <section className="-mt-32 bg-white px-8 pb-10 pt-4">
                <div className="container mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuresData.map(({ title, description }) => (
                        <Card key={title} title={title} className="shadow-md">
                            <Typography.Paragraph>{description}</Typography.Paragraph>
                        </Card>
                    ))}
                </div>
            </section>
            <section className="py-10 bg-gray-100">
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
            <section className="py-10">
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
            </section>

            <section id="categories-section" className="py-24 bg-neutral-200">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-10">Khám phá các khóa học <span className="text-blue-600">Học cùng AI</span></h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-6">
                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-code text-4xl text-blue-500"></i>
                            <p className="mt-4 text-lg font-semibold">Lập trình AI</p>
                            <span className="block text-sm text-gray-500">500 học viên</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-graph-up text-4xl text-green-500"></i>
                            <p className="mt-4 text-lg font-semibold">Phân tích dữ liệu</p>
                            <span className="block text-sm text-gray-500">320 học viên</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-chat-dots text-4xl text-purple-500"></i>
                            <p className="mt-4 text-lg font-semibold">Chatbot & NLP</p>
                            <span className="block text-sm text-gray-500">280 học viên</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-brush text-4xl text-red-500"></i>
                            <p className="mt-4 text-lg font-semibold">Thiết kế đồ họa AI</p>
                            <span className="block text-sm text-gray-500">150 học viên</span>
                        </div>

                        <div className="bg-white shadow-lg rounded-lg p-6 text-center">
                            <i className="bi bi-gear text-4xl text-yellow-500"></i>
                            <p className="mt-4 text-lg font-semibold">Tự động hóa</p>
                            <span className="block text-sm text-gray-500">210 học viên</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="reviews-section py-20 bg-gray-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-800">Đánh giá từ học viên</h2>
                        <p className="text-gray-600 mt-2">
                            Những nhận xét chân thực từ người học về khóa học AI của chúng tôi.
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
                                            <p className="text-sm text-gray-500">Học viên khóa "{review.course}"</p>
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

            <section className="relative bg-blue-600 py-16">
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="container mx-auto px-6 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="text-white">
                            <h2 className="text-3xl font-bold mb-4">Cộng đồng học tập cùng AI</h2>
                            <p className="text-lg">
                                Tham gia ngay cộng đồng học tập AI để nâng cao kỹ năng, khám phá các công nghệ mới và phát triển sự nghiệp trong lĩnh vực trí tuệ nhân tạo.
                            </p>
                            <p className="mt-2 text-gray-300">
                                Đã có{" "}
                                <span className="font-semibold text-yellow-400 text-2xl">
                                    <CountUp start={22000} end={25000} duration={3} separator="," />
                                    +
                                </span>{" "}
                                học viên tham gia.
                            </p>
                        </div>
                        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-end space-y-4 lg:space-y-0 lg:space-x-4">
                            <a href="/sign-up" className="bg-yellow-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-600 transition">
                                Đăng ký tài khoản
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-10 px-4">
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
