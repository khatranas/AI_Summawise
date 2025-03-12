import { useRef } from "react";
import { Users, BookOpen, FileText } from "lucide-react";
import clsx from "clsx";

const Content4 = () => {
    const ref = useRef(null);

    const stats = [
        { icon: <Users className="w-24 h-24 text-white" />, title: "Người tham gia", value: "10,000" },
        { icon: <BookOpen className="w-24 h-24 text-white" />, title: "Bài ôn tập được tạo", value: "5,000" },
        { icon: <FileText className="w-24 h-24 text-white" />, title: "Người đánh giá", value: "1,000" },
    ];

    return (
        <div
            ref={ref}
            className={clsx(
                "py-32 overflow-hidden transition-opacity duration-700 bg-primaryColor dark:bg-primaryDark text-white"
            )}
        >
            <div className="relative z-10 container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-center items-center gap-20 md:gap-40">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center text-center"
                        >
                            <div className="mb-4">{stat.icon}</div>
                            <div className="text-6xl md:text-7xl font-extrabold">
                                {stat.value}
                            </div>
                            <div className="text-2xl md:text-4xl font-semibold mt-2">
                                {stat.title}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Content4;
