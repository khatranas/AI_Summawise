import React from "react";
import {
    Card,
    CardBody,
    CardHeader,
    Typography,
    IconButton,
    Input,
    Textarea,
    Checkbox,
} from "@material-tailwind/react";
import { FingerPrintIcon } from "@heroicons/react/24/solid";
import { PageTitle, Footer } from "@/widgets/layout";
import { FeatureCard, TeamCard } from "@/widgets/cards";
import { featuresData, teamData, contactData } from "@/data";
import Button from "../common/Button";
import channel4_profile from '../assets/img/channel4_profile.jpg'
import bg from '../assets/img/bg.webp'
export function Home() {
    return (
        <>
            <div className="relative flex h-screen content-center items-center justify-center">
                <img src={bg} className="absolute top-0 h-full w-full bg-cover bg-center" />
                <div className="absolute top-0 h-full w-full bg-[#3289FF]/20 bg-cover bg-center" />
                <div className="max-w-8xl container relative mx-auto">
                    <div className="flex flex-wrap items-center">
                        <div className="ml-auto mr-auto w-full px-4 text-center lg:w-8/12">
                            <Typography
                                variant="h1"
                                color="white"
                                className="mb-6 font-black"
                            >
                                Khám Phá Sức Mạnh Của AI Để Tóm Tắt Văn Bản
                            </Typography>
                            <Typography variant="lead" color="white" className="opacity-80">
                                Hãy để AI giúp bạn tóm tắt văn bản nhanh chóng và chính xác. Tăng cường khả năng học tập của bạn với công nghệ AI.
                            </Typography>
                        </div>
                    </div>
                </div>
            </div>
            <section className="-mt-32 bg-white px-4 pb-20 pt-4">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {featuresData.map(({ color, title, icon, description }) => (
                            <FeatureCard
                                key={title}
                                color={color}
                                title={title}
                                icon={React.createElement(icon, {
                                    className: "w-5 h-5 text-white",
                                })}
                                description={description}
                            />
                        ))}
                    </div>
                    <div className="mt-32 flex flex-wrap items-center">
                        <div className="mx-auto -mt-8 w-full px-4 md:w-5/12">
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-gray-900 p-2 text-center shadow-lg">
                                <FingerPrintIcon className="h-8 w-8 text-white " />
                            </div>
                            <Typography
                                variant="h3"
                                className="mb-3 font-bold"
                                color="blue-gray"
                            >
                                Làm việc cùng AI là một trải nghiệm học tập tuyệt vời
                            </Typography>
                            <Typography className="mb-8 font-normal text-blue-gray-500">
                                AI sẽ giúp bạn tóm tắt các văn bản dài, giúp bạn tiếp thu thông tin nhanh hơn và hiệu quả hơn. Không còn mất thời gian đọc quá nhiều, chỉ cần tóm tắt.
                                <br />
                                <br />
                                Với công cụ AI của chúng tôi, bạn sẽ có thể cải thiện hiệu quả học tập và quản lý thời gian tốt hơn.
                            </Typography>
                            <Button variant="filled">Bắt Đầu Ngay</Button>
                        </div>
                        <div className="mx-auto mt-24 flex w-full justify-center px-4 md:w-4/12 lg:mt-0">
                            <Card className="shadow-lg border shadow-gray-500/10 rounded-lg">
                                <CardHeader floated={false} className="relative h-56">
                                    <img
                                        alt="Card Image"
                                        src={channel4_profile}
                                        className="h-full w-full"
                                    />
                                </CardHeader>
                                <CardBody>
                                    <Typography variant="small" color="blue-gray" className="font-normal">AI Học Tập</Typography>
                                    <Typography
                                        variant="h5"
                                        color="blue-gray"
                                        className="mb-3 mt-2 font-bold"
                                    >
                                        Tóm Tắt Văn Bản Chính Xác
                                    </Typography>
                                    <Typography className="font-normal text-blue-gray-500">
                                        Công nghệ AI giúp bạn rút gọn những nội dung phức tạp và tóm tắt chúng một cách nhanh chóng. Hãy thử ngay để trải nghiệm sự khác biệt!
                                    </Typography>
                                </CardBody>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
            <section className="px-4 pt-20 pb-48">
                <div className="container mx-auto">
                    <PageTitle section="Đội ngũ của chúng tôi" heading="Những chuyên gia AI đằng sau sự đổi mới này">
                        Đội ngũ của chúng tôi gồm những chuyên gia AI tận tâm, luôn sáng tạo và cải tiến để mang lại những giải pháp học tập hiệu quả cho bạn.
                    </PageTitle>
                    <div className="mt-24 grid grid-cols-1 gap-12 gap-x-24 md:grid-cols-2 xl:grid-cols-4">
                        {teamData.map(({ img, name, position, socials }) => (
                            <TeamCard
                                key={name}
                                img={img}
                                name={name}
                                position={position}
                                socials={
                                    <div className="flex items-center gap-2">
                                        {socials.map(({ color, name }) => (
                                            <IconButton key={name} color={color} variant="text">
                                                <i className={`fa-brands text-xl fa-${name}`} />
                                            </IconButton>
                                        ))}
                                    </div>
                                }
                            />
                        ))}
                    </div>
                </div>
            </section>
            <section className="relative bg-white py-24 px-4">
                <div className="container mx-auto">
                    <PageTitle section="Dịch vụ của chúng tôi" heading="Xây dựng nền tảng học tập với AI">
                        Chúng tôi cung cấp các công cụ học tập AI giúp học sinh và sinh viên cải thiện kỹ năng học tập, tiết kiệm thời gian và nắm bắt kiến thức nhanh chóng.
                    </PageTitle>
                    <div className="mx-auto mt-20 mb-48 grid max-w-5xl grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
                        {contactData.map(({ title, icon, description }) => (
                            <Card
                                key={title}
                                color="transparent"
                                shadow={false}
                                className="text-center text-blue-gray-900"
                            >
                                <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-blue-gray-900 shadow-lg shadow-gray-500/20">
                                    {React.createElement(icon, {
                                        className: "w-5 h-5 text-white",
                                    })}
                                </div>
                                <Typography variant="h5" color="blue-gray" className="mb-2">
                                    {title}
                                </Typography>
                                <Typography className="font-normal text-blue-gray-500">
                                    {description}
                                </Typography>
                            </Card>
                        ))}
                    </div>
                    <PageTitle section="Liên hệ với chúng tôi" heading="Hãy bắt đầu với AI ngay hôm nay!">
                        Để sử dụng công cụ tóm tắt văn bản của chúng tôi, hãy điền vào mẫu và chúng tôi sẽ liên hệ lại trong vòng 24 giờ.
                    </PageTitle>
                    <form className="mx-auto w-full mt-12 lg:w-5/12">
                        <div className="mb-8 flex gap-8">
                            <Input variant="outlined" size="lg" label="Họ và tên" />
                            <Input variant="outlined" size="lg" label="Địa chỉ Email" />
                        </div>
                        <Textarea variant="outlined" size="lg" label="Tin nhắn" rows={8} />
                        <Button variant="gradient" size="lg" className="mt-8" fullWidth>
                            Gửi tin nhắn
                        </Button>
                    </form>
                </div>
            </section>
            <div className="bg-white">
                <Footer />
            </div>
        </>
    );
}

export default Home;
