import { api } from '../baseApi'

const AppConfig = {
  apiBase: import.meta.env.VITE_API_URL,
}

export const serviceAPI = api.injectEndpoints({
  endpoints: (builder) => ({
    postImg: builder.mutation({
      query: (payload) => ({
        url: `${AppConfig.apiBase}file-process/ocr`,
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
    getYoutubeTranscript: builder.query({
      query: (videoId) => ({
        url: `${AppConfig.apiBase}youtube/transcript?videoId=${videoId}`,
        method: 'GET',
      }),
    }),
    getSumarizeYoutube: builder.query({
      query: (videoId) => ({
        url: `${AppConfig.apiBase}youtube/summary?videoId=${videoId}`,
        method: 'GET',
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetSumarizeYoutubeQuery,
  useGetYoutubeTranscriptQuery,
  useSpeedToTextMutation,
  usePostImgMutation,
} = serviceAPI
