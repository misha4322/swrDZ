'use client'

import useSWR from 'swr'
import { mutate } from 'swr'
import { useState, useEffect } from 'react'

export default function PostList() {
    const { data, error, isLoading, isValidating } = useSWR(
        'https://jsonplaceholder.typicode.com/posts'
    )
    const [lastUpdated, setLastUpdated] = useState(null)
    const [updateCount, setUpdateCount] = useState(0)
    const handleRefresh = () => {
        console.log('Вызов mutate() - принудительное обновление данных')
        mutate('https://jsonplaceholder.typicode.com/posts')

        setLastUpdated(new Date().toLocaleTimeString())
        setUpdateCount(prev => prev + 1)
    }
    useEffect(() => {
        if (data && updateCount > 0) {
            console.log('Данные обновлены!', data.length, 'постов')
        }
    }, [data, updateCount])

    if (error) return <div className="error">Ошибка загрузки постов</div>

    return (
        <div>
            <div style={{ marginBottom: '15px' }}>
                <button
                    onClick={handleRefresh}
                    disabled={isValidating}
                >
                    {isValidating ? ' Обновление...' : ' Обновить'}
                </button>

                {lastUpdated && (
                    <span style={{ marginLeft: '10px', color: '#666', fontSize: '0.9em' }}>
                        Обновлено: {lastUpdated} (раз: {updateCount})
                    </span>
                )}
            </div>
            {isValidating && (
                <div style={{
                    background: '#d1ecf1',
                    padding: '10px',
                    borderRadius: '4px',
                    marginBottom: '15px'
                }}>
                    Идет обновление данных с сервера...
                </div>
            )}
            <div style={{
                background: '#e8f5e8',
                padding: '10px',
                borderRadius: '4px',
                marginBottom: '15px'
            }}>
                <p><strong>Статистика:</strong></p>
                <p>Загружено постов: <strong>{data?.length || 0}</strong></p>
                <p>Показано на странице: <strong>{data ? Math.min(data.length, 5) : 0}</strong></p>
            </div>
            {data?.slice(0, 5).map(post => (
                <div key={post.id} className="post">
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <small>ID: {post.id} | User: {post.userId}</small>
                </div>
            ))}
        </div>
    )
}