"use client"
import Mensaje from "./Correo";
import MinCorreo from "./MinCorreo";
import useCorreoStore from "@/store/correo";

//El nombre correos se lo doy yo en la importación, en el archivo json no hay ninguna variable o función llamada así
import correos from "@/data/CorreosData.json"

//aquí ves todos los mensajes que tienes
function BuzonMail() {
    const {isOpen, mailId, enterMail, changeId} = useCorreoStore();

    function handleClick(id:number) {
        enterMail();
        changeId(id);
    }

    if(isOpen === false){
        return(
            <>
                {correos.map((correo, index)=>(
                    <button
                    key={correo.id}
                    onClick={()=>handleClick(index)}
                    className="w-full"
                    >
                        <MinCorreo
                        autor={correo.autor}
                        titulo={correo.titulo}
                        asunto={correo.asunto}
                        />
                    </button>
                ))}
            </>
        );
    }else {
        return(
            <Mensaje 
            autor={correos[mailId].autor}
            titulo={correos[mailId].titulo}
            asunto={correos[mailId].asunto}
            cuerpo={correos[mailId].cuerpo}
            />
        );
    }

}

export default BuzonMail;