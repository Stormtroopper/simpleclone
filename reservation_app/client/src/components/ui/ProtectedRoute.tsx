import {Navigate,useLocation} from 'react-router-dom'
import type { ProtectedRouteProps } from '../../types/types'


export const ProtectedRoute=({children,isAuthenticated}:ProtectedRouteProps)=>{
const location=useLocation()
if(isAuthenticated){
    return <>{children}</>
}
return <Navigate to="/login" state={{from:location.pathname}} replace />
}