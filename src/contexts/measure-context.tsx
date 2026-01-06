/**
 * MeasureContext
 * 計測処理の「更新中」ステートを管理するContext
 */
'use client'

import * as React from 'react'

/**
 * MeasureContextの型定義
 */
interface MeasureContextType {
  /** 更新中かどうかを示すフラグ */
  isUpdating: boolean
  /** 更新中フラグを設定する関数 */
  setIsUpdating: (value: boolean) => void
}

/**
 * MeasureContext
 * 計測処理の状態を管理するContext
 */
const MeasureContext = React.createContext<MeasureContextType | undefined>(
  undefined
)

/**
 * MeasureProviderのProps型定義
 */
interface MeasureProviderProps {
  /** 子コンポーネント */
  children: React.ReactNode
}

/**
 * MeasureProviderコンポーネント
 * 計測処理の「更新中」ステートを提供するProvider
 * @param props - MeasureProviderのプロパティ
 * @returns MeasureProviderのJSX要素
 */
export function MeasureProvider({
  children,
}: MeasureProviderProps): JSX.Element {
  const [isUpdating, setIsUpdating] = React.useState<boolean>(false)

  const value: MeasureContextType = React.useMemo(
    () => ({
      isUpdating,
      setIsUpdating,
    }),
    [isUpdating]
  )

  return (
    <MeasureContext.Provider value={value}>{children}</MeasureContext.Provider>
  )
}

/**
 * MeasureContextをエクスポート（useMeasureStateフックで使用）
 */
export { MeasureContext }

