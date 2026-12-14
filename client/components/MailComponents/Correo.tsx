//export const mails: Mail[] =

import type { CorreoType } from "@/types/Correo";
import CorreoData from "@/data/CorreosData.json"
import useCorreoStore from "@/store/correo";

type Props = {
    autor:string,
    titulo:string,
    asunto:string,
    cuerpo:string
}


//estos son los mensajes que se mostrarán en el buzón. En lugar de hacer un componente por cada mensaje,
//uso este componente y le cambio el contenido dependiendo del mensaje. El contenido lo consigo de la db
function Mensaje({autor, titulo, asunto, cuerpo}: Props) {
    const {goBack} = useCorreoStore();

    return(
        <>
            <section
            className="grid grid-rows-3 justify-center"
            >

                <button
                onClick={goBack}
                className="bg-amber-800 w-fit">
                    go back
                </button>

                <div
                className="text-gray-100 font-bold">
                    <h1>{autor}</h1>
                </div>

                <div
                className="text-gray-300 font-mono">
                    <h3>{titulo}</h3>
                </div>

                <div
                className="text-gray-500 font-mono">
                    <p>{asunto}</p>
                </div>

                <div
                className="text-gray-200 font-medium">
                    <p>{cuerpo}</p>
                </div>
            </section>
        </>
    );
}

export default Mensaje;