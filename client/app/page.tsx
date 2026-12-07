import Link from "next/link";
import Mapa from "@/windows/windowsFull/Mapa";


/**
 * <h1 className="font-bold">Bienvenido a la historia trueCrime de Puerto Hurraco</h1>
    <p>Este es el hero de la página principal</p>
    <Link
    className="bg-gray-700 hover:bg-gray-400 text-white w-fit p-1 rounded-lg"
    href='/desktop'>
      Ir a app
    </Link>
 */


export default function Home() {
  return (
    <>
      <h1 className="font-bold">Bienvenido a la historia trueCrime de Puerto Hurraco</h1>
      <p>Este es el hero de la página principal</p>
      <Link
      className="bg-gray-700 hover:bg-gray-400 text-white w-fit p-1 rounded-lg"
      href='/desktop'>
        Ir a app
      </Link>
    </>
  );
}
