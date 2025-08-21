import React, { createContext, useContext, useEffect, useState } from 'react'
import { set } from 'react-hook-form'
const SighnContext = createContext()
export const AuthContext = ({children}) => {
    const [isAuthenticated,setAuthenticated] = useState(false)

    useEffect (()=>{
        const token =localStorage.getItem('beartoken')
        if (token){
            setAuthenticated(true)
        }
        else {
            setAuthenticated(false)
        }
    },[])
    const isAuth = (token)=> {
        localStorage.setItem('beartoken',token)
        setAuthenticated(true)
    }
  return (
    <SighnContext.Provider value={{isAuthenticated,isAuth}}>
        {children}
    </SighnContext.Provider>
  )
}
export const useSign = () => useContext(SighnContext) 

