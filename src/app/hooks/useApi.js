'use client'

import useSWR from 'swr'
import { toast } from 'react-toastify'

export default function useApi(key, options = {}) {
    return useSWR(key, async (url) => {
        try {
            const response = await fetch(url)

            if (!response.ok) {
                if (response.status === 404) {
                    toast.error('Ресурс не найден')
                    throw new Error('Not Found')
                }
                if (response.status === 500) {
                    toast.error('Ошибка сервера')
                    throw new Error('Server Error')
                }
                if (response.status === 401) {
                    toast.error('Требуется авторизация')
                    throw new Error('Unauthorized')
                }
            }

            return response.json()
        } catch (error) {
            if (error.message !== 'Not Found' &&
                error.message !== 'Server Error' &&
                error.message !== 'Unauthorized') {
                toast.error('Ошибка сети')
            }
            throw error
        }
    }, {
        shouldRetryOnError: true,
        errorRetryInterval: 3000,
        errorRetryCount: 3,
        ...options
    })
}