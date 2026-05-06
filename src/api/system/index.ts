import { defHttp } from '@/utils/http'
import { ContentTypeEnum } from '@/enums/httpEnum'
import type { ErrorMessageMode } from '#/axios'

enum Api {
  Login = '/authserver/tenant/login',
  Logout = '/authserver/logout',
  getTenants = '/authserver/user/tenant',
}
/**
 * @description: 获取租户信息
 * @param {string} username -用户名
 * @param {string} password -密码
 * @returns {object} TenantsResult
 *
 */
export function getTenants(data: any, mode: ErrorMessageMode = 'message') {
  return defHttp.post(
    {
      url: Api.getTenants,
      data,
    },
    {
      errorMessageMode: mode,
    },
  )
}

/**
 * @description: 租户登录
 * @param {string} username -用户名
 * @param {string} tenantCode -租户code
 * @param {string} code -临时凭证
 */
export function loginApi(data: any, mode: ErrorMessageMode = 'message') {
  return defHttp.post(
    {
      url: Api.Login,
      data,
      headers: {
        'Content-Type': ContentTypeEnum.FORM_URLENCODED,
        Authorization: `Basic TnpNMU1UTXhPVGMxT1RJMU1UYzBNamN5OlRucE5NVTFVVFhoUFZHTXhUMVJKTTAxcVkzaE9SRWt3`,
      },
    },
    {
      errorMessageMode: mode,
    },
  )
}

export function doLogout() {
  return defHttp.get({ url: Api.Logout })
}
