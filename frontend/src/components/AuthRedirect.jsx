import { useCurrent } from '../hooks/auth/useCurrent'
import { Navigate } from 'react-router-dom'
import { normalizeRole } from '../util/normalizeRole'
function AuthRedirect({children}) {
    const {data, isLoading} = useCurrent()
    const role = normalizeRole(data?.role)
    if(isLoading){
            return (
                <div className='flex min-h-screen h-full justify-center items-center'>
                    <span className="loading loading-ring loading-xl"></span>
                </div>
            )
    }

    if(data && isLoading == false){
            if(role === 'admin' || role === "super"){
                return <Navigate to="/" />
            }else if(role === "cashier"){
                return <Navigate to="/cashier/pos" />
            }else{
                return <Navigate to="/aunthorization" />
            }
    }else{
        return children
    }
}

export default AuthRedirect