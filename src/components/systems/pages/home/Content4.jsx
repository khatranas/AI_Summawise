"use client"

import { useState, useEffect, useRef } from "react"
import { Users, BookOpen, FileText } from "lucide-react"

const Content4 = () => {
    const [inView, setInView] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true)
                    observer.unobserve(entry.target)
                }
            },
            {
                threshold: 0.1,
            }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current)
            }
        }
    }, [])

    const stats = [
        { icon: <Users className="w-24 h-24 text-primaryColor" />, title: "Người tham gia", value: "10000" },
        { icon: <BookOpen className="w-24 h-24 text-primaryColor" />, title: "Câu hỏi ôn tập được tạo", value: "5000" },
        { icon: <FileText className="w-24 h-24 text-primaryColor" />, title: "Số người đánh giá", value: "1000" },
    ]

    return (
        <div ref={ref} className="py-32 overflow-hidden text-primaryColor">
            <div className="container mx-auto px-4 ">
                <div className="flex flex-col md:flex-row justify-center items-center gap-40">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center text-center"
                        >
                            <div className="mb-4">
                                {stat.icon}
                            </div>
                            <div className="text-7xl font-bold">{stat.value}</div>
                            <div className="text-4xl font-bold mt-2">{stat.title}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Content4
