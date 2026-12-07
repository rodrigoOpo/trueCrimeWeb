import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface Background {
    id:string,
    url:string,
}

interface BackgroundStore {
    background: Background[];
    current:Background;
    toggleBackground: (bgUrl:string, bgAlt:string) => void;
}


const BACKGROUND_LINKS: Background[] = [
    {
        id:"ducks",
        url:"/wallpapers/deer.png"
    },
    {
        id:"tree",
        url:"/wallpapers/fruta.png"
    },
    {
        id:"cat",
        url:"/wallpapers/police.png"
    },

]

const useBackgroundStore = create<BackgroundStore>()(
    immer((set)=>({
        background: BACKGROUND_LINKS,
        current: BACKGROUND_LINKS[0],

        toggleBackground: (bgUrl: string, bgAlt: string) => set((state:BackgroundStore)=> {
            state.current = {id: bgAlt, url: bgUrl}
        })      
    })),
);

export default useBackgroundStore;