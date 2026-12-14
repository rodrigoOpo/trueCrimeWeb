import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface CorreoStore {
    isOpen: boolean,
    mailId: number,
    enterMail: ()=>void,
    goBack: ()=>void,
    changeId: (id:number)=>void
}


const useCorreoStore = create<CorreoStore>()(
    immer((set)=> ({

        isOpen:false,
        mailId:0,

        enterMail:() => set((state)=> {
            state.isOpen = true;
        }),

        goBack:() => set((state)=> {
            state.isOpen = false;
        }),


        changeId: (id) => set((state)=> {
            state.mailId = id;
        }),
    }))
)

export default useCorreoStore;