import React from 'react'
import { useParams } from 'react-router-dom'
// useParams() hook is used to get dynamic values from the URL.It's useful when you want one component to display different data based on the URL.

function User() {
    const {userid} = useParams()
    return (
        <div className='bg-gray-600 text-white text-3xl p-4'>User: {userid}</div>
    )
}

export default User
