import { useEffect } from "react";
import {useTranslation} from 'react-i18next'

function Paginacion({paginaActual, setPaginaActual, inputPagina, setInputPagina,
     Lista, GenerarLista, pagSig, setTarjetasPorPag, tarjetasPorPag}){
    
    const { t } = useTranslation();

    useEffect(() => {
        const actualizar = () => {

            if (window.innerWidth < 570) {
                setTarjetasPorPag(4);
            } else if (window.innerWidth < 850) {
                setTarjetasPorPag(6);
            } else if(window.innerWidth < 1050) {
                setTarjetasPorPag(8);
            }else {
                setTarjetasPorPag(10);
            }
        };

        actualizar();

        window.addEventListener("resize", actualizar);

        return () =>
            window.removeEventListener("resize", actualizar);
    }, [setTarjetasPorPag]);


    function CalcularPaginas(){
        return  Math.ceil(GenerarLista().length / tarjetasPorPag)
    }

    function PaginaSiguiente(){
        if(GenerarLista().length > pagSig){
            setPaginaActual(paginaActual +1),setInputPagina(paginaActual +1)
        }
    }

    function PaginaAnterior(){
        if(paginaActual != 1){
            setPaginaActual(paginaActual -1),setInputPagina(paginaActual -1)
        }
    }



    function Numeros(){
        const numeros = [paginaActual+1,paginaActual+2,paginaActual+3]

        return numeros.map(n=> (n < CalcularPaginas()+1 && (
        <button className='btn numeros' key={n} 
            onClick={()=> {setPaginaActual(n),setInputPagina(n)}}
            ><b>{n}</b>
        </button>)))
    }


    return (
        <>
            <div className='nro-pag'>
                <p><b>{t("paginacion.pagina")}</b></p>

                <input className='inp-pag' type='number' value={Lista.length ? inputPagina: 0} 
                onChange={(e)=> {setInputPagina(e.target.value)}}
                
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        const valor = Number(e.target.value)
                        if(valor >=1 && valor <= CalcularPaginas()){
                            setPaginaActual(valor)}}}}/>

                <p><b>{t("paginacion.de")} {CalcularPaginas()}</b></p>

            </div>

            <div className='nro-pag'>
                
                <button className='btn' onClick={()=>{setPaginaActual(1),setInputPagina(1)}}> ⏮ </button>

                <button className='btn'onClick={()=>PaginaAnterior()} > ◀ </button>
                
                <div>{Numeros()}</div>
                
                <button className='btn' onClick={()=>PaginaSiguiente()}> ▶ </button>
                
                <button className='btn' onClick={()=>{setPaginaActual(CalcularPaginas()),setInputPagina(CalcularPaginas())}}> ⏭ </button>

                
            </div>
            </>          
    )
}

export default Paginacion