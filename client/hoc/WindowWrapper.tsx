"use client"

import useWindowStore from "@/store/window";
import { useLayoutEffect, useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

type Props = {
    Component: React.ComponentType<any>,
    windowKey: string
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable, useGSAP);
}

export default function WindowWrapper({Component, windowKey}: Props) {
    const Wrapped = (props:any) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, zIndex, maximized } = windows[windowKey];
        const ref = useRef<HTMLElement>(null);

        //animación para abrir ventana
        useGSAP(()=> {
            const el = ref.current;
            if(!el || !isOpen) return;

            el.style.display = 'block';

            gsap.fromTo(el,
                {
                    scale: 0.6,
                    opacity: 0,
                    y: 40,
                    x: "random(0, 500)"
                },
                {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    x: 0,
                    duration: 0.6,
                    ease: "power3.out"
                }
            )
        }, [isOpen])

        //animación para arrastrar ventana
        useGSAP(()=> {

            const el = ref.current;

            if(!el) return;

            console.log({
                maximized,
                x: gsap.getProperty(el, "x"),
                y: gsap.getProperty(el, "y"),
                transform: getComputedStyle(el).transform
            });

            if(maximized) return;

            const [instance] = Draggable.create(el, {onPress: ()=> focusWindow(windowKey)})


            return () => {
                instance.kill();
            };
        }, {
            dependencies: [maximized],
            revertOnUpdate: true
        })

        //muestra u oculta el elemento cuando isOpen cambia
        useLayoutEffect(()=> {
            const el = ref.current;
            if(!el) return;
            el.style.display = isOpen ? "block" : "none";
        }, [isOpen])

        
        return(
            <section
            id={windowKey}
            ref={ref}
            style={{zIndex}}
            className={
                maximized ? "fixed inset-0" : "absolute top-20 left-24 w-150 h-100"
            }
            >
                <Component {... props} />
            </section>
        );
    };


    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`

    return Wrapped;
}