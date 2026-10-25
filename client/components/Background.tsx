"use client"

import Image from "next/image";
import { CrtScreen } from "./CtrScreen"; // tenías "CtrScreen" (typo)
import useBackgroundStore from "@/store/background";

/**
 * 
 * tal vez meter navbar, dock y las terminales dentro de background para que el efecto ctr les aplique
 */


export default function Background() {

  const {current} = useBackgroundStore();

  return (
    <div className="fixed inset-0 -z-10">
      <CrtScreen
        width="100%"
        height="100%"
        lightColorFirst="#d2b48c"   // centro: marrón claro
        lightColorSecond="#c4a47c"  // bordes: casi igual, viñeta muy suave
        lineColor="#8b6b4a0d"       // líneas: marrón con ~5% de opacidad
        lineHeight="2px"            // líneas más finas
        scanColor="#8b6b4a1a"       // barra de barrido: ~10% de opacidad
        className="m-0! flex flex-col items-center justify-center gap-6 sepia-[.5] brightness-75 saturate-50"
      >

        <Image
          src={current.url}
          alt={current.id}
          width={300}
          height={300}
        />
      </CrtScreen>
    </div>
  );
}