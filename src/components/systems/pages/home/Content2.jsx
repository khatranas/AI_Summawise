import { motion } from 'framer-motion'
import featuresData from '../../../../data/features-data'

export const Content2 = () => {
  return (
    <section className="relative bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-600 dark:bg-white py-20 px-6 overflow-hidden transition-colors duration-500">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ amount: 0.5 }}
          className="text-center text-4xl md:text-5xl font-extrabold text-white dark:text-gray-900 mb-16 transition-colors duration-500"
        >
          Tính Năng Nổi Bật
        </motion.h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featuresData.map(({ title, description, icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              viewport={{ amount: 0.4 }}
              className="relative group p-8 bg-white dark:bg-neutral-50 rounded-3xl shadow-xl dark:shadow-md border border-gray-200 dark:border-gray-300 hover:shadow-2xl hover:dark:shadow-lg transition-all duration-500 hover:-translate-y-2"
            >
              {/* Hiệu ứng Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primaryColor/10 to-primaryDark/10 blur-xl opacity-0 group-hover:opacity-100 transition duration-500 z-0" />

              <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                {/* Icon container */}
                <div className="w-20 h-20 flex items-center justify-center bg-primaryColor/10 dark:bg-primaryColor/20 rounded-full mb-4 transition-transform duration-500 group-hover:scale-110">
                  <img
                    src={icon}
                    alt={title}
                    className="w-10 h-10 object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-900 tracking-wide transition-colors duration-500">
                  {title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-700 leading-relaxed transition-colors duration-500">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
