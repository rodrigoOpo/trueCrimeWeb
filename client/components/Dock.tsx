"use client"
import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useWindowStore from "@/store/window";

interface DockApps {
    id: string;
    name: string;
    icon: string;
    canOpen: boolean
}

const dockApps = [
    {
        id: "radio",
        name:"Radio",
        icon:"/images/finder.png",
        canOpen:true
    },
    {
        id:"db",
        name:"DataBase",
        icon:"/images/safari.png",
        canOpen:true
    },
    {
        id:"board",
        name:"Board",
        icon:"/images/photos.png",
        canOpen:true
    },
    {
        id:"map",
        name:"Map",
        icon:"/images/contact.png",
        canOpen:true
    }
];


export default function Dock () {

    const { windows, openWindow, closeWindow, focusWindow } = useWindowStore()

    const dockRef = useRef<HTMLDivElement>(null);


    useGSAP(() => {
        const dock = dockRef.current;

        if(!dock) return;

        const icons = dock.querySelectorAll("#dock-icon");

        const animateIcons = (mouseX:number) => {
            const {left} = dock.getBoundingClientRect();

            icons.forEach((icon)=>{
                const {left: iconLeft, width} = icon.getBoundingClientRect();
                const center = iconLeft - left + width/2;
                const distance = Math.abs(mouseX - center);

                const intensity = Math.exp(-(distance ** 2.5) / 20000);

                gsap.to(icon, {
                    scale: 1 + 0.10 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease:"power1.out"
                })
            })
        }

        const handleMouseMove = (e: MouseEvent) => {
            const {left} = dock.getBoundingClientRect();
            
            animateIcons(e.clientX - left);
        }

        const resetIcons = () => 
            icons.forEach((icon)=>
                gsap.to(icon, {
                    scale:1, 
                    y:0, 
                    duration:0.3, 
                    ease:"power1.out"
            }),
        );
        dock.addEventListener('mousemove', handleMouseMove);
        dock.addEventListener('mouseleave', resetIcons);

        return () => {
            dock.removeEventListener('mousemove', handleMouseMove);
            dock.removeEventListener('mouseleave', resetIcons);

        }
    }, []);




    const toggleApp = (app: any) => {   
        if(!app.canOpen) return;

        const win = windows[app.id];

        if(win.isOpen) {
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }

        console.log(win)
    }

    return(
        <section
        id="dock"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-50 select-none max-sm:hidden"
        >
            <div
            ref={dockRef}
            className="bg-white/20 backdrop-blur-md justify-between rounded-2xl p-1.5 flex items-end gap-1.5"
            >
                {dockApps.map(({id, name, icon, canOpen})=>(
                    <div
                    key={id}
                    className="relative flex justify-between"
                    id="dock-icon"
                    >
                        <button 
                        type="button"
                        className="size-14 3xl:size-20 cursor-pointer"
                        id="dock-icon"
                        aria-label={name}
                        data-tooltip-id="dock-tooltip"
                        data-tooltip-content={name}
                        data-tooltip-delay-show={150}
                        disabled={!canOpen}
                        onClick={()=> toggleApp({id, canOpen})}
                        >
                            <img
                            src={icon}
                            alt={name}
                            loading="lazy"
                            className={canOpen ? '' : 'opacity-60'}
                            />
                        </button>
                    </div>
                ))}

                <Tooltip 
                id="dock-tooltip" 
                place="top" 
                className="py-1! px-3! w-fit! text-center! text-xs! rounded-md! bg-blue-200! text-blue-900! shadow-2xl!" />  
            </div>
        </section>
    );
}