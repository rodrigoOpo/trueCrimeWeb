"use client"


import { useEffect, useState } from "react";
import useSound from "use-sound";
import { AiFillPlayCircle, AiFillPauseCircle } from "react-icons/ai";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";
import { IconContext } from "react-icons";
import { time } from "console";
import WindowWrapper from "@/hoc/WindowWrapper";


function MusicNav () {
    const [isPlaying, setIsPlaying] = useState(false);
    const [play, { pause, duration, sound }] = useSound('/mp3/audio1.mp3')

    const [currTime, setCurrTime] = useState({min:0, sec:0});
    const [seconds, setSeconds] = useState(0);

    useEffect(()=>{
        if(duration){
            const sec = duration / 1000;
            const min = Math.floor(sec / 60);
            const secRemain = Math.floor(sec % 60);
            const time = {
                min: min,
                sec: secRemain,
            }
        }
    }, [duration])

    useEffect(()=>{
        const interval = setInterval(()=> {
            if(sound){
                setSeconds(sound.seek([]));
                const min = Math.floor(sound.seek([]) / 60);
                const sec = Math.floor(sound.seek([]) % 60);
                setCurrTime({
                    min,
                    sec,
                })
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [sound]);


    const playingButton = () => {
        if(isPlaying) {
            pause();
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
        }
    }

    return(
        <div className="bg-white/20 w-50 m-4 pb-2 border-2 border-black rounded-2xl grid grid-cols justify-items-center">
            <img
            className="rounded-lg mt-3"
            src='/images/adrian-3.jpeg'
            width={100}
            height={100}
            />
            <div>
                <h3 className="font-bold">title</h3>
                <p className="font-light">subtitle</p>
            </div>
            <div>
                <button className="items-center justify-center">
                    <IconContext.Provider value={{size: "2em", color: "black"}}>
                        <BiSkipNext/>
                    </IconContext.Provider>
                </button>
                {!isPlaying ? (
                    <button className="playButton" onClick={playingButton}>
                        <IconContext.Provider value={{size: "2em", color: "black"}}>
                            <AiFillPlayCircle/>
                        </IconContext.Provider>
                    </button>
                ) : (
                    <button className="playButton" onClick={playingButton}>
                        <IconContext.Provider value={{size: "2em", color: "black"}}>
                            <AiFillPauseCircle/>
                        </IconContext.Provider>
                    </button>
                )}
                <button className="items-center justify-center">
                    <IconContext.Provider value={{size: "2em", color: "black"}}>
                        <BiSkipNext/>
                    </IconContext.Provider>
                </button>




                <div>
                    <div className="time">
                        <p>
                            {currTime.min}:{currTime.sec}
                        </p>
                    </div>
                    <input 
                    type="range" 
                    min="0"
                    max={(duration ?? 0) / 1000}
                    value={seconds}
                    className="w-80% bg-black"
                    onChange={(e)=>{
                        sound.seek([e.target.value])
                    }}
                    />
                </div>
            </div>
        </div>
    );
}

const MusicWindow = WindowWrapper({Component: MusicNav, windowKey:"music"})

export default MusicWindow