// 页面相关类型
export interface PageItem {
  id: number
  name: string
  description?: string
  status: number
  createdAt: string
  updatedAt: string
}

// 页面表单
export interface PageForm {
  id?: number
  name: string
  description?: string
  status: number
}
