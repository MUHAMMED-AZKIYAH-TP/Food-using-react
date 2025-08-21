import { Outlet, useNavigate } from 'react-router-dom'
import { useSign } from '../../context/AuthContext'

const AuthUser = () => {
    const {isAuthenticated} = useSign()
    const navigate = useNavigate()
    if (!isAuthenticated){
        navigate('login/')
    }
  return (
    isAuthenticated ? <Outlet/> : null
  )
}

export default AuthUser
