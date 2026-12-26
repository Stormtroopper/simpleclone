import { useCallback } from "react";
import { broadcastLogout } from "../utils/broadcast";
import { logout } from "../reducers/slices/authSlice";
import type { AppDispatch } from "../store/store";
import { useDispatch } from "react-redux";
export const useLogout = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(() => {
    dispatch(logout());
    broadcastLogout();
    window.location.href = "/login";
  }, [dispatch]);
};
