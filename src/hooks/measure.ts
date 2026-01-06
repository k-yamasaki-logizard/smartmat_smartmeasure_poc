export type MeasureHook = {
    onStart: () => void;
    onEnd: () => void;
}

/** 
 * 重量計測(仮)
 * smartmat apiを経由して
 * 更新日時が変化するまでポーリングして
 * 重量の更新を待つ
 */
export const measure = async (hook: MeasureHook): Promise<void> => {
    // 仮で、10秒のタイムアウトをするという形
    hook.onStart();
    await new Promise((resolve) => setTimeout(() => {
        hook.onEnd();
        resolve(true);
    }, 10000));
}