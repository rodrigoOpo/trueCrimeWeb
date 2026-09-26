import Dock from "@/components/Dock";
import { Chocolate_Classical_Sans } from "next/font/google";

export default function Desktop() {
    return(
        <div
        className="w-dvw overflow-hidden h-dvh bg-blue-300"
        >
            <Dock/>
        </div>
    );
}