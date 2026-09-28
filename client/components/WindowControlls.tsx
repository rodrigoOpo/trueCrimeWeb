import useWindowStore from "@/store/window";


type Props = {
    target: string
}

export default function WindowControlls({target}: Props) {
    const { closeWindow } = useWindowStore();

    return(
        <div
        className="flex gap-2"
        >   
            <div 
            className="size-3.5 rounded-full bg-[#ff6157] cursor-pointer" 
            onClick={()=>closeWindow(target)}
            />

            <div
            className="size-3.5 rounded-full bg-[#ffc030]"
            />

            <div
            className="size-3.5 rounded-full bg-[#2acb42]"
            />
        </div>
    );  
}