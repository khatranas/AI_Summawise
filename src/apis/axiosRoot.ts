import axios from 'axios'
import md5 from 'md5'
// import { setRecoil } from 'recoil-nexus'
// import { errorAtom, errorInfoAtom } from '../utils/errorRecoil'
// import { loadingAtom } from '../utils/loading.recoil'

export const AxiosRoot = {
  async axiosPost(data: any) {

    let API_URL = `http://localhost:5173/${data.endpoint}`

    try {
      const payload = data.data
      const header = {
        // authorization: userInfo?.zoaToken,
      }
      const response: any = await axios
        .post(API_URL, payload, {
          headers: header
        })
        .catch(async function (error) {
          if (error?.response?.status == 401) {
            console.log('Phiên đăng nhập đã hết hạn! Vui lòng đóng ứng dụng và mở lại để sử dụng')
          }
          return {}
        })
      return response.data
    } catch (error) { }
    return {}
  },
}
