'use client'

import useSWRInfinite from 'swr/infinite'
import { useSWRConfig } from 'swr'
import { useState } from 'react'

const getKey = (pageIndex, previousPageData) => {
    if (previousPageData && !previousPageData.length) return null
    return `https://jsonplaceholder.typicode.com/posts?_page=${pageIndex + 1}&_limit=5`
}

export default function InfinitePostList() {
    const { data, error, size, setSize, isValidating } = useSWRInfinite(getKey)
    const { cache } = useSWRConfig()
    const [localPosts] = useState([])
    const allServerPosts = data ? data.flat() : []
    const allPosts = [...localPosts, ...allServerPosts]
    const isLoading = !data && !error
    const isEmpty = data?.[0]?.length === 0
    const isReachingEnd = isEmpty || (data && data[data.length - 1]?.length < 5)

    const loadMore = () => setSize(size + 1)

    if (error) return <div className="error">Ошибка загрузки</div>
    if (isLoading) return <div className="loading">Загрузка...</div>

    return (
        <div>
            {allPosts.map(post => (
                <div key={post.id} className="post" style={post.id > 1000 ? { background: '#e8f5e8' } : {}}>
                    <h3>{post.title} {post.id > 1000 && '(локальный)'}</h3>
                    <p>{post.body}</p>
                    <small>ID: {post.id} {post.id > 1000 && '(временный)'}</small>
                </div>
            ))}

            {!isReachingEnd && (
                <button onClick={loadMore} disabled={isValidating}>
                    {isValidating ? 'Загрузка...' : 'Загрузить еще'}
                </button>
            )}

            {isReachingEnd && allPosts.length > 0 && (
                <div>Все посты загружены</div>
            )}
        </div>
    )
}