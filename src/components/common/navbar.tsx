/**
 * ナビゲーションバーコンポーネント
 * 全ページに表示される共通ナビゲーション
 */
import Link from 'next/link'
import { Home } from 'lucide-react'
import { Button } from './button'

/**
 * ナビゲーションバーコンポーネント
 * @returns ナビゲーションバーのJSX要素
 */
export function Navbar(): JSX.Element {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4">
        <Link href="/" className="flex items-center">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Home className="h-5 w-5" />
            <span className="sr-only">トップページに戻る</span>
          </Button>
        </Link>
      </div>
    </nav>
  )
}

