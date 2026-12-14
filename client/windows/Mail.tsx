"use client"

import WindowWrapper from "@/hoc/WindowWrapper"
import WindowControlls from "@/components/WindowControlls"
import BuzonMail from "@/components/MailComponents/Buzon";


function Mail () {
    return(
        <section
        className="w-full h-full bg-gray-500/90 shadow-2xl drop-shadow-2xl rounded-xl overflow-hidden"
        >
            <div
            id="header"
            className="flex items-center justify-between px-4 py-3 rounded-t-lg bg-white/50 border-b border-gray-200 select-none text-sm text-black"
            >
                <WindowControlls target="mail"/>
                <h1>Board Table</h1>
            </div>
        
            <div
            id="body"
            className="p-5"
            >
                <BuzonMail/>
            </div>
        </section>
    );    
}

const MailWindow = WindowWrapper({Component:Mail, windowKey:'mail'});

export default MailWindow;