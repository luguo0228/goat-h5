import axios from "axios"
import qs from 'qs'
import sign from '@/utils/sign'



const urls = {
  development: '',
  test: 'http://devtest.art.geewins.com',
  pro: ''
}
const instance = axios.create({
  timeout: 60000,
  withCredentials: false,
  baseURL: urls[process.env.NODE_ENV],
})

instance.defaults.headers['content-type'] = 'application/x-www-form-urlencoded'
instance.interceptors.request.use(
  (config) => {


    sign(config)
    if (config.url != '/api/cat/v1/ability/upload') {
      config.data = qs.stringify(config.data)
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

instance.interceptors.response.use(
  (res) => {
    if (res.status === 200 && res.data.code == 'success') {
      return res.data
    } else {
      return Promise.reject(res.data)
    }
  },
  (error) => {
    if (error?.message == 'Request failed with status code 401') {
      localStorage.removeItem('token');
  
     
      location.href = '/login'
    }

    return Promise.reject(error)
  },
)

function request(config = {}) {
  return new Promise((resolve, reject) => {
    instance
      .request(config)
      .then((res) => {
        resolve(res.data)
      })
      .catch((error) => {
        if (error.code == 'ERR_BAD_RESPONSE') {
          //  showToast('服务器异常')

        }
        return reject(error)
      })
  })
}
export function post(url, data = {}, config = {}) {
  const conf = Object.assign({}, config, {
    method: 'post',
    url,
    data,
  })
  return request(conf)
}
export function get(url, params = {}, config = {}) {
  const conf = Object.assign({}, config, {
    method: 'get',
    url,
    params,
  })
  return request(conf)
}
export function put(url, data = {}, config = {}) {
  const conf = Object.assign({}, config, {
    method: 'put',
    url,
    data,
  })
  return request(conf)
}
export function del(url, params = {}, config = {}) {
  const conf = Object.assign({}, config, {
    method: 'delete',
    url,
    params,
  })
  return request(conf)
}
