/**
 * useMeasureStateフック
 * MeasureContextから「更新中」ステートと更新関数を取得するカスタムフック
 */
'use client'

import { useContext } from 'react'
import { MeasureContext } from '@/contexts/measure-context'

/**
 * useMeasureStateフック
 * MeasureContextから状態と更新関数を取得
 * @returns MeasureContextの値（isUpdating, setIsUpdating）
 * @throws Error - Provider外で使用された場合
 */
export function useMeasureState() {
    const context = useContext(MeasureContext)

    if (context === undefined) {
        throw new Error(
            'useMeasureState must be used within a MeasureProvider'
        )
    }

    return context
}

