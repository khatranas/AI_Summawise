import axiosService from "../../network/axiosService.service"

export const axiosApi = {
    login: async (payload: any) => {
        return await axiosService.post('/auth/login', payload)
    },
    register: async (payload: {
        email: string,
        password: string,
        name: string 
    }) => {
        return await axiosService.post('/auth/sign-up', payload)
    }
}