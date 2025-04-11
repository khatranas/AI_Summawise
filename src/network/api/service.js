import { api } from '../baseApi'

const AppConfig = {
  apiBase: import.meta.env.VITE_API_URL,
}

export const serviceAPI = api.injectEndpoints({
  endpoints: (builder) => ({
    postImg: builder.mutation({
      query: (payload) => ({
        url: `${AppConfig.apiBase}ocr/image-to-text`,
        method: 'POST',
        body: payload,
      }),
    }),
    speedToText: builder.mutation({
      query: (payload) => ({
        url: `${AppConfig.apiBase}tts/generate`,
        method: 'POST',
        body: payload,
      }),
    }),
    postYoutubeSummary: builder.mutation({
      query: (payload) => ({
        url: `${AppConfig.apiBase}youtube-summary`,
        method: 'POST',
        body: payload,
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useSpeedToTextMutation,
  usePostImgMutation,
  usePostYoutubeSummaryMutation,
} = serviceAPI
