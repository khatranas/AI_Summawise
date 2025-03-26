import { api } from '../baseApi'

const AppConfig = {
  apiBase: import.meta.env.VITE_API_URL,
}

export const checkoutAPI = api.injectEndpoints({
  endpoints: (builder) => ({
    getTest: builder.query({
      query: (params) => ({
        url: `${AppConfig.apiBase}auth/test`,
        method: 'GET',
        params,
      }),
    }),
    getVerifyToken: builder.query({
      query: ({ token }) => ({
        url: `${AppConfig.apiBase}auth/verify-email`,
        method: 'GET',
        params: token ? { token } : {}, //
      }),
    }),
    getProfile: builder.query({
      query: (params) => ({
        url: `${AppConfig.apiBase}users/me`,
        method: 'GET',
        params,
      }),
    }),
    getPricing: builder.query({
      query: (params) => ({
        url: `${AppConfig.apiBase}pricing`,
        method: 'GET',
        params,
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetTestQuery,
  useGetVerifyTokenQuery,
  useGetProfileQuery,
  useGetPricingQuery,
} = checkoutAPI
