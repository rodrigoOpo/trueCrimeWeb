import { Draggable } from "gsap/Draggable";
import gsap from "gsap";

import Dock from "@/components/Dock";
import BoardWindow from "@/windows/Board";

gsap.registerPlugin(Draggable);





export default function Desktop() {
    return(
        <div
        className="w-dvw overflow-hidden h-dvh bg-blue-300"
        >
            <Dock/>

            <BoardWindow/>
        </div>
    );
}