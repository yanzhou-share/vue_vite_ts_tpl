import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { ApiResponse, ListResult } from '@/types/api'

interface UseTableOptions<T> {
  api: (params: any) => Promise<ApiResponse<ListResult<T>>>
  params?: Record<string, any>
  defaultPageSize?: number
}

export function useTable<T = any>(options: UseTableOptions<T>) {
  const { api, params = {}, defaultPageSize = 10 } = options

  const loading = ref(false)
  const tableData = ref<T[]>([])
  const pagination = reactive({
    page: 1,
    pageSize: defaultPageSize,
    total: 0
  })

  const fetchData = async () => {
    loading.value = true
    try {
      const res = await api({
        page: pagination.page,
        pageSize: pagination.pageSize,
        ...params
      })
      tableData.value = res.data?.list || []
      pagination.total = res.data?.total || 0
    } catch (error) {
      ElMessage.error('获取数据失败')
      console.error(error)
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    fetchData()
  })

  return {
    loading,
    tableData,
    pagination,
    fetchData
  }
}
