import { useState, useCallback } from 'react'
import axios from 'axios'

/**
 * Custom hook for API requests using axios.
 * Usage: const { data, loading, error, execute } = useApi()
 */
export function useApi() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = useCallback(async (config) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios(config)
      setData(response.data)
      return response.data
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Something went wrong')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, execute }
}

/**
 * Hook for local state with sessionStorage persistence.
 */
export function useSessionStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = sessionStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setStoredValue = (val) => {
    setValue(val)
    sessionStorage.setItem(key, JSON.stringify(val))
  }

  return [value, setStoredValue]
}
