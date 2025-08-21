import { Navigate, Outlet } from 'react-router-dom'

const AuthUser = () => {
    const token = localStorage.getItem('beartoken')
    if (!token) {
        return <Navigate to={'login/'} replace />
    }
    return <Outlet />
}

export default AuthUser
