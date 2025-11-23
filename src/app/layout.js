import { Inter } from 'next/font/google'
import './globals.css'
import SWRProvider from './providers/SWRProvider'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SWR Demo App',
  description: 'Демонстрация работы с SWR',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <SWRProvider>
          {children}
          <ToastContainer position="bottom-right" />
        </SWRProvider>
      </body>
    </html>
  )
}