import { api } from '../baseApi';

const AppConfig = {
    apiBase: import.meta.env.VITE_API_URL,
};

export const profileAPI = api.injectEndpoints({
    endpoints: (builder) => ({
        getProfile: builder.query({
            query: () => ({
                url: `${AppConfig.apiBase}users/me`,
                method: 'GET',
            }),
            providesTags: ['Profile'],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetProfileQuery,
} = profileAPI;

export const profilePostAPI = api.injectEndpoints({
    endpoints: (builder) => ({
        updateProfile: builder.mutation({
            query: (data) => ({
                url: `${AppConfig.apiBase}users`,
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Profile'],
        }),
    }),
    overrideExisting: false,
});

export const {
    useUpdateProfileMutation,
} = profilePostAPI;

