import { useEffect } from 'react'
import axios from 'axios'

export const useToken = (token?: string) => {
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete axios.defaults.headers.common['Authorization']
    }

    return () => {
      delete axios.defaults.headers.common['Authorization']
    }
  }, [token])
}