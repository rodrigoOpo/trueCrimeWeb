import useWindowStore from "@/store/window";


type Props = {
    target: string
}

export default function WindowControlls({target}: Props) {
    const {closeWindow, maxWindow} = useWindowStore();

    return(
        <div
        className="flex gap-2"
        >   
            {/**Cierra la ventana */}
            <div 
            className="size-3.5 rounded-full bg-[#ff6157] cursor-pointer" 
            onClick={()=>closeWindow(target)}
            />

            {/**Pantalla completa. Un click entra en modo full screen(oculta Dock y barra de menús) */}
            <div
            className="size-3.5 rounded-full bg-[#2acb42]"
            onClick={()=>maxWindow(target)}
            />
        </div>
    );  
}