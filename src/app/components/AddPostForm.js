'use client'

import { useState, useRef } from 'react'
import { useSWRConfig } from 'swr'
import { toast } from 'react-toastify'

export default function AddPostForm() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [localPosts, setLocalPosts] = useState([])
    const { mutate } = useSWRConfig()
    const postCounter = useRef(1000)

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!title.trim() || !content.trim()) {
            toast.error('Заполните все поля')
            return
        }

        const localPostId = postCounter.current++
        const newPost = {
            title,
            body: content,
            id: localPostId,
            userId: 1,
            isLocal: true
        }

        setLocalPosts(prev => [newPost, ...prev])

        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    body: content,
                    userId: 1
                }),
            })

            if (!response.ok) {
                throw new Error('Ошибка сервера')
            }

            const serverPost = await response.json()
            setLocalPosts(prev =>
                prev.map(post =>
                    post.id === localPostId
                        ? { ...post, isSubmitted: true, serverId: serverPost.id }
                        : post
                )
            )

            toast.success('Пост успешно добавлен!')
            setTitle('')
            setContent('')

        } catch (error) {
            setLocalPosts(prev => prev.filter(post => post.id !== localPostId))
            toast.error('Не удалось добавить пост')
            console.error('Error adding post:', error)
        }
    }

    const removeLocalPost = (postId) => {
        setLocalPosts(prev => prev.filter(post => post.id !== postId))
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Заголовок"
                    required
                />
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Содержание"
                    rows="4"
                    required
                />
                <button type="submit">Добавить пост</button>
            </form>
            {localPosts.length > 0 && (
                <div className="local-posts-section">
                    <h3>Локально добавленные посты: {localPosts.length}</h3>
                    {localPosts.map(post => (
                        <div key={post.id} className="post" style={{ background: '#e8f5e8' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h4>{post.title}</h4>
                                <button
                                    onClick={() => removeLocalPost(post.id)}
                                    style={{ background: '#ff4444', padding: '5px 10px', fontSize: '12px' }}
                                >
                                    Удалить
                                </button>
                            </div>
                            <p>{post.body}</p>
                            <small>
                                <strong>Локальный ID:</strong> {post.id} |
                                <strong> Статус:</strong> {post.isSubmitted ? '✓ Отправлен на сервер' : '⏳ Ожидает отправки'}
                                {post.serverId && ` | Серверный ID: ${post.serverId}`}
                            </small>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}