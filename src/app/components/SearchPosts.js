'use client'

import { useState, useEffect } from 'react'
import useSWR from 'swr'

export default function SearchPosts() {
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedTerm, setDebouncedTerm] = useState('')

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedTerm(searchTerm)
        }, 500)

        return () => clearTimeout(timer)
    }, [searchTerm])

    const { data, error, isLoading } = useSWR(
        debouncedTerm ? `https://jsonplaceholder.typicode.com/posts?q=${debouncedTerm}` : null
    )

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Поиск постов..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            {isLoading && <div className="loading">Поиск...</div>}
            {error && <div className="error">Ошибка поиска</div>}

            <div>
                {data?.map(post => (
                    <div key={post.id} className="post">
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </div>
                ))}

                {data?.length === 0 && debouncedTerm && (
                    <div>Ничего не найдено</div>
                )}
            </div>
        </div>
    )
}