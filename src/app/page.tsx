import Link from 'next/link'
import { Button } from '@/components/common/button'

/**
 * トップページ
 * @returns トップページのJSX要素
 */
export default function Home(): JSX.Element {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">Research Develop</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Next.js実験的アプリケーションのひな形
        </p>
        <div className="flex justify-center">
          <Link href="/test">
            <Button variant="default" size="lg">
              開始
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}

