import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import iconEyeInvisible from '../assets/icons/eye-invisibles.svg';
import iconEye from '../assets/icons/eye.svg';
import Button from '../Button';
import { axiosApi } from '../modules/api/api';

export const SignUp = () => {
    const navigate = useNavigate();

    const [toggleShowPassword, setToggleShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSignUp = async () => {
        try {
            const payload = {
                email: email,
                password: password,
                name: name,
            };
            const response = await axiosApi.register(payload);
            console.log('Đăng ký thành công:', response.data);
            navigate('/login');
        } catch (error) {
            console.error('Đăng ký lỗi:', error);
            setErrorMessage('Có lỗi xảy ra, vui lòng thử lại.');
        }
    };


    return (
        <div className="relative h-screen bg-gray-50 dark:bg-gray-900">
            <img
                src="https://afamilycdn.com/150157425591193600/2020/2/20/1-1582158100730799166516.jpg"
                alt="logo"
                className="absolute inset-0 object-cover w-full h-full"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-8">
                <a className="flex items-center mb-6 text-4xl font-bold text-white dark:text-white">
                    Đăng Ký
                </a>
                <div className="w-full bg-white rounded-lg shadow dark:border sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <div>
                            <label
                                htmlFor="name"
                                className="block mb-2 text-sm font-medium text-black"
                            >
                                Tên
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="Nguyen Van B"
                                required
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="email"
                                className="block mb-2 text-sm font-medium text-black"
                            >
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="nguyenvana@gmail.com"
                                required
                            />
                        </div>
                        <div className="relative">
                            <label
                                htmlFor="password"
                                className="block mb-2 text-sm font-medium text-black"
                            >
                                Password
                            </label>
                            <input
                                type={toggleShowPassword ? 'text' : 'password'}
                                name="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                required
                            />
                            <div
                                className="absolute right-3 top-10 w-6 cursor-pointer"
                                onClick={() => setToggleShowPassword(!toggleShowPassword)}
                            >
                                <img
                                    src={toggleShowPassword ? iconEyeInvisible : iconEye}
                                    alt={toggleShowPassword ? 'Hide password' : 'Show password'}
                                />
                            </div>
                        </div>
                        {errorMessage && (
                            <p className="text-sm text-red-500">{errorMessage}</p>
                        )}
                        <Button
                            onClick={handleSignUp}
                            className="w-full text-white rounded-lg text-sm px-5 py-2.5 text-center bg-primaryColor"
                        >
                            Đăng ký
                        </Button>
                        <p className="text-sm font-light flex text-gray-500 dark:text-gray-400">
                            Bạn đã có tài khoản?{' '}
                            <span
                                onClick={() => navigate('/login')}
                                className="font-medium ml-2 text-center text-primaryColor hover:underline dark:text-primaryColor cursor-pointer"
                            >
                                Đăng nhập
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default SignUp;
