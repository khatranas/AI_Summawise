import axiosService from "../../network/axiosService.service"

export const axiosApi = {
    login: async (payload: any) => {
        return await axiosService.post('/auth/login', payload)
    }
}