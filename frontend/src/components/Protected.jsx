import React from 'react'
import { useCurrent } from '../hooks/auth/useCurrent'
import { Navigate } from 'react-router-dom'
import { normalizeRole } from '../util/normalizeRole'

function Protected({ allowedRole = [], children }) {
    const { data, isLoading } = useCurrent()
    const role = normalizeRole(data?.role)
    if (isLoading) {
        return (
            <div className='flex min-h-screen h-full justify-center items-center'>
                <span className="loading loading-ring loading-xl"></span>
            </div>
        )
    }

    if (Array.isArray(allowedRole) && allowedRole.includes(role)) {
        return children
    } else {
        return <Navigate to='/signin' />
    }
}

export default Protected
