import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import TextInput from "../common/Input/TextInput";
import ButtonMUI from "../common/Button/Button";
import { axiosApi } from "../network/api/api";

export const Login = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const forgotPassWord = () => {
    navigate("/forgot-password");
  }

  // const onSubmit = async (data) => {
  //   try {
  //     const response = await axiosApi.login({
  //       email: data.email,
  //       password: data.password
  //     });
  //     Cookies.set("accessToken", response.data.access_token, { path: "/" });
  //     navigate("/");
  //     toast.success("Đăng nhập thành công");
  //   } catch (error) {
  //     const errorMessage = error.response?.data?.message;
  //     toast.error(errorMessage ?? "Đăng nhập thất bại");
  //   }
  // };

  const onSubmit = async (data) => {
    try {
      const response = await axiosApi.login({
        email: data.email,
        password: data.password
      });

      Cookies.set("accessToken", response.data.access_token, { path: "/" });
      const profileResponse = await axiosApi.getProfile({ refreshToken: response.data.refresh_token });
      localStorage.setItem("user", JSON.stringify(profileResponse.data));
      navigate("/");
      toast.success("Đăng nhập thành công");
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      toast.error(errorMessage ?? "Đăng nhập thất bại");
    }
  };

  return (
    <div className="w-full px-[120px] m-auto" >
      <div className="flex justify-center items-center ">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-[30px]">
          <h1 className="text-[40px] font-semibold text-gray-800">Đăng nhập</h1>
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

          <ButtonMUI option="primary" size="large" className="w-full !mt-[40px] !py-[13px] " type="submit">
            Đăng nhập
          </ButtonMUI>
          <div onClick={forgotPassWord} className="ml-auto text-right text-[14px] font-[700] text-gray-800 cursor-pointer">
            Quên mật khẩu ?
          </div>
          <div className="flex items-center justify-center text-center text-[14px] mt-[24px] font-semibold m-auto">
            <div className="text-[14px] text-gray-800">Bạn chưa có tài khoản?</div>
            <div className="ml-[5px] text-primaryColor font-semibold cursor-pointer" onClick={() => navigate("/sign-up")}>
              Đăng ký ngay
            </div>
          </div>
        </form>
      </div>

    </div>
  );
};

export default Login;
