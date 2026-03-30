import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'

export const authContext = createContext()
const AuthContextProvider = ({ children }) => {
    const [token, setToken] = useState(null)

    const [userData, setUserData] = useState(null)


    function insertUserToken(tkn) {
        setToken(tkn)
    }

    function logoutContext() {
        setToken(null)
        localStorage.removeItem("token")
    }

    console.log(token, "context");

    function getUserProfile() {
        return axios.get('https://route-posts.routemisr.com/users/profile-data', {
            headers: {
                token: localStorage.getItem("token")
            }
        }).then((res) => {
            setUserData(res.data.data.user);
            console.log(userData);


        })
    }

    useEffect(function () {
        if (localStorage.getItem("token") != null) {
            setToken(localStorage.getItem("token"))

        }
    }, [])

    useEffect(() => {
        if (localStorage.getItem("token") != null) {
            getUserProfile()
        }
    }, [token])

    return (
        <authContext.Provider value={{
            token,
            insertUserToken,
            logoutContext,
            userData,

        }}>
            {children}
        </authContext.Provider>
    )
}

export default AuthContextProvider
