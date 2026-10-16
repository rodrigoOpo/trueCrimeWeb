import { Draggable } from "gsap/Draggable";
import gsap from "gsap";

import Dock from "@/components/Dock";
import BoardWindow from "@/windows/Board";
import MapWindow from "@/windows/Map";
import RadioWindow from "@/windows/Radio";
import DataBaseWindow from "@/windows/DataBase";

import Background from "@/components/Background";

import Navbar from "@/components/Navbar";
import SettingsWindow from "@/windows/settings";
import MusicWindow from "@/windows/MusicNav";


gsap.registerPlugin(Draggable);





export default function Desktop() {
    return(
        <>
            <Background/>
            <Dock/>
            <Navbar/>

            <SettingsWindow/>
            <MusicWindow/>
            

            <BoardWindow/>
            <MapWindow/>
            <RadioWindow/>
            <DataBaseWindow/>
        </>
    );
}