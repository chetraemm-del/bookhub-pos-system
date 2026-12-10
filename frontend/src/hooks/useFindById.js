import { useEffect, useState } from "react"
import { api } from "../configs/api"
import toast from "react-hot-toast"


export const useFindById = (collection, id) => {
    const [isLoading , setIsLoading] = useState(true)
    const [data , setData] = useState(null)

    useEffect(()=>{
        if (!id) {
            setData(null)
            setIsLoading(false)
            return
        }

        const fetchData = async () =>{
            try {
                const res = await api.get(`/${collection}/${id}`)
                if(res.data?.success){
                    setData(res.data?.result)
                }
            } catch (error) {
                toast.error('Failed to fetch data by id', error?.message)
            }finally{
                setIsLoading(false)
            }
        }
        fetchData()
    },[id, collection])
    return {
        isLoading,
        data
    }
}