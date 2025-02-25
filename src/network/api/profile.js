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
            query: ({payload,uuid}) => ({
                url: `${AppConfig.apiBase}users/${uuid}`,
                method: 'PATCH',
                body: payload,
            }),
            invalidatesTags: ['Profile'],
        }),
        updatePassword: builder.mutation({
            query: (data) => ({
                url: `${AppConfig.apiBase}auth/change-password`,
                method: 'PUT',
                body: data,
            }),
        }),
    }),
    overrideExisting: false,
});

export const {
    useUpdatePasswordMutation,
    useUpdateProfileMutation,
} = profilePostAPI;

