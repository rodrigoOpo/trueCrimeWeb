import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const INITIAL_Z_INDEX = 1000;

interface WindowState {
    isOpen: boolean;
    zIndex: number;
    data: any;
}

interface WindowStore {
    windows: Record<string, WindowState>;
    nextZIndex: number;
    openWindow: (windowKey: string, data?: any) => void;
    closeWindow: (windowKey: string) => void;
    focusWindow: (windowKey: string) => void;
}


const WINDOW_CONFIG: Record<string, WindowState> = {
    //dock windows
    radio: {isOpen:false, zIndex: INITIAL_Z_INDEX, data:null},
    db: {isOpen:false, zIndex: INITIAL_Z_INDEX, data:null},
    map: {isOpen:false, zIndex: INITIAL_Z_INDEX, data:null},
    board: {isOpen:false, zIndex: INITIAL_Z_INDEX, data:null},

    //navbar windows
    settings: {isOpen:false, zIndex: INITIAL_Z_INDEX, data:null},
    music: {isOpen:false, zIndex: INITIAL_Z_INDEX, data: null},
}


const useWindowStore = create<WindowStore>()(
    immer((set)=> ({
        windows: WINDOW_CONFIG,
        nextZIndex: INITIAL_Z_INDEX + 1,

        openWindow: (windowKey: string, data = null) => set((state:any)=> {
            const win = state.windows[windowKey];
            if (!win) return;
            win.isOpen = true;
            win.zIndex = state.nextZIndex;
            win.data = data ?? win.data;
            state.nextZIndex++;
        }),
        closeWindow: (windowKey: string) => set((state:any)=> {
            const win = state.windows[windowKey];
            if (!win) return;
            win.isOpen = false;
            win.zIndex = INITIAL_Z_INDEX;
            win.data = null;
        }),
        focusWindow: (windowKey: string) => set((state:any)=> {
            const win = state.windows[windowKey];
            if (!win) return;
            win.zIndex = state.nextZIndex++;
        }),

    })),
);


export default useWindowStore;