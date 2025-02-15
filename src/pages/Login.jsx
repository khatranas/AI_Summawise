import { useNavigate } from "react-router-dom";
import { axiosApi } from "../modules/api/api";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import TextInput from "../common/Input/TextInput";
import { Button } from "antd";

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

  const onSubmit = async (data) => {
    try {
      const response = await axiosApi.login({
        email: data.email,
        password: data.password
      });
      console.log("response", response)
      Cookies.set("accessToken", response.data.access_token, { path: "/" });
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
        <form onSubmit={handleSubmit(onSubmit)} className="w-[60%] space-y-[40px]">
          <h1 className="text-[40px] font-semibold text-gray-800">Đăng nhập</h1>
          <div className="flex-col mt-[60px] space-y-[20px]">
            <TextInput
              control={control}
              name="email"
              type="email"
              label="Email"
              className="w-full"
              placeholder="Nhập email"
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
              placeholder="Nhập mật khẩu"
              required
              error={errors.password}
              noteMessage={errors.password?.message}
            />
          </div>
          <Button size="large" className="w-full !mt-[40px] !py-[13px] bg-primaryColor text-white rounded-3xl " type="submit">
            Đăng nhập
          </Button>
          <div className="ml-auto text-right text-[14px] font-[700] text-gray-800 hover:text-primaryColor cursor-pointer">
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
