import request from '@/utils/request-axios'
import type { ApiResponse, ListResult } from '@/types/api'
import type { PageItem } from '@/types/page'

// 获取列表
export function getListApi(params: {
  page: number
  pageSize: number
  keyword?: string
}): Promise<ApiResponse<ListResult<PageItem>>> {
  return request.get('/api/page/list', { params })
}

// 获取详情
export function getDetailApi(id: number): Promise<ApiResponse<PageItem>> {
  return request.get(`/api/page/detail/${id}`)
}

// 新增
export function createApi(data: Partial<PageItem>): Promise<ApiResponse<null>> {
  return request.post('/api/page/create', data)
}

// 编辑
export function updateApi(data: PageItem): Promise<ApiResponse<null>> {
  return request.put('/api/page/update', data)
}

// 删除
export function deleteApi(id: number): Promise<ApiResponse<null>> {
  return request.delete(`/api/page/delete/${id}`)
}
