import request from '@/utils/request-axios'
import type { ApiResponse } from '@/types/api'

// 登录
export function loginApi(data: {
  username: string
  password: string
}): Promise<ApiResponse<{ token: string }>> {
  return request.post('/api/user/login', data)
}

// 获取用户信息
export function getUserInfoApi(): Promise<ApiResponse<any>> {
  return request.get('/api/user/info')
}

// 退出登录
export function logoutApi(): Promise<ApiResponse<null>> {
  return request.post('/api/user/logout')
}
