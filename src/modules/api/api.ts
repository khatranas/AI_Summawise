import axiosService from "../../network/axiosService.service"

export const Login = {
    login: async (payload: { email: string, password: string }) => {
        return await axiosService.post('/auth/login', payload)
    }
}