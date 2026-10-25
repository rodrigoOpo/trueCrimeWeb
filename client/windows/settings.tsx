"use client"

import WindowControlls from "@/components/WindowControlls";
import WindowWrapper from "@/hoc/WindowWrapper";
import Image from "next/image";
import useBackgroundStore from "@/store/background";



function Settings () {

    const {toggleBackground, background} = useBackgroundStore();

    return(
        <section className="w-xl absolute top-32 left-1/12 bg-white/40 shadow-2xl drop-shadow-2xl rounded-xl overflow-hidden">
            <div
            id="header"
            className="flex items-center justify-between px-4 py-3 rounded-t-lg bg-white/50 border-b border-gray-200 select-none text-sm text-gray-400"
            >
                <WindowControlls target="settings"/>
                <h1>Settings</h1>
            </div>

            <div
            id="body"
            className="text-sm font-roboto p-5"
            >
                <p
                className="py-5 my-5 border-y border-dashed space-y-1"
                >
                    aqui esta el grueso de la app
                </p>
            </div>

            <div
            id="body"
            className="text-sm font-roboto p-5    py-5 my-5 border-y border-dashed space-y-1"
            >
                <h1>Wallpaper</h1>
                <p
                className="font-extralight"
                >
                    pick a background. Theme accents will shift to match.
                </p>
                <ul>
                    {background.map((wallpaper)=>(  
                        <li
                        key={wallpaper.id}
                        >
                            <button
                            onClick={()=>toggleBackground(wallpaper.url, wallpaper.id)}
                            >
                                    <Image
                                    width={50}
                                    height={50}
                                    alt={wallpaper.id}
                                    src={wallpaper.url}
                                    />
                            </button>
                        </li>                  
                    ))}
                </ul>

            </div>

            <div
            id="footer"
            className="p-5"
            >
                <p>aqui aparece info adicional y otras cosas secundarias</p>
            </div>

        </section>
    );
}

const SettingsWindow = WindowWrapper({Component:Settings, windowKey:"settings"})

export default SettingsWindow