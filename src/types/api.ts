// 通用API响应
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 列表分页结果
export interface ListResult<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 分页参数
export interface PageParams {
  page: number
  pageSize: number
}

// 通用选项类型
export interface OptionItem {
  label: string
  value: string | number
}

// 通用树形结构
export interface TreeNode {
  id: number
  label: string
  children?: TreeNode[]
}
