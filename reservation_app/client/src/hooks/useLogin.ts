import {useCallback} from "react";
import {api} from "../utils/api";
import type {AppDispatch} from "../store/store";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../reducers/slices/authSlice";
import type { Credentials,SessionData } from "../types/types";

export const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async ({ email, password }: Credentials) => {
      const session = await api<SessionData>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      dispatch(loginSuccess(session))
    },
    [dispatch],
  )
}