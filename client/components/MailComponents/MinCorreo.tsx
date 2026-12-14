

type Props = {
    autor: string,
    titulo: string,
    asunto: string,
}

function MinCorreo({autor, titulo, asunto}: Props) {
    return(
        <>
            <section
            className="flex flex-row gap-4 hover:border-b-2 hover:border-r-2"
            >
                <div
                className="font-platypi font-bold"
                >
                    {autor}
                </div>
                
                <div
                className="font-platypi font-normal"
                >
                    {titulo}
                </div>
                
                <div
                className="font-light"
                >
                    - {asunto}
                </div>
            </section>
        </>
    );
}

export default MinCorreo;