import axiosService from "../axiosService.service"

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
    },
    forgotPassword: async (payload: any) => {
        return await axiosService.post('/auth/forgot-password', payload)
    },
    summarizeText: async (payload: {
        text: string,
        language: string,
    }
    ) => {
        return await axiosService.post('/summarizer', payload)
    },
    refreshToken: async (payload: {
        refreshToken: string
    }) => {
        return await axiosService.post('/auth/refresh-token', payload)
    },
    postProfile: async (payload: {
        refreshToken: string
    }) => {
        return await axiosService.post('/users', payload)
    },
    getProfile: async (params: { refreshToken: string }) => {
        return await axiosService.get('/users', { params });
    },
    uploadFileText: async (formData) => {
        return await axiosService.post('/file-process/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    uploadImgText: async (formData) => {
        return await axiosService.post('/file-process/ocr', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    // uploadImgText: async (formData) => {
    //     return await axiosService.post('/ocr/image-to-text', formData, {
    //         headers: { 'Content-Type': 'multipart/form-data' }
    //     });
    // },
    paymentAccount: async (payload) => {
        return await axiosService.post('/payment/create-payment-url', payload)
    },
    paymentAuthentic: async (payload) => {
        return await axiosService.post('/payment/vnpay-callback', payload)
    },
    paymentHistory: async (_id) => {
        return await axiosService.get(`/payment/history/${_id}`)
    },
    generateQuiz: async (payload: any) => {
        return await axiosService.post('/quiz/generate', payload, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 30000
        });
    },
    pricingGet: async () => {
        return await axiosService.get(`/pricing`)
    },
    readText: async (payload: any) => {
        return await axiosService.post('/tts/generate', payload, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 30000
        });
    },
    sendTestResult: async (payload) => {
        return await axiosService.post('/quiz/send-test-result', payload)
    },
}