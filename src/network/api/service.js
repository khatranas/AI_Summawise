import { api } from '../baseApi';


const AppConfig = {
    apiBase: import.meta.env.VITE_API_URL,
};

export const serviceAPI = api.injectEndpoints({
    endpoints: (builder) => ({
        postImg: builder.mutation({
            query: (payload) => ({
                url: `${AppConfig.apiBase}ocr/image-to-text`,
                method: 'POST',
                body: payload,
            }),
        })
    }),
    overrideExisting: false,
});

export const {
    usePostImgMutation
    
} = serviceAPI;
