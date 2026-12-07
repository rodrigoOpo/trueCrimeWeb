"use client"

import WindowWrapper from "@/hoc/WindowWrapper";
import WindowControlls from "@/components/WindowControlls";

const elecciones = [
    {action:"Agente 1 habla con los vecinos"},
    {action:"Agente 2 interroga a los culpables"},
    {action:"Agente 1 habla con los testigos"},
    {action:"Agente 2 habla con las victimas del hospital"}
]


function Map () {
    return(
        <section
            className="w-full h-full bg-white/40 shadow-2xl drop-shadow-2xl rounded-xl overflow-hidden"
        >
            <div
                id="header"
                className="flex items-center justify-between px-4 py-3 rounded-t-lg bg-white/50 border-b border-gray-200 select-none text-sm text-gray-400"
            >
                <WindowControlls target="map"/>
                <h1>Board Table</h1>
            </div>
        
            <div
            id="body"
            className="text-sm font-roboto p-5"
            >
                <p
                className="py-5 my-5 border-y border-dashed space-y-1"
                >
                    <iframe 
                    src="/pueblo.html"
                    title="mapa del pueblo"
                    className="w-full h-full"
                    ></iframe>
                </p>
            </div>
        
            <div
            id="footer"
            className="p-5"
            >
                <p>Logs de la investigación:</p>
                <ul className="font-light">
                    <li>A las 21:00 ha ocurrido el crimen</li>
                    <li>A las 22:00 llega la Guardia Civil</li>
                    <li>A las 07:00 del día siguiente atrapan a los asesinos</li>
                </ul>
            </div>
            <div>
                <p>Acciones a tomar:</p>
                <ul className="font-light">
                    {elecciones.map(({action})=>(
                        <li key={action}>
                            <button onClick={()=>console.log("algo")}>{action}</button>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

const MapWindow = WindowWrapper({Component:Map, windowKey:'map'})

export default MapWindow;