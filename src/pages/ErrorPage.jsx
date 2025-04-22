import PropTypes from 'prop-types'

export default function NotFoundPage({
  message = 'Không tìm thấy trang bạn yêu cầu.',
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 font-sans">
      <div className="text-center max-w-lg">
        <h1 className="text-9xl font-extrabold text-primaryColor dark:text-primaryDark mb-4">
          404
        </h1>

        <h2 className="text-4xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
          😢 Oops! Trang không tồn tại
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-6">{message}</p>

        <a
          href="/"
          className="inline-block px-6 py-3 bg-primaryColor text-white font-semibold rounded-lg shadow hover:bg-primaryDark transition duration-300"
        >
          Quay về trang chủ
        </a>
      </div>
    </div>
  )
}

NotFoundPage.propTypes = {
  message: PropTypes.string,
}
