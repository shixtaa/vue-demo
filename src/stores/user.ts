import { ref } from 'vue'
import { defineStore } from 'pinia'
import { doLogout } from '@/api/system'
import { useRouter } from 'vue-router'
import { setToken } from '@/utils/auth'
const router = useRouter()
export const useUserStore = defineStore('user', () => {
  const userInfo = ref<any>(null)
  const lastUpdateTime = ref<number>(0) //上次请求时间 用于刷新重新获取
  const setUserInfo = (info) => {
    userInfo.value = info
    lastUpdateTime.value = new Date().getTime()
  }
  const logout = async () => {
    try {
      await doLogout()
      setToken('')
      setUserInfo(null)
      router.push('/login')
    } catch {
      console.log('注销Token失败')
    }
  }
  return {
    userInfo,
    logout,
  }
})
