"use client";

import { useEffect, useState } from "react";
import useSound from "use-sound";
import { AiFillPlayCircle, AiFillPauseCircle } from "react-icons/ai";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";
import { IconContext } from "react-icons";
import WindowWrapper from "@/hoc/WindowWrapper";

const tracks = [
  { title: "Canción 1", artist: "Artista A", src: "/mp3/audio1.mp3", cover: "/images/adrian-3.jpeg" },
  { title: "Canción 2", artist: "Artista B", src: "/mp3/audio2.mp3", cover: "/images/cover2.jpeg" },
  { title: "Canción 3", artist: "Artista C", src: "/mp3/audio3.mp3", cover: "/images/cover3.jpeg" },
];

const fmt = (total: number) => {
  const m = Math.floor(total / 60);
  const s = Math.floor(total % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

function MusicNav() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const track = tracks[index];

  const [play, { pause, stop, duration, sound }] = useSound(track.src, {
    // Al terminar pasa a la siguiente (con función para evitar valores "viejos")
    onend: () => setIndex((i) => (i + 1) % tracks.length),
  });

  // Cuando se carga una pista nueva, si estábamos reproduciendo, que suene sola
  useEffect(() => {
    setSeconds(0);
    if (sound && isPlaying) {
      sound.play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound]);

  // Actualiza la barra de progreso
  useEffect(() => {
    if (!sound) return;
    const interval = setInterval(() => {
      setSeconds(Number(sound.seek()));
    }, 500);
    return () => clearInterval(interval);
  }, [sound]);

  const togglePlay = () => {
    if (isPlaying) {
      pause();
      setIsPlaying(false);
    } else {
      play();
      setIsPlaying(true);
    }
  };

  const goTo = (newIndex: number) => {
    stop(); // corta la pista actual para que no se solapen
    setIndex(newIndex);
    setIsPlaying(true); // que arranque la nueva
  };

  const next = () => goTo((index + 1) % tracks.length);
  const prev = () => goTo((index - 1 + tracks.length) % tracks.length);

  const totalSeconds = (duration ?? 0) / 1000;

  return (
    <div className="bg-white/20 w-56 m-4 pb-2 border-2 border-black rounded-2xl grid justify-items-center">
      <img className="rounded-lg mt-3" src={track.cover} alt={track.title} width={100} height={100} />

      <div className="text-center">
        <h3 className="font-bold">{track.title}</h3>
        <p className="font-light">{track.artist}</p>
      </div>

      <IconContext.Provider value={{ size: "2em", color: "black" }}>
        <div className="flex items-center">
          <button onClick={prev}><BiSkipPrevious /></button>
          <button onClick={togglePlay}>
            {isPlaying ? <AiFillPauseCircle /> : <AiFillPlayCircle />}
          </button>
          <button onClick={next}><BiSkipNext /></button>
        </div>
      </IconContext.Provider>

      <div className="w-full px-3">
        <p className="text-sm">{fmt(seconds)} / {fmt(totalSeconds)}</p>
        <input
          type="range"
          min={0}
          max={totalSeconds}
          value={seconds}
          className="w-full"
          onChange={(e) => {
            const v = Number(e.target.value);
            sound?.seek(v);
            setSeconds(v);
          }}
        />
      </div>

      {/* Lista para elegir directamente */}
      <ul className="w-full px-3 mt-2 text-sm">
        {tracks.map((t, i) => (
          <li key={t.src}>
            <button
              onClick={() => (i === index ? togglePlay() : goTo(i))}
              className={`w-full text-left px-2 py-1 rounded ${
                i === index ? "bg-black/20 font-bold" : "hover:bg-black/10"
              }`}
            >
              {t.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const MusicWindow = WindowWrapper({ Component: MusicNav, windowKey: "music" });

export default MusicWindow;