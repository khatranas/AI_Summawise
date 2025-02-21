import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import TextInput from "../common/Input/TextInput";
import ButtonMUI from "../common/Button/Button";
import { axiosApi } from "../network/api/api";

export const SignUp = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    if (data.password.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (data.password !== data.confirmPassword) {
      toast.error("Mật khẩu nhập lại không khớp");
      return;
    }

    try {
      const response = await axiosApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      console.log(response);

      toast.success("Đăng ký thành công!");
      navigate("/resultSingUp");
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      toast.error(errorMessage ?? "Đăng ký thất bại, vui lòng thử lại.");
    }
  };

  return (
    <div className="w-full px-[120px] m-auto">
      <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full space-y-[30px]"
        >
          <h1 className="text-[32px] text-center font-semibold text-gray-800">
            Đăng ký sử dụng miễn phí
          </h1>
          <div className="flex justify-between space-x-[20px] mt-[60px]">
            <TextInput
              control={control}
              name="name"
              type="text"
              label="Họ và tên"
              className="w-full"
              placeholder="Nhập họ và tên ..."
              required
              error={errors.name}
              noteMessage={errors.name?.message}
              containerClassName="w-full"
            />
            <TextInput
              control={control}
              name="email"
              type="email"
              label="Email"
              containerClassName="w-full"
              placeholder="Nhập email của bạn ..."
              required
              error={errors.email}
              noteMessage={errors.email?.message}
            />
          </div>
          <div className="flex justify-between space-x-[20px]">
            <TextInput
              control={control}
              name="password"
              type="password"
              label="Mật khẩu"
              containerClassName="w-full"
              placeholder="Nhập mật khẩu của bạn ..."
              required
              error={errors.password}
              noteMessage={errors.password?.message}
            />

            <TextInput
              control={control}
              name="confirmPassword"
              type="password"
              label="Nhập lại mật khẩu"
              containerClassName="w-full"
              placeholder="Nhập lại mật khẩu ..."
              required
              error={errors.confirmPassword}
              noteMessage={errors.confirmPassword?.message}
            />
          </div>
          <ButtonMUI
            option="primary"
            size="large"
            className="w-full !mt-[40px] !py-[13px]"
            type="submit"
          >
            Đăng ký
          </ButtonMUI>

          <div className="flex items-center justify-center text-center text-[14px] mt-[24px] font-semibold m-auto">
            <div className="text-[14px] text-gray-800">
              Bạn đã có tài khoản?
            </div>
            <div
              className="ml-[5px] text-primaryColor font-semibold cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Đăng nhập ngay
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
