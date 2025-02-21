"use client"

import { useState, useEffect, useRef } from "react"
import { Users, BookOpen, FileText } from "lucide-react"

const StatCard = ({ icon, title, value, duration = 2000, delay = 0, inView }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!inView) return

        let start = 0
        const end = Number.parseInt(value)
        if (start === end) return

        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                start += 1
                setCount(start)
                if (start === end) clearInterval(interval)
            }, duration / end)

            return () => clearInterval(interval)
        }, delay)

        return () => clearTimeout(timer)
    }, [value, duration, delay, inView])

    return (
        <div
            className={`bg-white rounded-lg shadow-lg p-6 flex items-center space-x-4 transition-all duration-1000 ease-out ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
                }`}
        >
            <div className="bg-primary rounded-full p-3">{icon}</div>
            <div>
                <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
                <p className="text-3xl font-bold text-primary">{count.toLocaleString()}</p>
            </div>
        </div>
    )
}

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
            },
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
        { icon: <Users className="w-6 h-6 text-white" />, title: "Số người tham gia", value: "10000" },
        { icon: <BookOpen className="w-6 h-6 text-white" />, title: "Số lượng tạo bộ câu hỏi ôn tập", value: "5000" },
        { icon: <FileText className="w-6 h-6 text-white" />, title: "Số lượng người tóm tắt văn bản", value: "3000" },
    ]

    return (
        <div ref={ref} className="py-20 overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 font-serif">Thống kê của chúng tôi</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <StatCard
                            key={index}
                            icon={stat.icon}
                            title={stat.title}
                            value={stat.value}
                            delay={index * 200}
                            inView={inView}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Content4

