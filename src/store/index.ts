import { atom } from "helux";

/**
 * 全局应用状态（helux）。
 *
 * helux 采用外部共享状态，无需 Provider 包裹。
 * 组件内消费：`const [state, setState] = useAtom(appState)`
 * 依赖追踪：仅读取的字段变化时才重渲染。
 *
 * 扩展状态直接在此对象上添加字段即可。
 */
export const [appState, setAppState] = atom({
    /** 示例：计数器 */
    count: 0,
});

// ===== 示例 actions =====

export function incCount(step = 1) {
    setAppState((draft) => {
        draft.count += step;
    });
}

export function resetCount() {
    setAppState((draft) => {
        draft.count = 0;
    });
}
