import { AxiosRoot } from './axiosRoot'

export const API = {
  async test(payload) {
    try {
      const response = await AxiosRoot.axiosPost({
        endpoint: '/api/auth/test',
        data: payload
      })
      console.log('response', response)
      return response
    } catch (error) {
      console.log(error)
    }
  },
}
