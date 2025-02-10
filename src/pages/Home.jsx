import React from "react";
import { Card, Button, Input, Typography } from "antd";
import bg from "../assets/img/bg.webp";
import featuresData from "../data/features-data";
import teamData from "../data/team-data";

const { TextArea } = Input;

export function Home() {
    return (
        <div>
            <div className="relative flex h-screen items-center justify-center">
                <img src={bg} className="absolute top-0 h-full w-full object-cover" alt="background" />
                <div className="absolute top-0 h-full w-full bg-[#3289FF]/20" />
                <div className="container relative mx-auto text-center text-primaryColor">
                    <Typography.Title level={1} className="mb-6">
                        Khám Phá Sức Mạnh Của AI Để Tóm Tắt Văn Bản
                    </Typography.Title>
                    <Typography.Paragraph className="opacity-80 text-lg">
                        Hãy để AI giúp bạn tóm tắt văn bản nhanh chóng và chính xác. Tăng cường khả năng học tập của bạn với công nghệ AI.
                    </Typography.Paragraph>
                </div>
            </div>

            <section className="-mt-32 bg-white px-4 pb-20 pt-4">
                <div className="container mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuresData.map(({ title, description }) => (
                        <Card key={title} title={title} className="shadow-md">
                            <Typography.Paragraph>{description}</Typography.Paragraph>
                        </Card>
                    ))}
                </div>
            </section>

            <section className="px-4 pt-20 pb-48">
                <div className="container mx-auto text-center">
                    <Typography.Title level={2}>Đội ngũ của chúng tôi</Typography.Title>
                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {teamData.map(({ img, name, position }) => (
                            <Card key={name} cover={<img alt={name} src={img} className="h-56 object-cover" />}>
                                <Card.Meta title={name} description={position} />
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-24 px-4">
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
                        <Button type="primary" size="large" className="mt-6 w-full">
                            Gửi tin nhắn
                        </Button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Home;
