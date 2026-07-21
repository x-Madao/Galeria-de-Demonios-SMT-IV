import {useTranslation} from 'react-i18next'

function Filtros({
    letra,setLetra,raza,setRaza,setPaginaActual,
    btnActivado, mostrarObtenidos, mostrarPendientes,
     limpiarFiltros, setInputPagina
}){
    const { t } = useTranslation();

    return (
    <div className='seccion-filtros'>
        <div className='barra-busqueda'>
            <label htmlFor="">
                <b>{t("filtros.barra-busqueda")}</b>
            </label>

            <input type="text" placeholder={t("filtros.placeholder")}  value={letra} 
                onChange={(e)=> {setLetra(e.target.value);setPaginaActual(1); setInputPagina(1)}}/>
        </div>

        {/*VISUALIZAR POR RAZA*/}
        <div className='f-raza'>
            <label htmlFor=""><b>{t("filtros.filtro-raza")}</b> </label>
            <select name="" id="" value={raza} onChange={(d) =>{setRaza(d.target.value) ;setPaginaActual(1); setInputPagina(1)}}>
                <option value="">{t("filtros.seleccion-raza")}</option>
                <option value="Amatsu">Amatsu</option>
                <option value="Avatar">Avatar</option>
                <option value="Avian">Avian</option>
                <option value="Beast">Beast</option>
                <option value="Brute">Brute</option>
                <option value="Deity">Deity</option>
                <option value="Divine">Divine</option>
                <option value="Dragon">Dragon</option>
                <option value="Drake">Drake</option>
                <option value="Element">Element</option>
                <option value="Enigma">Enigma</option>
                <option value="Entity">Entity</option>
                <option value="Fairy">Fairy</option>
                <option value="Fallen">Fallen</option>
                <option value="Famed">Famed</option>
                <option value="Femme">Femme</option>
                <option value="Fiend">Fiend</option>
                <option value="Flight">Flight</option>
                <option value="Food">Food</option>
                <option value="Foul">Foul</option>
                <option value="Fury">Fury</option>
                <option value="Genma">Genma</option>
                <option value="Ghost">Ghost</option>
                <option value="Herald">Herald</option>
                <option value="Holy">Holy</option>
                <option value="Jaki">Jaki</option>
                <option value="Jirae">Jirae</option>
                <option value="Kishin">Kishin</option>
                <option value="Kunitsu">Kunitsu</option>
                <option value="Lady">Lady</option>
                <option value="Megami">Megami</option>
                <option value="Night">Night</option>
                <option value="Nymph">Nymph</option>
                <option value="Raptor">Raptor</option>
                <option value="Reaper">Reaper</option>
                <option value="Snake">Snake</option>
                <option value="Spirit">Spirit</option>
                <option value="Tree">Tree</option>
                <option value="Tyrant">Tyrant</option>
                <option value="Undead">Undead</option>
                <option value="Vermin">Vermin</option>
                <option value="Vile">Vile</option>
                <option value="Wilder">Wilder</option>
                <option value="Wood">Wood</option>
                <option value="Yoma">Yoma</option>
                <option value="Zealot">Zealot</option>
            </select>
        </div>

        {/*VISUALIZAR OBTENIDOS/PENDIENTES*/}
        <div className='btn-obtenido'>
            <button className={btnActivado === "obtenidos" ? "activo" : ""} 
                onClick={mostrarObtenidos}>
                <b>{t("filtros.ver-obtenidos")}</b> 
            </button>

            <button className={btnActivado === "pendientes" ? "activo" : ""}
                  onClick={mostrarPendientes}>
                <b>{t("filtros.ver-pendientes")}</b>
            </button>

            <button 
                  onClick={limpiarFiltros}>
                <b>{t("filtros.anular-filtros")}</b>
            </button>
        </div>
    </div>
    )
}

export default Filtros