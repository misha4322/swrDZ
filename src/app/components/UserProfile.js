'use client'

import useSWR from 'swr'

export default function UserProfile({ id }) {
    const { data, error, isLoading } = useSWR(
        id ? `https://jsonplaceholder.typicode.com/users/${id}` : null
    )

    if (error) return <div className="error">Не удалось загрузить пользователя</div>
    if (isLoading) return <div className="loading">Загрузка пользователя...</div>

    return (
        <div className="user-profile">
            <h2>{data.name}</h2>
            <p>Email: {data.email}</p>
            <p>Телефон: {data.phone}</p>
            <p>Город: {data.address?.city}</p>
        </div>
    )
}