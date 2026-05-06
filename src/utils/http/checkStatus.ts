import type { ErrorMessageMode } from '#/axios'
import { ElMessage } from 'element-plus'
import { StatusEnum } from '@/enums/httpEnum'
import { useUserStore } from '@/stores/user'
export function checkStatus(
  status: number,
  msg: string,
  errorMessageMode: ErrorMessageMode = 'message',
): void {
  const userStore = useUserStore()
  let errMessage = ''
  if (status === 400) {
    errMessage = `${msg}`
  } else if (status === 401) {
    errMessage = msg || StatusEnum['errMsg401']
    userStore.logout()
  } else {
    errMessage =
      StatusEnum[`errMsg${status}` as keyof typeof StatusEnum] || `请求出错，错误码：${status}`
  }
  if (errMessage && errorMessageMode === 'message') {
    ElMessage({
      message: errMessage,
      type: 'error',
      key: `global_error_message_status_${status}`,
    })
  }
}
