import { useState } from 'react'
import Filtros from '../components/Filtros'
import SelectorLetras from '../components/SelectorLetras'
import CrearTarjeta from '../components/CrearTarjeta'
import Paginacion from '../components/Paginacion'
import { useAuth } from '../context/useAuth'
import { guardarObtenido, eliminarObtenido } from '../services/ObtenidoService'
import {useTranslation} from 'react-i18next'

function Home(){
    
    const {cantObt, setCantObt, userLogueado, demons, toast, setToast, mostrarMensaje, toastVisible } = useAuth();

    const [paginaActual,setPaginaActual] = useState(1)
    const [raza,setRaza] = useState("")
    const [letra,setLetra] = useState("")

    const [tarjetasPorPag,setTarjetasPorPag] = useState()

    const [obtenidos,setObtenidos] = useState(null)
    const [inputPagina,setInputPagina] = useState(1)

    const[btnActivado, setBtnActivado]=useState(null)
    const[letraActivada,setLetraActivada] = useState(null)

    const { t } = useTranslation();

    const limpiarFiltros = () => {
        setObtenidos(null);
        setLetra("");
        setRaza("");
        setBtnActivado(null);
        setLetraActivada(null);
        setPaginaActual(1);
        setInputPagina(1)
    }

    const mostrarObtenidos = () =>{
        setObtenidos(true);
        setPaginaActual(1);
        setInputPagina(1)
        setBtnActivado("obtenidos");
    }

    const mostrarPendientes = () => {
        setObtenidos(false);
        setPaginaActual(1);
        setInputPagina(1)
        setBtnActivado("pendientes");
    }

    const inicio = (paginaActual -1) * tarjetasPorPag
    const final = inicio + tarjetasPorPag 
    const pagSig = paginaActual * tarjetasPorPag
    const Lista = GenerarLista().slice(inicio,final)

    const marcarObtenido = async (demonio)=>{

        if(!userLogueado){
            mostrarMensaje(t("home.requiere-iniciar"))
            return
        }
        try{ 
            await guardarObtenido(userLogueado.id, demonio.nombre);

            setCantObt([...cantObt,demonio.id]);

            mostrarMensaje(t("home.demonio-agregado",{nombre:demonio.nombre}))

        }catch(error){
            setToast(error.message)
        }
    }

    const desmarcarObtenido = async (demonio)=>{

        try{
            await eliminarObtenido(userLogueado.id, demonio.nombre);

            setCantObt(cantObt.filter(id => id !== demonio.id));

            mostrarMensaje(t("home.demonio-quitado",{nombre:demonio.nombre}))

        }catch(error){
            setToast(error.message)
        }
    }

    function GenerarLista(){
        let ListaFiltrada = demons
        if(raza){
            ListaFiltrada = ListaFiltrada.filter(d => d.raza === raza)
        }
        if(letra != ""){
            ListaFiltrada = ListaFiltrada.filter(d => d.nombre.toLowerCase().startsWith(letra.toLowerCase()))
        }
        if(obtenidos !== null){
            ListaFiltrada = ListaFiltrada.filter(d => obtenidos ? cantObt.includes(d.id):!cantObt.includes(d.id))
        }
        return ListaFiltrada
    }

    function ListaVacia(){
        if(!Lista.length){ 
            return <div className='vacio'><p >{t("home.no-hay-elementos")}</p></div>  
        }
    }

    return (
        <div>
            <Filtros
            letra={letra}
            setLetra={setLetra}
            raza={raza}
            setRaza={setRaza}
            setPaginaActual={setPaginaActual}
            setInputPagina={setInputPagina}
            btnActivado={btnActivado}
            limpiarFiltros={limpiarFiltros}
            mostrarObtenidos={mostrarObtenidos}
            mostrarPendientes={mostrarPendientes}
            />

            <SelectorLetras 
            setLetra={setLetra} 
            setPaginaActual={setPaginaActual}
            setLetraActivada={setLetraActivada} 
            letraActivada={letraActivada} 
            setInputPagina={setInputPagina}/>
           
            <div className="contenedor">
                {toast && <p className={`toast ${toastVisible ? "visible":""}`}>{toast}</p>}
                
                {Lista.map((d) => (
                    <CrearTarjeta key={d.id} 
                    demonio={d} 
                    cantObt={cantObt}
                    userLogueado={userLogueado} 
                    marcarObtenido={marcarObtenido}
                    desmarcarObtenido={desmarcarObtenido} />
                    ))}     
            </div>

            {ListaVacia()}

            <Paginacion 
            paginaActual={paginaActual}
            setPaginaActual={setPaginaActual}
            inputPagina={inputPagina}
            setInputPagina={setInputPagina}
            Lista={Lista}
            GenerarLista={GenerarLista} 
            pagSig={pagSig}
            setTarjetasPorPag={setTarjetasPorPag} 
            tarjetasPorPag={tarjetasPorPag} />

        </div>
    )
}

export default Home