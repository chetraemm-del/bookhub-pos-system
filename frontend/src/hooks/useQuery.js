import { useEffect, useState } from "react"
import { api } from "../configs/api"

export const useQuery = (collection, search = "", page = 1, limit = 10, refetch = false, condition = "", type = "") => {
  const [data, setData] = useState([])
  const [totalPage, setTotalPage] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = new URLSearchParams({
          search,
          page: String(page),
          limit: String(limit),
        })

        if (type) {
          params.set("type", type)
        }

        if (condition) {
          const [key, value] = condition.split("=")
          if (key && value) params.set(key, value)
        }

        const res = await api.get(`/${collection}?${params.toString()}`)

        if (res.data?.success) {
          setData(res.data?.result)
          setTotalPage(res.data?.totalPage)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [search, page, limit, collection, refetch, condition, type])

  return {
    data,
    totalPage,
    isLoading,
  }
}