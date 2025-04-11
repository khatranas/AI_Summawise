import Cookies from 'js-cookie'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import ButtonMUI from '../common/Button/Button'
import TextInput from '../common/Input/TextInput'
import { axiosApi } from '../network/api/api'
import { useGetVerifyTokenQuery } from '../network/api/authen'

export const Login = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')?.trim() || null

  // Kiểm tra token hợp lệ
  if (!token || token.length <= 5) {
    console.warn('Token không hợp lệ')
  }

  const { data } = useGetVerifyTokenQuery(
    { token },
    { skip: !token || token.length <= 5 },
  )

  useEffect(() => {
    if (data) {
      toast.success(
        'Xác nhận tài khoản thành công, mời tiếp tục sử dụng SummaWise!',
      )
    }
  }, [data])

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const forgotPassWord = () => {
    navigate('/forgot-password')
  }

  const onSubmit = async (data) => {
    try {
      const response = await axiosApi.login({
        email: data.email,
        password: data.password,
      })
      Cookies.set('accessToken', response.data.access_token, { path: '/' })
      toast.success('Đăng nhập thành công')
      navigate('/')
    } catch (error) {
      const errorMessage = error.response?.data?.message
      toast.error(errorMessage ?? 'Đăng nhập thất bại')
    }
  }

  return (
    <div className="w-full px-[120px] m-auto min-h-screen flex items-center justify-center">
      <div className="w-full p-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full space-y-[30px]"
        >
          <h1 className="text-6xl font-semibold font-sans text-primaryColor text-center mb-28">
            Đăng Nhập
          </h1>

          <TextInput
            control={control}
            name="email"
            type="email"
            label="Email"
            className="w-full"
            placeholder="Nhập email của bạn ..."
            required
            error={errors.email}
            noteMessage={errors.email?.message}
          />

          <TextInput
            control={control}
            name="password"
            type="password"
            label="Mật khẩu"
            className="w-full"
            placeholder="Nhập mật khẩu của bạn ..."
            required
            error={errors.password}
            noteMessage={errors.password?.message}
          />

          <ButtonMUI
            option="primary"
            size="large"
            className="w-full !mt-[40px] !py-[13px]"
            type="submit"
          >
            Đăng nhập
          </ButtonMUI>

          <div
            onClick={forgotPassWord}
            className="text-right text-sm font-semibold text-gray-800 cursor-pointer"
          >
            Quên mật khẩu?
          </div>

          {/* <div className="flex items-center justify-center text-sm font-semibold text-gray-800">
            <span>Bạn chưa có tài khoản?</span>
            <span
              className="ml-2 text-primaryColor font-semibold cursor-pointer"
              onClick={() => navigate('/sign-up')}
            >
              Đăng ký ngay
            </span>
          </div> */}
        </form>
      </div>
    </div>
  )
}

export default Login
