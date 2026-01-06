import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/common/navbar'
import { MeasureProvider } from '@/contexts/measure-context'
import { Toaster } from '@/components/common/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Research Develop',
  description: '実験的なNext.jsアプリケーション',
}

/**
 * ルートレイアウト
 * @param children - 子コンポーネント
 * @returns ルートレイアウトのJSX要素
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <MeasureProvider>
          <Navbar />
          {children}
          <Toaster />
        </MeasureProvider>
      </body>
    </html>
  )
}

