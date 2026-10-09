import { Draggable } from "gsap/Draggable";
import gsap from "gsap";

import Dock from "@/components/Dock";
import BoardWindow from "@/windows/Board";
import Background from "@/components/Background";

gsap.registerPlugin(Draggable);





export default function Desktop() {
    return(
        <>
            <Background/>
            <Dock/>

            <BoardWindow/>
        </>
    );
}