function SelectorLetras({setLetra,setLetraActivada, setPaginaActual, letraActivada, setInputPagina}){

    function Letras(){
        const letras = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]

        return letras.map(l => (
            <button  className={letraActivada === l ? "b-letras activada" : "b-letras"}  key={l}
            onClick={()=>{setLetra(l); setPaginaActual(1); setLetraActivada(l); setInputPagina(1)}}>
                <b>{l}</b>
            </button>)); 
        }

    return (
    <div className='f-letras'>{Letras()}</div>
    )
}

export default SelectorLetras