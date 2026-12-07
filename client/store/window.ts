import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

const INITIAL_Z_INDEX = 1000;

interface WindowState {
    isOpen: boolean;
    maximized: boolean;
    zIndex: number;
    data: any;
}

interface WindowStore {
    windows: Record<string, WindowState>;
    nextZIndex: number;
    openWindow: (windowKey: string, data?: any) => void;
    closeWindow: (windowKey: string) => void;
    focusWindow: (windowKey: string) => void;
    maxWindow: (windowKey: string) => void;
}


const WINDOW_CONFIG: Record<string, WindowState> = {
    //dock windows
    radio: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data:null},
    db: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data:null},
    map: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data:null},
    board: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data:null},

    //navbar windows
    settings: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data:null},
    music: {isOpen:false, maximized: false, zIndex: INITIAL_Z_INDEX, data: null},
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

        //Al hacer click en el boton verde, la ventana se pone en pantalla completa. Al hacer click en el
        //boton rojo para cerrar la ventana, el estado que controla si esta en pantalla completa o en
        //pantalla pequeña es seteado para que al volver a abrir la ventana se habrá en pantalla pequeña 
        maxWindow: (windowKey: string) => set((state:any)=> {
            const win = state.windows[windowKey];
            if (!win) return;
            win.maximized = !win.maximized;
        }),

    })),
);


export default useWindowStore;