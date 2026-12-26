import {listenToLogout} from "../utils/broadcast";
import {useEffect} from 'react'
import {useDispatch} from 'react-redux'
import type {AppDispatch} from "../store/store";
import {logout} from "../reducers/slices/authSlice";
export const useCrossTabLayout = () => {
     const dispatch = useDispatch<AppDispatch>()

  useEffect(
    () =>
      listenToLogout(() => {
        dispatch(logout())
        window.location.href = '/login'
      }),
    [dispatch],
  )
}