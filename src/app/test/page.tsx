/**
 * Testページ
 * 計測機能のテスト用ページ
 */
'use client'

import * as React from 'react'
import { Button } from '@/components/common/button'
import { useMeasureState } from '@/hooks/use-measure-state'
import { measure } from '@/hooks/measure'
import { toast } from "sonner"

/**
 * Testページコンポーネント
 * @returns TestページのJSX要素
 */
export default function TestPage(): JSX.Element {
    const { isUpdating, setIsUpdating } = useMeasureState();
    const handleMeasure = React.useCallback(() => {
        measure({
            onStart: () => {
                setIsUpdating(true);
            },
            onEnd: () => {
                toast.success('計測が完了しました');
                setIsUpdating(false);
            }
        });
    }, []);
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 pt-32">
            <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm">
                <h1 className="text-4xl font-bold mb-4">Test Page</h1>
                <p className="text-lg text-muted-foreground mb-8">
                    計測機能のテストページ
                </p>
                <div className="flex justify-center">
                    <Button variant="default" size="lg" disabled={isUpdating} onClick={handleMeasure}>
                        {isUpdating ? '計測中...' : '計測開始ボタン(仮)'}
                    </Button>
                </div>
            </div>
        </main>
    )
}

