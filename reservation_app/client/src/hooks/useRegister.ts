import {useCallback} from 'react'
import {api} from   '../utils/api'
import {useLogin} from './useLogin'
import type { NewUser } from '../types/types'
export const useRegister=()=>{
    const login = useLogin()

  return useCallback(
    async (user: NewUser) => {
      await api('/users', { method: 'POST', body: JSON.stringify(user) })
      await login(user)
    },
    [login],
  )
} 