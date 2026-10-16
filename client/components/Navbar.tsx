"use client"

import { useState, useEffect } from "react";
import useWindowStore from "@/store/window";
import { redirect } from "next/navigation";

interface DockApps {
    id: string;
    name: string;
    icon: string;
    canOpen: boolean
}

const navLinks = [
    {
        id: "music",
        name:"Music",
        icon:"/images/finder.png",
        canOpen:true
    },
    {
        id:"settings",
        name:"Settings",
        icon:"/images/safari.png",
        canOpen:true
    }
]



export default function Navbar () {

    const [isOpen, setIsOpen] = useState(false);
    const { windows, openWindow, closeWindow, focusWindow } = useWindowStore()
    
        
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

    const handleDrawer = () => {
        setIsOpen(!isOpen)
    }

    useEffect(() => {
        const handleEscKeyPress = (e: any) => {
        if (e.keyCode === 27 && isOpen) {
            setIsOpen(false);
        }
        };

        if (isOpen) {
        document.body.style.setProperty("overflow", "hidden");
        } else {
        document.body.style.removeProperty("overflow");
        }

        document.addEventListener("keydown", handleEscKeyPress);

        return () => {
        document.removeEventListener("keydown", handleEscKeyPress);
        };
    }, [isOpen]);

    return(
        <nav
        className="flex justify-between items-center bg-[#2a180866] backdrop-blur-3xl p-2 px-5 select-none"
        >
            <div
            className="flex items-center max-sm:w-full max-sm:justify-center gap-5"
            >
                <p
                className="font-bold">
                    Departamento de Policía
                </p>
                
                
                {navLinks.map(({id, name, icon, canOpen})=>(
                    <button
                    key={id}
                    disabled={!canOpen}
                    onClick={()=>toggleApp({id, canOpen})}
                    >
                        {name}
                    </button>
                ))}

                <button
                onClick={()=>redirect('/')}
                >
                    power off
                </button>
            </div>
        </nav>
    );
}