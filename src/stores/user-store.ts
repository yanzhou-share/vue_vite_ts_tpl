import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserInfoApi, loginApi } from '@/api/user-api'

export const useUserStore = defineStore(
  'user',
  () => {
    // 状态
    const token = ref('')
    const userInfo = ref<any>(null)

    // 计算属性
    const isLoggedIn = computed(() => !!token.value)
    const username = computed(() => userInfo.value?.username || '')

    // 登录
    const login = async (data: { username: string; password: string }) => {
      const res = await loginApi(data)
      token.value = res.data?.token || ''
      await fetchUserInfo()
    }

    // 获取用户信息
    const fetchUserInfo = async () => {
      if (!token.value) return
      const res = await getUserInfoApi()
      userInfo.value = res.data
    }

    // 退出登录
    const logout = () => {
      token.value = ''
      userInfo.value = null
    }

    return {
      token,
      userInfo,
      isLoggedIn,
      username,
      login,
      fetchUserInfo,
      logout
    }
  },
  {
    persist: true // 启用持久化
  }
)
